# omath · 奧數比賽溫習站

一個 GitHub repo 放晒所有奧數比賽嘅溫習網站：大灣盃、華夏盃、港澳盃。
每個比賽一個資料夾，根目錄 `index.html` 係主頁，揀比賽入去溫習。

## 結構

- `index.html` — omath 主頁（比賽清單）
- `dawanbei-2023/` — 2023 香港大灣盃初一初賽：逐題解說片、原卷 PDF、技巧重點、小測、錯題本
  - `dawanbei-2023/index.html`、`dawanbei-2023/paper.pdf`、`dawanbei-2023/videos/q01.mp4`–`q20.mp4`
- 之後加華夏盃／港澳盃：開新資料夾（例如 `huaxiabei-2026/`），放入該比賽嘅 `index.html` 同影片，再喺主頁加一張卡連結過去。

## 上傳去 GitHub（網頁版，唔使打指令）

1. 去 github.com 登入，右上角「+」→「New repository」。
2. Repository name 填 `omath`，揀 **Public**，㩒 Create repository。
3. 入到新 repo，㩒「uploading an existing file」。
4. 將解壓出嚟嘅檔案拖入去：根目錄嘅 `index.html`、`README.md`，同成個 `dawanbei-2023` 資料夾。
   - ⚠ 唔好將成個外層資料夾拖入去；`index.html` 要喺 repo 根目錄。
   - 每條片細過 3.2 MB，網頁上傳冇問題（上限 25 MB）。
5. 㩒 Commit changes。
6. 去 repo 嘅 Settings → Pages → Source 揀「Deploy from a branch」，Branch 揀 `main` 同 `/ (root)`，Save。
7. 等一兩分鐘，網站會喺 `https://你的用戶名.github.io/omath/` 出現；大灣盃頁係 `https://你的用戶名.github.io/omath/dawanbei-2023/`。

## 上傳後快速檢查

- 主頁三張卡（大灣盃／華夏盃／港澳盃）顯示到，㩒大灣盃入到解說頁。
- 解說頁用 scroll bar 揀 Q20 播到片，左邊 PDF 跳到乙部嗰頁；㩒「← omath 主頁」返到主頁。
- 小測 Q1 答 `2/7` 顯示啱；故意答錯一題，入錯題本 tab 見到嗰題。

## 內容備註

- 大灣盃 2023 初一初賽：甲部 Q1–10（每題 4 分）、乙部 Q11–20（每題 6 分），滿分 100；呢份卷冇丙部。
- 第 9 題：題目寫「互餘」（90°），正確答案 27°；官方解析用 180°（互補）計到 54°，同題目定義唔一致，影片同小測都有特別提醒。
- 解說旁白係合成廣東話；小測用改數練習題（同技巧、唔同數字），紀錄儲喺瀏覽器 localStorage，唔會上傳任何資料。
