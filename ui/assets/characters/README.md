# 角色头像

Mod 库里每个角色默认用「首字渐变字标」当头像，离线可用、不需要任何图片。

想换成真实立绘头像，把图片按下面的规则放进来就会**自动覆盖**，不用改代码：

- 文件名 = 角色 id（见 `lib/characters.js` 里的 `id`），扩展名支持 `.png` / `.webp` / `.jpg` / `.jpeg` / `.svg`
- 例：`abby.png`（阿比）、`tushanxiaoyu.webp`（涂山小玉）、`morwyn.png`（末音）
- 建议正方形、256×256 以上；显示时会按圆形裁切（`border-radius: 50%` + `cover`），所以主体尽量居中
- 不建议用带大面积透明底的原图，圆环描边会透出来

已有的 id 一览（与 `lib/characters.js` 的 `CHARACTERS` 保持一致）：

`starborn` 星临者 · `tushanxiaoyu` 涂山小玉 · `lanxiangzi` 兰香子 · `maple` 枫糖 · `abby` 阿比 ·
`morwyn` 末音 · `shalle` 夏儿 · `luruka` 璐璐卡 · `misha` 米砂 · `miti` 米蒂 · `gisebel` 姬瑟贝露 ·
`ruby` 红宝石 · `chiyo` 源千代 · `thelala` 忒拉拉 · `symphoria` 西芙莉雅 · `anais` 艾妮丝 ·
`pepe` 佩佩 · `falanta` 法兰塔 · `kataru` 卡塔露 · `pengpeng` 芃芃

新增角色时：在 `lib/characters.js` 的 `CHARACTERS` 里加一条（id / name / en / aliases / accent），再往这里放一张同名图片即可。
