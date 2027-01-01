# Azur Mod Manager

<p align="center">
  <img src="docs/screenshots/icon.png" width="96" alt="Azur Mod Manager 图标">
</p>

《蓝色星原：旅谣》(Azur Promilia) 的 Mod 管理器 —— 社区分支版（v0.1.8）。

在上游 **AzurModManager**（作者 ziHeng27-3）的基础上，重做了模组库界面：**按角色组织的头像库 + 角色皮肤多开**。
纯 Electron（JavaScript / HTML / CSS），绿色版免安装。

---

## 本分支改了什么

- **角色库（Timbre 风格）**：Mod 库首屏是公测 1.0 全员 24 名角色的头像墙（5★ 13 + 4★ 11），点角色进入 TA 的 Mod 页；
  鼠标滑过角色卡有上浮、头像缩放、扫光与描边发光动效。
- **真实角色头像**：24 张官方图标内置在 `ui/assets/characters/<id>.png`，删除某张图会自动退回首字渐变头像。
- **角色皮肤 · 可多开**：角色页可新建多个「皮肤」，把 Mod 卡片拖到皮肤上即归类。
  同一皮肤只启用一个 Mod，不同皮肤互不影响 → 拖到不同皮肤就能同时多开几个 Mod。
- **悬停自展开侧栏**：左栏默认收成 58px 图标栏，鼠标移上去浮出展开、移开自动收回（不挤主区域）；
  可拖拽调宽（150–340px），点「固定展开」常驻，状态会被记住。
- **界面与图标**：程序图标（多尺寸 `build/icon.ico`）与「通用组件」卡片图标已更换；去掉左上角品牌区；
  「返回角色库」按钮放在主区域「Mod 库」标题右侧；保留暖色 / 赛博双主题。
- 保留上游能力：拖拽导入（文件夹 / `zip` / `rar` / `7z`）、自动识别 Mod 根目录与类型、一键注入启动、
  运行中热重载、按 `config.ui.json` 生成设置面板、三档冲突检测、国服 / 台服 / 日服自动识别。

## 界面预览

**角色库（主界面）** —— 24 名角色头像墙 + 通用组件，点角色进入 TA 的 Mod 页：

![角色库主界面](docs/screenshots/gallery.png)

**角色页与皮肤** —— 大头像 + 皮肤条，Mod 卡片拖进不同皮肤即可同时多开：

![角色页与皮肤](docs/screenshots/character-skins.png)

**侧栏悬停自动展开 / 收起** —— 默认 58px 图标栏，鼠标移上去浮出展开：

![侧栏悬停展开](docs/screenshots/sidebar-hover.png)

---

## 下载

到 **[Releases](../../releases/latest)** 下载最新的 `AzurModManager-0.1.8.zip`，解压即用，不用安装：

```
AzurModManager-0.1.8\
├── AzurModManager.exe      ← 双击运行
├── resources\              程序本体与加载器引擎
├── 3DMigoto-LICENSE\       第三方组件许可证
├── THIRD-PARTY-NOTICES.md  第三方许可声明
└── LICENSE.txt             本项目许可证（GPL-3.0）
```

## 使用

1. 首次打开点「选择游戏 exe」，选中游戏目录里的 `AzurPromilia.exe`（三个区服自动识别）。
2. 把 Mod 文件夹或压缩包拖进窗口即可导入；回到角色库点对应角色看 TA 的 Mod。
3. 点「启动游戏」并注入：外观类（3DMigoto）选「启动并注入」，功能类（AzurLua）选「启动并注入 + AzurLua」。

### 角色与皮肤

- **归属**：按 Mod 目录名、`mod.ini` 注释、描述里出现的角色名/英文名/别名自动归类；
  在 `mod.ini` 里写 `character = 阿比` 可显式指定。认不出的进「未分类」，`_` 开头或 apmittl 进「通用组件」。
- **头像**：`ui/assets/characters/<id>.png`（png / webp / jpg / svg，256×256 即可），id 见该目录 `README.md`。
- **皮肤**：`＋ 新皮肤` 新建、双击名字重命名、点 × 删除（Mod 回到默认皮肤）；Mod 卡片可拖到皮肤胶囊或「＋ 新皮肤」。
  配置存在 `%APPDATA%\AzurModManager\skins.json`，开关 Mod（改 `DISABLED_` 前缀）不会丢归属。
- **启停**：Mod 卡片开关；同皮肤内启用新的会自动关掉旧的，不同皮肤可各开一个。

## 从源码运行 / 打包

```powershell
npm install
npm start                         # 开发模式运行
npx electron-builder --win dir   # 产出 dist\win-unpacked
npm run dist                      # 或直接打 portable exe
```

---

## 更新记录（本分支）

- **0.1.8** 去掉角色悬停弹出卡片，只保留头像卡动效；README 精简为以分支改动为主。
- **0.1.7** 新程序图标 / 通用组件图标（多尺寸 ICO）；侧栏默认折叠、悬停自动展开收起；返回按钮移到「Mod 库」标题旁。
- **0.1.6** 角色皮肤（同皮肤单开、异皮肤多开，拖拽归类）；去掉左上角品牌区。
- **0.1.5** 角色库头像墙 + 24 名全角色头像；同角色单开；侧栏可拖拽伸缩 / 折叠。
- **0.1.4** 新增角色表与归类逻辑，Mod 库按角色分区（过渡版）。

## 许可与致谢

- 本项目以 [GPL-3.0](LICENSE) 发布；上游作者 ziHeng27-3。
- 加载器：[3DMigoto](https://github.com/bo3b/3Dmigoto)（分发内为 [XXMI](https://github.com/SpectrumQT/XXMI-Launcher) 1.4.5 分支构建）；AzurLua（MIT，作者 horizon8964）。
- 角色图标与游戏美术版权归游戏开发 / 发行方所有，仅随本工具离线展示；如不希望被收录，删除 `ui/assets/characters/` 下对应文件即可。
- 详细第三方许可见 `THIRD-PARTY-NOTICES.md` 与各组件自带许可证。
