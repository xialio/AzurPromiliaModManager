# 角色头像

这里放着公测 1.0 全部 24 名角色的头像（`<id>.png`，256×256 正方形，圆心裁切后显示）。
渲染层还支持「首字渐变字标」兜底：删掉某张图，对应角色就会自动换回渐变字标，不会报错。

## 图片来源

- 角色图标取自 **BWIKI 蓝色星原：旅谣 Wiki**（`wiki.biligame.com/ap`）各角色词条的官方立绘图标
- 处理方式：裁掉透明边 → 取顶部正方形（突出头部）→ 缩放到 256×256
- 美术版权归游戏开发/发行方所有，仅随本工具离线展示用；如不希望被收录可删掉对应文件

## 替换 / 新增

- 文件名 = 角色 id（见 `lib/characters.js` 的 `id`），扩展名支持 `.png` / `.webp` / `.jpg` / `.jpeg` / `.svg`
- 例：`abby.png`（阿比）、`tushanxiaoyu.webp`（涂山小玉）、`morwyn.png`（末音）
- 建议正方形、256×256 以上，人物头部居中偏上

现有 id（与 `lib/characters.js` 的 `CHARACTERS` 一致，顺序 5★ → 4★）：

5★：`tushanxiaoyu` 涂山小玉 · `chiyo` 源千代 · `luoqing` 洛卿 · `ruby` 红宝石 · `shalle` 夏儿 ·
`abby` 阿比 · `luruka` 璐璐卡 · `falanta` 法兰塔 · `gisebel` 姬瑟贝露 · `morwyn` 末音 ·
`lanxiangzi` 兰香子 · `misha` 米砂 · `pepe` 佩佩

4★：`starborn` 星临者 · `hanyouyou` 寒悠悠 · `thelala` 忒拉拉 · `pengpeng` 芃芃 · `lily` 莉莉 ·
`symphoria` 西芙莉雅 · `miti` 米蒂 · `kataru` 卡塔露 · `nono` 诺诺 · `maple` 枫糖 · `anais` 艾妮丝

新增角色：在 `lib/characters.js` 的 `CHARACTERS` 里加一条（id / name / en / rarity / element / aliases / accent），再往这里放一张同名图片即可。

伪分区也没有图片时走首字渐变；「通用组件」的图就是 `utility.png`（程序图标同款）。
