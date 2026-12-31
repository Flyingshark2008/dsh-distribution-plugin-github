# dsh-distribution-demo

一个用于演示 DeepSeek Harness（DSH）插件三种分发方式的最小插件：npm 包、本地目录、GitHub 仓库。
插件本身没有第三方依赖、没有构建步骤，同时提供一个 Host 工具和一个 Web 徽标。

## 功能

- Host 工具 `distribution_demo_info`：返回插件名称、版本和实际安装目录；本地链接安装会显示源目录。
- Web 徽标：在消息输入框下方显示“Distribution demo / 分发示例”。

## 安装

安装入口都是 DSH Web 的 **Plugins** 页面：点 **Add plugin**，输入下面的值，再点 **Install**。

- DSHM 端侧（手机/平板）：支持 npm 包名和 GitHub 地址，**不支持本地目录**。
- 标准 DSH（桌面/CLI）：支持下面的三种方式。

1. **npm**（发布之后）

   ```text
   dsh-distribution-demo
   ```

   也可指定版本，例如 `dsh-distribution-demo@1.0.0`。

2. **本地目录**

   填写插件的**绝对路径**，例如：

   ```text
   /storage/Users/currentUser/Documents/默认工作区/dsh-distribution-demo
   ```

   Windows 示例：`C:\Users\you\dsh-distribution-demo`。

   > DSHM 端侧（手机/平板）的安装器目前只接受 npm 包名和 GitHub 地址，填入本地目录会提示“无法识别的插件标识”。在 DSHM 上请改用下面的 npm 或 GitHub 方式；标准 DSH（桌面/CLI）支持本地绝对路径安装。

3. **GitHub**

   先确认仓库里已经提交了 `index.js`、`client.js`、`cordis.patch.yml`、`locale/`、`icon.svg` 和 `package.json`，然后填写：

   ```text
   github:你的用户名/dsh-distribution-demo
   ```

   或完整地址 `https://github.com/你的用户名/dsh-distribution-demo`；需要固定版本时在末尾加 `#v1.0.0`。

安装后启用插件。DSHM 端侧安装后需要重启应用，插件行才会挂载；标准 DSH 通常可热加载。然后在新会话中验证：

- 让 Agent 调用 `distribution_demo_info`，应返回版本与安装目录；
- 消息输入框下方应出现“Distribution demo”（英文界面）或“分发示例”（中文界面）徽标。

## 改成你自己的插件

复制整个目录后，至少替换这些位置：

- `package.json`：`name`、`description`、`engines.dsh`，以及发布前补上 `repository`、`homepage`、`bugs`。
- `cordis.patch.yml`：`id` 和 `name`（`name` 必须等于新的包名）。
- `index.js`：`export const name`、工具名 `distribution_demo_info` 及工具描述。
- `client.js`：第一行的模块 `id`（必须等于包名）、`NS` 和词典。
- `locale/*.json`：标题、描述，以及需要时补其他语言。
- `icon.svg`：换成自己的原创图标。

如果要发布到 npm，记得把 `package.json` 的 `name` 改成尚未被占用的包名；如果通过 GitHub 安装，确认仓库是公开的，且仓库根目录就是插件目录。

## 发布到 npm

发布前先自检语法和打包清单：

```bash
npm run check
npm pack --dry-run
```

确认 `index.js`、`client.js`、`cordis.patch.yml`、`locale/*.json`、`icon.svg` 和 `README.md` 都在清单里，再发布：

```bash
npm login
npm publish --access public
```

仓库自带 `.github/workflows/publish.yml`：推送 `v*` 标签时会先运行 `npm run check`，再自动发布。使用前在 GitHub 仓库的 Secrets 中添加 `NPM_TOKEN`（npm 的 Automation 或 Granular publish token）。

## 文件说明

| 文件 | 作用 |
| --- | --- |
| `index.js` | Host 半边，注册 `distribution_demo_info` 工具 |
| `client.js` | Web 半边，在 `conversation.composer.dock` 注册徽标 |
| `cordis.patch.yml` | 插件组合包声明，向 DSH 插入一行插件 |
| `locale/*.json` | 插件管理页的标题、描述和客户端文案 |
| `icon.svg` | 插件图标 |
| `.github/workflows/publish.yml` | 打标签后自动发布到 npm 的工作流 |

## English

`dsh-distribution-demo` is a scaffold DSH plugin with one Host tool (`distribution_demo_info`) and one Web badge below the message composer. It has no dependencies or build step and can be installed from npm (package name), a local directory (absolute path), or a GitHub repository (`github:OWNER/REPO`) through **Plugins** > **Add plugin**. The DSHM on-device installer supports only npm package names and GitHub addresses and requires an app restart after installation; local directory installation is available in standard DSH (desktop/CLI). Rename the package, row id, client module id, locales, and icon before publishing; add `repository`, `homepage`, and `bugs` to `package.json`, then push a `v*` tag or run `npm publish --access public`.
