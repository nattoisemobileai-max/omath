/**
 * omath 成績自動同步 — Google Apps Script 後台
 * ------------------------------------------------
 * 作用：將 omath 網站嘅成績 JSON 存入你自己 Google Drive
 *       「omath-scores」資料夾入面嘅 omath-scores.json。
 * 網站會自動：下載雲端成績 → 同本機合併 → 上載合併後版本。
 * 兩部裝置（手機／PC）都設定好之後，成績就會自動同步。
 *
 * 設定步驟見 SETUP-同步設定.txt。
 * ⚠️ 下面 SECRET 要改做你自己諗嘅密碼，唔好用預設值！
 * ⚠️ Web app URL + SECRET 就等於密碼：知道嘅人可以讀寫你嘅成績，
 *    唔好公開分享，唔好貼上社交媒體。
 */

// ★★★ 改呢度：換做你自己嘅密碼（英文字母＋數字，至少 12 個字）★★★
var SECRET = 'CHANGE-ME-please-set-your-own-secret';

var FOLDER_NAME = 'omath-scores';
var FILE_NAME = 'omath-scores.json';

/* ---------- 入口：網站下載雲端成績 ---------- */
function doGet(e) {
  if (!checkKey_(e && e.parameter && e.parameter.key)) return jsonOut_({ ok: false, error: 'wrong key' });
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    return jsonOut_({ ok: true, payload: readStored_() });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- 入口：網站上載成績（伺服器再合併一次，防兩部機同時寫） ---------- */
function doPost(e) {
  var body = {};
  try { body = JSON.parse((e && e.postData && e.postData.contents) || '{}'); } catch (err) {}
  if (!checkKey_(body.key)) return jsonOut_({ ok: false, error: 'wrong key' });
  if (!body.payload || body.payload.app !== 'omath-scores' || !body.payload.data) {
    return jsonOut_({ ok: false, error: 'bad payload' });
  }
  var lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    var stored = readStored_();
    var mergedData = mergeScores_(stored ? stored.data : {}, body.payload.data);
    var merged = {
      app: 'omath-scores',
      version: 1,
      exportedAt: new Date().toISOString(),
      data: mergedData
    };
    writeStored_(merged);
    return jsonOut_({ ok: true, payload: merged });
  } finally {
    lock.releaseLock();
  }
}

/* ---------- 工具 ---------- */
function checkKey_(key) {
  return !!key && key === SECRET && SECRET !== 'CHANGE-ME-please-set-your-own-secret';
}

function jsonOut_(obj) {
  return ContentService
    .createTextOutput(JSON.stringify(obj))
    .setMimeType(ContentService.MimeType.JSON);
}

function getFile_() {
  var folders = DriveApp.getFoldersByName(FOLDER_NAME);
  var folder = folders.hasNext() ? folders.next() : DriveApp.createFolder(FOLDER_NAME);
  var files = folder.getFilesByName(FILE_NAME);
  return files.hasNext() ? files.next() : folder.createFile(FILE_NAME, '{"app":"omath-scores","version":1,"data":{}}', 'application/json');
}

function readStored_() {
  try {
    var text = getFile_().getBlob().getDataAsString();
    var obj = JSON.parse(text);
    if (obj && obj.app === 'omath-scores' && obj.data) return obj;
  } catch (err) {}
  return null;
}

function writeStored_(payload) {
  getFile_().setContent(JSON.stringify(payload, null, 2));
}

/* ---------- 合併規則（同網站頁面 mergeScores 一模一樣） ----------
 * 每招取較高作答／答中；錯題本、自測、模擬卷紀錄合併去重。
 * 合併只會保留較好嘅紀錄，唔會唔見嘢。 */
function mergeScores_(cur, inc) {
  var out = {};
  var keySet = {};
  Object.keys(cur || {}).forEach(function (k) { keySet[k] = 1; });
  Object.keys(inc || {}).forEach(function (k) { keySet[k] = 1; });
  Object.keys(keySet).forEach(function (k) {
    var a = (cur || {})[k], b = (inc || {})[k];
    if (a === undefined) { out[k] = b; return; }
    if (b === undefined) { out[k] = a; return; }
    if (k.indexOf('omath-stats-') === 0) {
      var m = {}, tSet = {};
      Object.keys(a).forEach(function (t) { tSet[t] = 1; });
      Object.keys(b).forEach(function (t) { tSet[t] = 1; });
      Object.keys(tSet).forEach(function (t) {
        var x = a[t] || { att: 0, cor: 0 }, y = b[t] || { att: 0, cor: 0 };
        m[t] = { att: Math.max(x.att || 0, y.att || 0), cor: Math.max(x.cor || 0, y.cor || 0) };
        var last = [x.last, y.last].filter(Boolean).sort().pop();
        if (last) m[t].last = last;
      });
      out[k] = m; return;
    }
    if (k === 'omath-selftests') {
      var seen = {}, arr = [];
      (a || []).concat(b || []).forEach(function (r) {
        var id = (r.time || '') + '|' + (r.label || '') + '|' + (r.marks);
        if (!seen[id]) { seen[id] = 1; arr.push(r); }
      });
      out[k] = arr.sort(function (x, y) { return String(x.time).localeCompare(String(y.time)); });
      return;
    }
    if (k.indexOf('mock-v1') > 0) {
      var wrong = {}, nSet = {};
      Object.keys(a.wrong || {}).forEach(function (n) { nSet[n] = 1; });
      Object.keys(b.wrong || {}).forEach(function (n) { nSet[n] = 1; });
      Object.keys(nSet).forEach(function (n) {
        wrong[n] = { streak: Math.max(((a.wrong || {})[n] || {}).streak || 0, ((b.wrong || {})[n] || {}).streak || 0) };
      });
      var masteredSet = {};
      (a.mastered || []).concat(b.mastered || []).forEach(function (n) { masteredSet[n] = 1; });
      var mastered = Object.keys(masteredSet).map(function (n) { return isNaN(+n) ? n : +n; });
      mastered.forEach(function (n) { delete wrong[n]; });
      var seenA = {}, attempts = [];
      (a.attempts || []).concat(b.attempts || []).forEach(function (r) {
        var id = (r.t || '') + '|' + r.score;
        if (!seenA[id]) { seenA[id] = 1; attempts.push(r); }
      });
      out[k] = { wrong: wrong, mastered: mastered, attempts: attempts.sort(function (x, y) { return String(x.t).localeCompare(String(y.t)); }) };
      return;
    }
    if (k.indexOf('quiz-v1') > 0) {
      var qm = {}, qSet = {};
      Object.keys(a).forEach(function (n) { qSet[n] = 1; });
      Object.keys(b).forEach(function (n) { qSet[n] = 1; });
      Object.keys(qSet).forEach(function (n) {
        var x = a[n] || {}, y = b[n] || {};
        var masteredQ = !!(x.mastered || y.mastered);
        qm[n] = {
          streak: Math.max(x.streak || 0, y.streak || 0),
          mastered: masteredQ,
          wrong: masteredQ ? false : !!(x.wrong || y.wrong),
          tried: !!(x.tried || y.tried),
          lastOk: (x.lastOk === true || y.lastOk === true) ? true : (x.lastOk === false || y.lastOk === false ? false : null)
        };
      });
      out[k] = qm; return;
    }
    out[k] = a;
  });
  return out;
}
