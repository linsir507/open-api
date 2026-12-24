# SillyTavern · Open-API 中转站供应商扩展

给 [SillyTavern](https://github.com/SillyTavern/SillyTavern)（酒馆）用的一个小扩展：装完后，**API 连接 → Chat Completion → 来源（Source）** 里会多出 **Custom Providers → Open-API 中转站**。选中即自动填好接口地址，并只列出 6 个推荐模型，填上 Key 就能聊。

- 需要 **SillyTavern 1.20.1 及以上**（用到它 1.20.x 新增的 Custom Providers API，`apiVersion: 1`）
- **不包含** SillyTavern 的任何源码；不修改酒馆核心；只调用它公开的扩展接口
- **不读取、不保存、不发送** 你的 API Key（Key 由酒馆自己的 Key 输入框管理）
- 不发起任何网络请求，纯本地声明
- 本仓库只有 2 个代码文件（`manifest.json` + `index.js`），MIT 许可

> 如果你用的酒馆版本低于 1.20.1，装了也不会出现选项（控制台会有一行 `[Open-API] 当前酒馆版本没有 Custom Providers API…`）。此时按官方方式手填 `Custom (OpenAI-compatible)` 即可：API 地址 `https://open-api.vip/v1`，模型填 `claude-sonnet-5-5` / `gemini-3.8-flash` / `deepseek-chat` 等。

## 安装（二选一）

### 方式 1：酒馆内从 URL 安装（推荐）

1. 打开酒馆 → 顶部 **Extensions / 扩展** 面板 → **Install extension / 安装扩展**
2. 填本仓库地址：
   ```
   https://github.com/<OWNER>/sillytavern-openapi-provider
   ```
   （`<OWNER>` 替换成仓库实际所属账号；不带 `.git` 也可以）
3. 装完刷新页面 → 扩展列表出现「Open-API 中转站（供应商预设）」并自动启用

### 方式 2：手动放文件夹

1. 关掉酒馆
2. 把本仓库的 `manifest.json`、`index.js` 放进
   `SillyTavern/public/scripts/extensions/third-party/openapi-provider/`
3. 重开酒馆 → 扩展列表里出现该扩展

## 用起来长什么样

1. **API 连接** → API 选 `Chat Completion` → 来源（Source）下拉 → **Custom Providers → Open-API 中转站**
2. 地址自动填成 `https://open-api.vip/v1`，模型默认 `claude-sonnet-5-5`，下拉里只有 6 个推荐模型：

   | 模型 ID | 适合 |
   | --- | --- |
   | `claude-sonnet-5-5` | 长剧情 / 文笔（默认） |
   | `claude-opus-5-5` | 复杂人设 / 精品（更贵） |
   | `gemini-4-neon` | 超长上下文 / 多角色 |
   | `gemini-4-hydrogen` | 日常聊天 |
   | `gpt-6.2-sol` | 逻辑 / 结构化 |
   | `deepseek-chat` | 省钱首选 |

3. 把在 [open-api.vip](https://open-api.vip) 控制台创建的 `sk-...` Key 粘贴到 Key 输入框 → 连接 → 开聊。
4. 卡片上的 **Documentation** 按钮指向 `https://open-api.vip/guide`。

> 模型 ID 与价格以控制台为准。改了模型名之后改 `index.js` 里的 `models.suggestions` 即可。

## 为什么用 manual 模型列表

酒馆在 Custom 源下会请求 `GET <custom_url>/models` 并原样把结果塞进模型下拉（不过滤）。Open-API 的 `/v1/models` 里有图片、语音、转写等非聊天模型，直接列出来会让用户选错。这个扩展用 `models.mode: 'manual'`，下拉只保留上面 6 个聊天推荐模型。

## 自测（3 分钟）

- 装好后刷新 → Source 下拉出现 **Custom Providers → Open-API 中转站** → 选中后 URL 自动是 `https://open-api.vip/v1`，模型下拉只有 6 项
- F12 Console 应有一行 `[Open-API] 已在「Custom Providers」分组注册供应商`
- 没出现 → 检查：酒馆版本是否 ≥ 1.20.1；扩展是否启用；文件夹层级是否 `<third-party>/openapi-provider/manifest.json`

## 常见问题

- **旧版酒馆**：没有 `customProviders` API → 扩展自动提示并跳过注册，不影响酒馆其它功能。
- **酒馆升级后字段校验报错**：`custom-providers.js` 对 `definition` 只允许 `label / defaults / models / auth / controls / documentationUrl / supportUrl / note` 这几个字段，本扩展只用了其中合法的。
- **想彻底卸载**：扩展面板删除即可；也可以在 Custom 连接里切回「Manual / 手动配置」，已保存的 Key 仍留在酒馆本地。

## 免责 / 边界

- 本扩展只做「预填」与展示，不代理、不中转任何请求；能否通话取决于你的 Key 与 Open-API 服务状态。
- 不做任何绕过审查 / 破甲 / 违规用途；请遵守 [Open-API 使用条款](https://open-api.vip/terms) 与所在地法律。
- **与 SillyTavern 项目无隶属关系**，SillyTavern 为 AGPL-3.0，本项目不包含其源码。

## License

MIT（见 `LICENSE`）
