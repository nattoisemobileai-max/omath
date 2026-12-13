大灣盃全部頁面（冇片版）— dawanbei-all-pages.zip
==================================================

呢個包只有頁面，冇任何 .mp4 片。一個 zip，唔使再揀。

檔案清單（解壓後嘅結構 = GitHub omath repo 嘅結構）
--------------------------------------------------
README.txt                     呢份說明（唔使上傳）
index-new.html                 全站主頁新版（可選，見下面）
dawanbei_index.html            大灣盃年份主頁（2019–2023 連結＋跨年個人成績）
huaxiahbei_index.html          華夏盃模擬試（20 題／75 分鐘／120 分）
gangaohei_index.html           港澳盃頁（佔位）
dawanbei-2023/index.html       2023 中一初賽逐題解說（最新版，技巧版十招）
dawanbei-2023/paper.pdf        2023 試卷 PDF
dawanbei-2022/index.html       2022 中一初賽逐題解說
dawanbei-2022/paper.pdf        2022 試卷 PDF
dawanbei-2019/index.html       2019 佔位頁（未有試卷）
dawanbei-2020/index.html       2020 佔位頁（未有試卷）
dawanbei-2021/index.html       2021 佔位頁（未有試卷）

上傳去邊（GitHub: nattoisemobileai-max/omath）
----------------------------------------------
解壓後，照住資料夾結構上傳就得，路徑一模一樣：
- index-new.html、dawanbei_index.html、huaxiahbei_index.html、
  gangaohei_index.html  →  repo 根目錄（omath/）
- dawanbei-2023/index.html、dawanbei-2023/paper.pdf
                        →  omath/dawanbei-2023/
- dawanbei-2022/index.html、dawanbei-2022/paper.pdf
                        →  omath/dawanbei-2022/
- dawanbei-2019/2020/2021/index.html
                        →  omath/dawanbei-2019/ 等對應資料夾

注意
----
1. 冇 root index.html：你而家嘅主頁 https://nattoisemobileai-max.github.io/omath/
   唔會被覆蓋。index-new.html 係新版主頁，想用先自己改名做 index.html。
   頁面入面「返主頁」嘅連結指向現有主頁，照常運作。
2. 片係分開嘅：頁面入面嘅影片連結指向 dawanbei-2023/videos/ 同
   dawanbei-2022/videos/ 入面嘅 mp4（q01–q20 同 jiqiao-*.mp4）。
   已經上傳咗嘅片唔受影響；未上傳嘅片要用返之前嘅片包補上，
   唔補嘅話嗰幾條片會播唔到，但頁面其他功能（小測、錯題本、
   個人成績、技巧文字）全部照常。
3. paper.pdf 係試卷，頁面入面有嵌入顯示，細檔案，一齊上傳就得。
