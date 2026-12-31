# 书法圣经 (Calligraphy Bible)
https://stanleywoosweeleong.github.io/ChineseBible/

The whole Chinese Bible in the hand of one of six masters: 颜真卿, 欧阳询, 柳公权, 赵孟頫, 王羲之, 苏轼. The reader picks the master, and reads 竖排 (top to bottom, right to left, page by page) or 横排 (left to right). Works offline. The app is for Chinese readers, so it is in traditional Chinese only (search also takes simplified).

## Files
- `src/` template, script and data. `python3 build.py` writes `index.html` (the app) and `preview.html` (the same without the web app links).
- `fonts/<master>-<number>.woff2`: each covers all 3,089 characters of the Bible, with upright-page punctuation (`vert`).
- `text/cuv-5.txt`: `book|chapter|verse|last verse|text`, 31,032 lines. `[ ]` marks words the translators added. Eleven verses that this edition gives only as a note begin with （有古卷加：. Those notes are from the public-domain text at https://ebible.org/cmn-cu89t/.
- `src/pdf.js`, `pdf/<hand>-<number>.bin`: 整卷存成 PDF. The phone makes the file itself, across or down, in the chosen hand. The `.bin` holds the outlines and spacing of the same-numbered web font; make a new one whenever that font gets a new number, and keep the previous one.
- `sw.js`: updates itself. No version to bump.

The previous number of each font and of the text stays in the folder, for phones that still have the older page. Delete only files two versions old.

**To correct a font or the text:** give the file a new number (`yan-2.woff2`, `cuv-5.txt`). Font numbers are `ver` in `src/data.json`; the text name is in `src/app.js`. Then build. Files with an old number are never fetched again by a phone that has them.

## Where the characters come from
Each font takes the master's own characters first. The rest are built from strokes and parts cut from the same works. In the app, 標出哪些字不是原字 marks them.

| Master | His own | Source |
|---|---|---|
| 颜真卿 | 717 | 多宝塔碑; 麻姑仙坛记, Tokyo National Museum TB-1372. Another 167 by 何绍基, TB-1328 |
| 欧阳询 | 450 | 九成宫醴泉铭 TB-75; 皇甫诞碑 TB-1367 |
| 柳公权 | 463 | 神策军碑; 玄秘塔碑 |
| 赵孟頫 | 638 | 快雪时晴帖跋, National Palace Museum, Taipei; 张总管墓志铭; 洛神赋 |
| 王羲之 | 556 | 兰亭序, Tang tracing copy; 快雪时晴帖, Tang copy, National Palace Museum, Taipei; 集王圣教序 TB-1364, put together in 672 from his characters |
| 苏轼 | 254 | 赤壁赋, National Palace Museum, Taipei (open data); 寒食帖; 表忠观碑 TB-687. Another 6 by 文徵明, who wrote the lost opening of 赤壁赋 |

Tokyo National Museum images: ColBase (https://colbase.nich.go.jp), cropped and made into fonts. Stroke positions of built characters were guided by Make Me a Hanzi (Arphic Public License) and CJKVI-IDS.

The fonts are still being checked, character by character.

## Bible text
和合本, 1919, 上帝 edition, traditional characters, from midvash/bible-data. That copy uses some modern names (撒馬利亞, 呂便, 凱撒) and wording. They are set back to the older 和合本 ones (撒瑪利亞, 流便, 該撒, 儆醒, 不至滅亡), checked against two other 和合本 texts. The Hong Kong Bible Society has claimed rights in Hong Kong and Macau.

## Font installer

`install/` is a separate page that puts the six fonts on an iPhone (configuration profile), gives the TTF files to Android and computers, and turns short text into a picture. Build it with `python3 install/build.py`.

These fonts hold about 5,400 traditional characters each, plus figures and English letters, so they also work for everyday text. The Bible app keeps its own smaller fonts. `install/s2t.js` (opencc-js, licence beside it) changes simplified text to traditional before the picture is drawn. `install/more/` holds the characters the Bible does not use; the page loads that file only when the text needs it.
