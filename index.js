/**
 * Open-API 中转站 · SillyTavern 供应商扩展（原型，未上架）
 *
 * 作用：在 SillyTavern 1.20.1+ 的「Chat Completion → 来源」里，
 *      多出一个 Custom Providers 分组下的「Open-API 中转站」，选中即自动填好 API 地址与推荐模型。
 * 不做：不读取/不保存 Key（Key 仍由用户自己在 Key 输入框填，存在酒馆本地）；不发任何网络请求；不收集数据。
 * 依赖：SillyTavern 1.20.1+（Custom Providers API v1，见 public/scripts/custom-providers.js）。
 * 许可：本扩展代码可随资料包转发；SillyTavern 本体为 AGPL-3.0，本扩展不包含其任何源码。
 */

/** @type {import('../../../custom-providers.js').CustomProviderDefinition} */
const PROVIDER = {
    label: 'Open-API 中转站',
    note: '注册 open-api.vip → 控制台创建令牌 → 把 sk- 开头的 Key 粘贴到 Key 输入框',
    documentationUrl: 'https://open-api.vip/guide',
    supportUrl: 'https://open-api.vip/',
    // 选中后自动带入 Custom (OpenAI-compatible) 的地址与默认模型
    defaults: {
        custom_url: 'https://open-api.vip/v1',
        custom_model: 'claude-sonnet-5-5',
    },
    // manual：不抓 /v1/models 的 312 个模型，只给这 6 个推荐模型（下拉清爽，不会选到图片/语音模型）
    models: {
        mode: 'manual',
        suggestions: [
            { id: 'claude-sonnet-5-5', label: 'Claude Sonnet 5.5 · 长剧情首选' },
            { id: 'claude-opus-5-5', label: 'Claude Opus 5.5 · 复杂人设 / 精品' },
            { id: 'gemini-4-neon', label: 'Gemini 4 Neon · 超长上下文 / 多角色' },
            { id: 'gemini-4-hydrogen', label: 'Gemini 4 Hydrogen · 日常聊天' },
            { id: 'gpt-6.2-sol', label: 'GPT 6.2 Sol · 逻辑 / 结构化' },
            { id: 'deepseek-chat', label: 'DeepSeek Chat · 省钱首选' },
        ],
    },
    auth: { mode: 'bearer', required: true },
};

/** @type {{ unregister: () => void } | null} */
let handle = null;

export function onActivate() {
    if (handle) return;
    const ctx = SillyTavern.getContext();
    const api = ctx?.customProviders;
    if (!api || api.apiVersion !== 1) {
        console.warn('[Open-API] 当前酒馆版本没有 Custom Providers API（需要 1.20.1+）。请改用图文教程里的手动接入：Custom (OpenAI-compatible)。');
        return;
    }
    handle = api.register('openapi', PROVIDER);
    console.log('[Open-API] 已在「Custom Providers」分组注册供应商：', handle.id);
}

export function onDisable() {
    handle?.unregister();
    handle = null;
}
