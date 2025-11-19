module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/util [external] (util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("util", () => require("util"));

module.exports = mod;
}),
"[externals]/url [external] (url, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("url", () => require("url"));

module.exports = mod;
}),
"[externals]/http [external] (http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("http", () => require("http"));

module.exports = mod;
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[externals]/assert [external] (assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("assert", () => require("assert"));

module.exports = mod;
}),
"[externals]/querystring [external] (querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("querystring", () => require("querystring"));

module.exports = mod;
}),
"[externals]/buffer [external] (buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("buffer", () => require("buffer"));

module.exports = mod;
}),
"[externals]/zlib [external] (zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("zlib", () => require("zlib"));

module.exports = mod;
}),
"[externals]/https [external] (https, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("https", () => require("https"));

module.exports = mod;
}),
"[externals]/events [external] (events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("events", () => require("events"));

module.exports = mod;
}),
"[externals]/@prisma/client [external] (@prisma/client, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("@prisma/client", () => require("@prisma/client"));

module.exports = mod;
}),
"[project]/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Prisma Client 實例
// 使用 singleton 模式避免開發模式下建立多個連線
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs)");
;
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$29$__["PrismaClient"]({
    log: ("TURBOPACK compile-time truthy", 1) ? [
        'query',
        'error',
        'warn'
    ] : "TURBOPACK unreachable"
});
if ("TURBOPACK compile-time truthy", 1) globalForPrisma.prisma = prisma;
const __TURBOPACK__default__export__ = prisma;
}),
"[project]/app/api/auth/[...nextauth]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// NextAuth.js 驗證配置
__turbopack_context__.s([
    "GET",
    ()=>handler,
    "POST",
    ()=>handler,
    "authOptions",
    ()=>authOptions
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$prisma$2d$adapter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/@auth/prisma-adapter/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/google.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/providers/credentials.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
;
;
const authOptions = {
    adapter: (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f40$auth$2f$prisma$2d$adapter$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["PrismaAdapter"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"]),
    providers: [
        // Google OAuth
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$google$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            clientId: process.env.GOOGLE_CLIENT_ID || '',
            clientSecret: process.env.GOOGLE_CLIENT_SECRET || ''
        }),
        // Email/Password 登入 (開發測試用)
        (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$providers$2f$credentials$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])({
            name: 'Credentials',
            credentials: {
                email: {
                    label: "Email",
                    type: "email"
                },
                password: {
                    label: "Password",
                    type: "password"
                }
            },
            async authorize (credentials) {
                if (!credentials?.email || !credentials?.password) {
                    return null;
                }
                // 開發測試帳號 (實際上線應該移除)
                if (credentials.email === 'test@roomhub.com' && credentials.password === 'test123') {
                    // 確保測試用戶在資料庫中存在
                    let user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
                        where: {
                            email: 'test@roomhub.com'
                        }
                    });
                    if (!user) {
                        // 如果不存在，創建測試用戶
                        user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.create({
                            data: {
                                email: 'test@roomhub.com',
                                name: '測試用戶',
                                emailVerified: new Date()
                            }
                        });
                    }
                    return {
                        id: user.id,
                        email: user.email,
                        name: user.name,
                        image: user.image
                    };
                }
                return null;
            }
        })
    ],
    session: {
        strategy: 'jwt',
        maxAge: 30 * 24 * 60 * 60
    },
    pages: {
        signIn: '/auth/signin',
        error: '/auth/error'
    },
    callbacks: {
        async jwt ({ token, user }) {
            if (user) {
                token.id = user.id;
            }
            return token;
        },
        async session ({ session, token }) {
            if (session.user) {
                session.user.id = token.id;
            }
            return session;
        }
    },
    secret: process.env.NEXTAUTH_SECRET
};
const handler = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["default"])(authOptions);
;
}),
"[externals]/playwright [external] (playwright, esm_import)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

const mod = await __turbopack_context__.y("playwright");

__turbopack_context__.n(mod);
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, true);}),
"[externals]/node:stream [external] (node:stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:stream", () => require("node:stream"));

module.exports = mod;
}),
"[externals]/string_decoder [external] (string_decoder, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("string_decoder", () => require("string_decoder"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[externals]/node:assert [external] (node:assert, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:assert", () => require("node:assert"));

module.exports = mod;
}),
"[externals]/node:net [external] (node:net, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:net", () => require("node:net"));

module.exports = mod;
}),
"[externals]/node:http [external] (node:http, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:http", () => require("node:http"));

module.exports = mod;
}),
"[externals]/node:querystring [external] (node:querystring, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:querystring", () => require("node:querystring"));

module.exports = mod;
}),
"[externals]/node:events [external] (node:events, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:events", () => require("node:events"));

module.exports = mod;
}),
"[externals]/node:diagnostics_channel [external] (node:diagnostics_channel, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:diagnostics_channel", () => require("node:diagnostics_channel"));

module.exports = mod;
}),
"[externals]/node:util [external] (node:util, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:util", () => require("node:util"));

module.exports = mod;
}),
"[externals]/node:tls [external] (node:tls, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:tls", () => require("node:tls"));

module.exports = mod;
}),
"[externals]/node:buffer [external] (node:buffer, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:buffer", () => require("node:buffer"));

module.exports = mod;
}),
"[externals]/node:zlib [external] (node:zlib, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:zlib", () => require("node:zlib"));

module.exports = mod;
}),
"[externals]/node:perf_hooks [external] (node:perf_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:perf_hooks", () => require("node:perf_hooks"));

module.exports = mod;
}),
"[externals]/node:util/types [external] (node:util/types, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:util/types", () => require("node:util/types"));

module.exports = mod;
}),
"[externals]/node:worker_threads [external] (node:worker_threads, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:worker_threads", () => require("node:worker_threads"));

module.exports = mod;
}),
"[externals]/node:crypto [external] (node:crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:crypto", () => require("node:crypto"));

module.exports = mod;
}),
"[externals]/node:http2 [external] (node:http2, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:http2", () => require("node:http2"));

module.exports = mod;
}),
"[externals]/node:async_hooks [external] (node:async_hooks, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:async_hooks", () => require("node:async_hooks"));

module.exports = mod;
}),
"[externals]/node:console [external] (node:console, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:console", () => require("node:console"));

module.exports = mod;
}),
"[externals]/node:fs/promises [external] (node:fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:fs/promises", () => require("node:fs/promises"));

module.exports = mod;
}),
"[externals]/node:path [external] (node:path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:path", () => require("node:path"));

module.exports = mod;
}),
"[externals]/node:timers [external] (node:timers, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:timers", () => require("node:timers"));

module.exports = mod;
}),
"[externals]/node:dns [external] (node:dns, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("node:dns", () => require("node:dns"));

module.exports = mod;
}),
"[project]/lib/crawler/BaseCrawler.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

// 爬蟲基礎類別 - 提供通用爬蟲功能
__turbopack_context__.s([
    "BaseCrawler",
    ()=>BaseCrawler
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$29$__ = __turbopack_context__.i("[externals]/playwright [external] (playwright, esm_import)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cheerio$2f$dist$2f$esm$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/node_modules/cheerio/dist/esm/index.js [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cheerio$2f$dist$2f$esm$2f$load$2d$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/cheerio/dist/esm/load-parse.js [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$29$__
]);
[__TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
class BaseCrawler {
    config;
    browser = null;
    page = null;
    constructor(config){
        this.config = {
            maxPages: 5,
            maxProducts: 100,
            timeout: 30000,
            userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
            ...config
        };
    }
    /**
   * 初始化瀏覽器
   */ async initBrowser() {
        this.browser = await __TURBOPACK__imported__module__$5b$externals$5d2f$playwright__$5b$external$5d$__$28$playwright$2c$__esm_import$29$__["chromium"].launch({
            headless: true,
            args: [
                '--no-sandbox',
                '--disable-setuid-sandbox'
            ]
        });
        const context = await this.browser.newContext({
            userAgent: this.config.userAgent,
            viewport: {
                width: 1920,
                height: 1080
            }
        });
        this.page = await context.newPage();
        this.page.setDefaultTimeout(this.config.timeout);
    }
    /**
   * 關閉瀏覽器
   */ async closeBrowser() {
        if (this.page) {
            await this.page.close();
            this.page = null;
        }
        if (this.browser) {
            await this.browser.close();
            this.browser = null;
        }
    }
    /**
   * 等待頁面載入並處理 Lazy Load
   */ async waitForLazyLoad() {
        if (!this.page) return;
        // 滾動頁面以觸發 Lazy Load
        await this.page.evaluate(async ()=>{
            const distance = 100;
            const delay = 100;
            const maxScrolls = 20;
            for(let i = 0; i < maxScrolls; i++){
                window.scrollBy(0, distance);
                await new Promise((resolve)=>setTimeout(resolve, delay));
            }
            // 滾回頂部
            window.scrollTo(0, 0);
        });
        // 等待圖片載入
        await this.page.waitForTimeout(1000);
    }
    /**
   * 解析 HTML 內容
   */ parseHTML(html) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cheerio$2f$dist$2f$esm$2f$load$2d$parse$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["load"](html);
    }
    /**
   * 清理與正規化價格
   */ normalizePrice(priceStr) {
        // 移除所有空白字元
        priceStr = priceStr.trim().replace(/\s+/g, '');
        // 匹配價格與貨幣
        const match = priceStr.match(/([A-Z$¥€£₩]+)?([0-9,]+\.?[0-9]*)/i);
        if (!match) {
            return {
                price: 0,
                currency: 'TWD'
            };
        }
        const currencySymbol = match[1] || 'TWD';
        const priceNum = parseFloat(match[2].replace(/,/g, ''));
        // 貨幣符號對應
        const currencyMap = {
            '$': 'USD',
            'NT$': 'TWD',
            '¥': 'CNY',
            '€': 'EUR',
            '£': 'GBP',
            '₩': 'KRW'
        };
        const currency = currencyMap[currencySymbol] || currencySymbol;
        return {
            price: priceNum,
            currency
        };
    }
    /**
   * 清理與正規化尺寸
   */ normalizeDimensions(dimStr) {
        // 匹配常見格式：
        // "寬40 x 高50 x 深30 公分"
        // "40 x 50 x 30 cm"
        // "W40 x H50 x D30"
        const result = {};
        const patterns = [
            /寬\s*([0-9.]+)/i,
            /w(?:idth)?\s*[:\s]*([0-9.]+)/i,
            /([0-9.]+)\s*(?:x|×)\s*([0-9.]+)\s*(?:x|×)\s*([0-9.]+)/i
        ];
        // 嘗試匹配 W x H x D 格式
        const whd = dimStr.match(/([0-9.]+)\s*(?:x|×)\s*([0-9.]+)\s*(?:x|×)\s*([0-9.]+)/i);
        if (whd) {
            result.width = parseFloat(whd[1]);
            result.height = parseFloat(whd[2]);
            result.depth = parseFloat(whd[3]);
            return result;
        }
        // 個別匹配
        const widthMatch = dimStr.match(/寬\s*([0-9.]+)|w(?:idth)?\s*[:\s]*([0-9.]+)/i);
        if (widthMatch) {
            result.width = parseFloat(widthMatch[1] || widthMatch[2]);
        }
        const heightMatch = dimStr.match(/高\s*([0-9.]+)|h(?:eight)?\s*[:\s]*([0-9.]+)/i);
        if (heightMatch) {
            result.height = parseFloat(heightMatch[1] || heightMatch[2]);
        }
        const depthMatch = dimStr.match(/深\s*([0-9.]+)|d(?:epth)?\s*[:\s]*([0-9.]+)/i);
        if (depthMatch) {
            result.depth = parseFloat(depthMatch[1] || depthMatch[2]);
        }
        return result;
    }
    /**
   * 公開方法：開始爬取
   */ async crawl(category) {
        const startTime = Date.now();
        const products = [];
        const errors = [];
        try {
            await this.initBrowser();
            const listPageUrls = this.getListPageUrls(category);
            let totalProcessed = 0;
            for (const listUrl of listPageUrls){
                if (totalProcessed >= this.config.maxProducts) {
                    break;
                }
                try {
                    console.log(`[${this.config.source}] 正在爬取列表頁: ${listUrl}`);
                    await this.page.goto(listUrl, {
                        waitUntil: 'networkidle'
                    });
                    await this.waitForLazyLoad();
                    const html = await this.page.content();
                    const productUrls = await this.parseProductList(html);
                    console.log(`[${this.config.source}] 找到 ${productUrls.length} 個商品`);
                    for (const productUrl of productUrls){
                        if (totalProcessed >= this.config.maxProducts) {
                            break;
                        }
                        try {
                            console.log(`[${this.config.source}] 正在解析商品: ${productUrl}`);
                            await this.page.goto(productUrl, {
                                waitUntil: 'networkidle'
                            });
                            await this.waitForLazyLoad();
                            const productHtml = await this.page.content();
                            const product = await this.parseProductDetail(productUrl, productHtml);
                            products.push(product);
                            totalProcessed++;
                        } catch (err) {
                            const error = `商品解析失敗 (${productUrl}): ${err.message}`;
                            console.error(`[${this.config.source}] ${error}`);
                            errors.push(error);
                        }
                        // 延遲以避免過度請求
                        await this.page.waitForTimeout(500);
                    }
                } catch (err) {
                    const error = `列表頁爬取失敗 (${listUrl}): ${err.message}`;
                    console.error(`[${this.config.source}] ${error}`);
                    errors.push(error);
                }
            }
            return {
                success: products.length > 0,
                productsFound: products.length,
                products,
                errors: errors.length > 0 ? errors : undefined,
                timestamp: new Date()
            };
        } catch (err) {
            console.error(`[${this.config.source}] 爬蟲執行失敗:`, err);
            return {
                success: false,
                productsFound: 0,
                products: [],
                errors: [
                    err.message
                ],
                timestamp: new Date()
            };
        } finally{
            await this.closeBrowser();
            const duration = ((Date.now() - startTime) / 1000).toFixed(2);
            console.log(`[${this.config.source}] 爬蟲完成，耗時 ${duration}s，獲得 ${products.length} 個商品`);
        }
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/crawler/IkeaCrawler.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

// IKEA Taiwan 爬蟲
__turbopack_context__.s([
    "IkeaCrawler",
    ()=>IkeaCrawler
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/BaseCrawler.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
class IkeaCrawler extends __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["BaseCrawler"] {
    constructor(){
        super({
            source: 'ikea',
            baseUrl: 'https://www.ikea.com.tw',
            maxPages: 3,
            maxProducts: 50
        });
    }
    /**
   * 獲取產品列表頁 URLs
   */ getListPageUrls(category) {
        const categories = category ? [
            category
        ] : [
            'living-room',
            'bedroom',
            'dining',
            'workspace',
            'storage'
        ];
        // 注意：這裡使用示範 URL，實際使用時需替換為真實 IKEA Taiwan 分類頁
        return categories.map((cat)=>`${this.config.baseUrl}/zh/collections/${cat}`);
    }
    /**
   * 解析產品列表頁
   */ async parseProductList(html) {
        const $ = this.parseHTML(html);
        const productUrls = [];
        // IKEA 產品連結通常在特定的選擇器中
        // 注意：以下選擇器為示範，實際需根據 IKEA 網站結構調整
        $('.product-card a, .product-item a, [data-product-link]').each((_, el)=>{
            const href = $(el).attr('href');
            if (href) {
                const fullUrl = href.startsWith('http') ? href : `${this.config.baseUrl}${href}`;
                if (fullUrl.includes('/products/') || fullUrl.includes('/p/')) {
                    productUrls.push(fullUrl);
                }
            }
        });
        // 去重
        return [
            ...new Set(productUrls)
        ];
    }
    /**
   * 解析產品詳情頁
   */ async parseProductDetail(url, html) {
        const $ = this.parseHTML(html);
        // 標題
        const title = $('h1.product-title, [data-product-name], .product-name').first().text().trim() || '未知商品';
        // 價格（示範選擇器）
        const priceText = $('.price, .product-price, [data-price]').first().text().trim();
        const { price, currency } = this.normalizePrice(priceText || 'NT$0');
        // 圖片
        const images = [];
        $('.product-image img, .gallery-image img, [data-product-image]').each((_, el)=>{
            const src = $(el).attr('src') || $(el).attr('data-src');
            if (src && !src.includes('placeholder')) {
                // 確保是絕對 URL
                const imgUrl = src.startsWith('http') ? src : `${this.config.baseUrl}${src}`;
                images.push(imgUrl);
            }
        });
        // 尺寸（從規格表或描述中提取）
        const specsText = $('.specifications, .product-specs, .details').text();
        const dimensions = this.normalizeDimensions(specsText);
        // 材質
        let material;
        const materialMatch = specsText.match(/材質[：:]\s*([^。\n]+)/i) || specsText.match(/material[：:]\s*([^。\n]+)/i);
        if (materialMatch) {
            material = materialMatch[1].trim();
        }
        // 分類（從 URL 或麵包屑提取）
        let category = 'furniture';
        const breadcrumbs = $('.breadcrumb a').map((_, el)=>$(el).text().trim()).get();
        if (breadcrumbs.length > 0) {
            category = breadcrumbs[breadcrumbs.length - 1] || category;
        }
        // 標籤
        const tags = [];
        $('.product-tags span, .tags span').each((_, el)=>{
            tags.push($(el).text().trim());
        });
        // 評分與評論數
        const ratingText = $('.rating, .star-rating, [data-rating]').first().text();
        const ratingMatch = ratingText.match(/([0-9.]+)/);
        const rating = ratingMatch ? parseFloat(ratingMatch[1]) : undefined;
        const reviewsText = $('.reviews-count, .review-count').first().text();
        const reviewsMatch = reviewsText.match(/([0-9,]+)/);
        const reviews = reviewsMatch ? parseInt(reviewsMatch[1].replace(/,/g, '')) : undefined;
        return {
            title,
            price,
            currency,
            material,
            style: 'nordic',
            width: dimensions.width,
            height: dimensions.height,
            depth: dimensions.depth,
            images: images.slice(0, 5),
            category,
            tags: tags.length > 0 ? tags : undefined,
            rating,
            reviews,
            shipTo: [
                'TW'
            ],
            flatPack: true,
            warranty: '1年保固',
            externalUrl: url,
            source: 'ikea'
        };
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/crawler/MockCrawler.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Mock 爬蟲 - 用於開發測試，產生假資料
__turbopack_context__.s([
    "MockCrawler",
    ()=>MockCrawler
]);
class MockCrawler {
    config;
    constructor(){
        this.config = {
            source: 'mock',
            baseUrl: 'https://mock.example.com',
            maxProducts: 20
        };
    }
    /**
   * 產生隨機商品資料
   */ generateMockProduct(index) {
        const categories = [
            '沙發',
            '床架',
            '餐桌',
            '書桌',
            '衣櫃',
            '書櫃',
            '茶几',
            '床頭櫃'
        ];
        const materials = [
            '實木',
            '金屬',
            '布藝',
            '皮革',
            '竹編',
            '玻璃',
            '大理石'
        ];
        const styles = [
            'modern',
            'nordic',
            'industrial',
            'japanese',
            'american',
            'chinese'
        ];
        const colors = [
            '白色',
            '黑色',
            '木質色',
            '灰色',
            '米色',
            '藍色'
        ];
        const category = categories[index % categories.length];
        const material = materials[index % materials.length];
        const style = styles[index % styles.length];
        const basePrice = 1000 + index * 500 + Math.random() * 3000;
        const price = Math.round(basePrice / 100) * 100;
        return {
            title: `${category} - ${material}材質 (型號 ${1000 + index})`,
            price,
            currency: 'TWD',
            material,
            style,
            width: 80 + Math.random() * 120,
            height: 70 + Math.random() * 100,
            depth: 40 + Math.random() * 80,
            weight: 10 + Math.random() * 40,
            images: [
                `https://images.unsplash.com/photo-${1600000000000 + index * 1000}?w=800&h=800&fit=crop`,
                `https://images.unsplash.com/photo-${1600000000000 + index * 1000 + 100}?w=800&h=800&fit=crop`
            ],
            category,
            tags: [
                style,
                material,
                colors[index % colors.length]
            ],
            rating: 3.5 + Math.random() * 1.5,
            reviews: Math.floor(Math.random() * 500),
            sold: Math.floor(Math.random() * 1000),
            shipTo: [
                'TW',
                'US',
                'JP'
            ],
            flatPack: Math.random() > 0.5,
            warranty: Math.random() > 0.5 ? '1年保固' : '2年保固',
            externalUrl: `https://mock.example.com/product/${1000 + index}`,
            source: 'mock'
        };
    }
    /**
   * 模擬爬取過程
   */ async crawl() {
        console.log('[Mock] 開始產生測試資料...');
        // 模擬延遲
        await new Promise((resolve)=>setTimeout(resolve, 1000));
        const products = [];
        const productsCount = this.config.maxProducts || 20;
        for(let i = 0; i < productsCount; i++){
            products.push(this.generateMockProduct(i));
        }
        console.log(`[Mock] 產生了 ${products.length} 個測試商品`);
        return {
            success: true,
            productsFound: products.length,
            products,
            timestamp: new Date()
        };
    }
}
}),
"[project]/lib/crawler/CrawlerManager.ts [app-route] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

// 爬蟲系統入口 - 統一管理所有爬蟲
__turbopack_context__.s([
    "CrawlerManager",
    ()=>CrawlerManager,
    "crawlerManager",
    ()=>crawlerManager
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$IkeaCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/IkeaCrawler.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$MockCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/MockCrawler.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/BaseCrawler.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$IkeaCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__,
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$IkeaCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$BaseCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
class CrawlerManager {
    crawlers;
    constructor(){
        this.crawlers = new Map();
        this.registerCrawlers();
    }
    /**
   * 註冊所有可用的爬蟲
   */ registerCrawlers() {
        this.crawlers.set('ikea', __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$IkeaCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["IkeaCrawler"]);
        this.crawlers.set('mock', __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$MockCrawler$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["MockCrawler"]);
    // 未來可以在這裡添加更多爬蟲
    // this.crawlers.set('taobao', TaobaoCrawler)
    // this.crawlers.set('amazon', AmazonCrawler)
    }
    /**
   * 獲取可用的爬蟲列表
   */ getAvailableCrawlers() {
        return Array.from(this.crawlers.keys());
    }
    /**
   * 執行指定的爬蟲
   */ async runCrawler(source, category) {
        const CrawlerClass = this.crawlers.get(source);
        if (!CrawlerClass) {
            throw new Error(`找不到爬蟲: ${source}`);
        }
        const crawler = new CrawlerClass();
        return await crawler.crawl(category);
    }
    /**
   * 執行所有爬蟲
   */ async runAllCrawlers() {
        const results = {};
        for (const source of this.crawlers.keys()){
            try {
                console.log(`\n執行 ${source} 爬蟲...`);
                results[source] = await this.runCrawler(source);
            } catch (error) {
                console.error(`${source} 爬蟲執行失敗:`, error.message);
                results[source] = {
                    success: false,
                    productsFound: 0,
                    products: [],
                    errors: [
                        error.message
                    ],
                    timestamp: new Date()
                };
            }
        }
        return results;
    }
}
const crawlerManager = new CrawlerManager();
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
"[project]/lib/scoring.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// AI 評分引擎 - 自動計算商品評分
__turbopack_context__.s([
    "calculateDurabilityRisk",
    ()=>calculateDurabilityRisk,
    "calculateOverallScore",
    ()=>calculateOverallScore,
    "calculatePopularityScore",
    ()=>calculatePopularityScore,
    "calculateShippingRisk",
    ()=>calculateShippingRisk,
    "calculateSizeMatchScore",
    ()=>calculateSizeMatchScore,
    "scoreProduct",
    ()=>scoreProduct,
    "scoreProducts",
    ()=>scoreProducts
]);
function calculatePopularityScore(input) {
    const { rating = 0, reviews = 0, sold = 0 } = input;
    // 評分貢獻 (0-5 -> 0-40)
    const ratingScore = rating / 5 * 40;
    // 評論數貢獻 (0-500 -> 0-30)
    const reviewScore = Math.min(reviews / 500 * 30, 30);
    // 銷售數貢獻 (0-1000 -> 0-30)
    const soldScore = Math.min(sold / 1000 * 30, 30);
    const total = ratingScore + reviewScore + soldScore;
    // 正規化到 0-100
    return Math.round(Math.min(total, 100));
}
function calculateDurabilityRisk(input) {
    const { material, price, rating = 0 } = input;
    let risk = 50 // 基礎風險
    ;
    // 材質風險評估
    const durableMaterials = [
        '實木',
        'wood',
        'metal',
        '金屬',
        'steel',
        '鋼鐵',
        '大理石',
        'marble'
    ];
    const fragileMaterials = [
        '玻璃',
        'glass',
        '塑膠',
        'plastic',
        '竹編',
        'bamboo'
    ];
    if (material) {
        const lowerMaterial = material.toLowerCase();
        if (durableMaterials.some((m)=>lowerMaterial.includes(m))) {
            risk -= 15; // 耐用材質降低風險
        }
        if (fragileMaterials.some((m)=>lowerMaterial.includes(m))) {
            risk += 15; // 易損材質增加風險
        }
    }
    // 價格風險評估（太便宜可能品質不佳）
    if (price < 1000) {
        risk += 20;
    } else if (price < 3000) {
        risk += 10;
    } else if (price > 10000) {
        risk -= 10; // 高價商品通常品質較好
    }
    // 評分調整
    if (rating >= 4.5) {
        risk -= 15;
    } else if (rating >= 4.0) {
        risk -= 5;
    } else if (rating < 3.0) {
        risk += 15;
    }
    // 限制在 0-100 範圍內
    return Math.round(Math.max(0, Math.min(100, risk)));
}
function calculateShippingRisk(input) {
    const { width, height, depth, weight, flatPack } = input;
    let risk = 50 // 基礎風險
    ;
    // 計算體積 (立方公分)
    const volume = (width || 0) * (height || 0) * (depth || 0);
    // 體積風險
    if (volume > 500000) {
        risk += 25;
    } else if (volume > 200000) {
        risk += 15;
    } else if (volume > 100000) {
        risk += 5;
    } else if (volume < 50000) {
        risk -= 10;
    }
    // 重量風險
    if (weight) {
        if (weight > 50) {
            risk += 20;
        } else if (weight > 30) {
            risk += 10;
        } else if (weight < 10) {
            risk -= 10;
        }
    }
    // Flat Pack 大幅降低運輸風險
    if (flatPack) {
        risk -= 25;
    }
    // 限制在 0-100 範圍內
    return Math.round(Math.max(0, Math.min(100, risk)));
}
function calculateSizeMatchScore(input) {
    const { width, height, depth, roomWidth, roomHeight, roomDepth } = input;
    // 如果沒有房間或家具尺寸，返回中性分數
    if (!roomWidth || !roomHeight || !width || !height) {
        return 50;
    }
    let score = 100;
    // 檢查寬度適配性（家具寬度應小於房間寬度的 60%）
    if (width && roomWidth) {
        const widthRatio = width / roomWidth;
        if (widthRatio > 0.6) {
            score -= 30; // 太大
        } else if (widthRatio > 0.5) {
            score -= 15;
        } else if (widthRatio < 0.2) {
            score -= 20; // 太小
        }
    }
    // 檢查高度適配性（家具高度應小於房間高度的 80%）
    if (height && roomHeight) {
        const heightRatio = height / roomHeight;
        if (heightRatio > 0.8) {
            score -= 25;
        } else if (heightRatio > 0.7) {
            score -= 10;
        }
    }
    // 檢查深度適配性（如果提供）
    if (depth && roomDepth) {
        const depthRatio = depth / roomDepth;
        if (depthRatio > 0.5) {
            score -= 20;
        } else if (depthRatio > 0.4) {
            score -= 10;
        }
    }
    return Math.round(Math.max(0, Math.min(100, score)));
}
function calculateOverallScore(scores) {
    const { popularityScore, durabilityRisk, shippingRisk, sizeMatchScore } = scores;
    // 權重配置
    const weights = {
        popularity: 0.3,
        durability: 0.25,
        shipping: 0.2,
        sizeMatch: 0.25
    };
    // 風險需要反轉（風險低 = 分數高）
    const durabilityScore = 100 - durabilityRisk;
    const shippingScore = 100 - shippingRisk;
    const overall = popularityScore * weights.popularity + durabilityScore * weights.durability + shippingScore * weights.shipping + sizeMatchScore * weights.sizeMatch;
    return Math.round(overall);
}
function scoreProduct(input) {
    const popularityScore = calculatePopularityScore(input);
    const durabilityRisk = calculateDurabilityRisk(input);
    const shippingRisk = calculateShippingRisk(input);
    const sizeMatchScore = calculateSizeMatchScore(input);
    const overallScore = calculateOverallScore({
        popularityScore,
        durabilityRisk,
        shippingRisk,
        sizeMatchScore
    });
    return {
        popularityScore,
        durabilityRisk,
        shippingRisk,
        sizeMatchScore,
        overallScore
    };
}
function scoreProducts(products, roomDimensions) {
    return products.map((product)=>({
            ...product,
            roomWidth: roomDimensions?.width,
            roomHeight: roomDimensions?.height,
            roomDepth: roomDimensions?.depth
        })).map((product)=>({
            ...product,
            ...scoreProduct(product)
        })).sort((a, b)=>b.overallScore - a.overallScore);
}
}),
"[project]/lib/saveCrawlerResults.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 儲存爬蟲結果到資料庫
__turbopack_context__.s([
    "logCrawlerJob",
    ()=>logCrawlerJob,
    "runCrawlerAndSave",
    ()=>runCrawlerAndSave,
    "saveCrawlerProducts",
    ()=>saveCrawlerProducts,
    "updateCrawlerJob",
    ()=>updateCrawlerJob
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scoring$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scoring.ts [app-route] (ecmascript)");
;
;
async function saveCrawlerProducts(products, source) {
    let created = 0;
    let updated = 0;
    let failed = 0;
    for (const product of products){
        try {
            // 計算 AI 評分
            const scores = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scoring$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scoreProduct"])({
                price: product.price,
                material: product.material,
                style: product.style,
                width: product.width,
                height: product.height,
                depth: product.depth,
                weight: product.weight,
                rating: product.rating,
                reviews: product.reviews,
                sold: product.sold,
                flatPack: product.flatPack
            });
            // 檢查是否已存在（根據 externalUrl）
            const existing = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].product.findFirst({
                where: {
                    externalUrl: product.externalUrl
                }
            });
            const data = {
                title: product.title,
                price: product.price,
                currency: product.currency,
                material: product.material,
                style: product.style,
                width: product.width,
                height: product.height,
                depth: product.depth,
                weight: product.weight,
                images: JSON.stringify(product.images),
                category: product.category,
                tags: product.tags ? JSON.stringify(product.tags) : null,
                rating: product.rating,
                reviews: product.reviews,
                sold: product.sold,
                shipTo: product.shipTo ? JSON.stringify(product.shipTo) : null,
                flatPack: product.flatPack,
                warranty: product.warranty,
                externalUrl: product.externalUrl,
                source: product.source,
                popularityScore: scores.popularityScore,
                durabilityRisk: scores.durabilityRisk,
                shippingRisk: scores.shippingRisk,
                sizeMatchScore: 0
            };
            if (existing) {
                // 更新現有商品
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].product.update({
                    where: {
                        id: existing.id
                    },
                    data
                });
                updated++;
            } else {
                // 新增商品
                await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].product.create({
                    data
                });
                created++;
            }
        } catch (error) {
            console.error(`儲存商品失敗: ${product.title}`, error);
            failed++;
        }
    }
    return {
        created,
        updated,
        failed
    };
}
async function logCrawlerJob(source, status, data) {
    const job = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].crawlerJob.create({
        data: {
            source,
            status,
            startedAt: status === 'running' ? new Date() : undefined,
            completedAt: status === 'completed' || status === 'failed' ? new Date() : undefined,
            productsFound: data?.productsFound,
            errorMessage: data?.errorMessage
        }
    });
    return job.id;
}
async function updateCrawlerJob(jobId, status, data) {
    await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].crawlerJob.update({
        where: {
            id: jobId
        },
        data: {
            status,
            startedAt: status === 'running' ? new Date() : undefined,
            completedAt: status === 'completed' || status === 'failed' ? new Date() : undefined,
            productsFound: data?.productsFound,
            errorMessage: data?.errorMessage
        }
    });
}
async function runCrawlerAndSave(crawlerManager, source) {
    // 建立爬蟲任務記錄
    const jobId = await logCrawlerJob(source, 'pending');
    try {
        // 更新狀態為執行中
        await updateCrawlerJob(jobId, 'running');
        // 執行爬蟲
        const result = await crawlerManager.runCrawler(source);
        if (!result.success || result.products.length === 0) {
            await updateCrawlerJob(jobId, 'failed', {
                errorMessage: result.errors?.join(', ') || '未找到商品'
            });
            return {
                success: false,
                jobId,
                error: result.errors?.join(', ') || '未找到商品'
            };
        }
        // 儲存商品到資料庫
        const stats = await saveCrawlerProducts(result.products, source);
        // 更新任務狀態為完成
        await updateCrawlerJob(jobId, 'completed', {
            productsFound: result.productsFound
        });
        return {
            success: true,
            jobId,
            result,
            stats
        };
    } catch (error) {
        console.error(`爬蟲執行失敗 [${source}]:`, error);
        await updateCrawlerJob(jobId, 'failed', {
            errorMessage: error.message
        });
        return {
            success: false,
            jobId,
            error: error.message
        };
    }
}
}),
"[project]/app/api/crawler/run/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

return __turbopack_context__.a(async (__turbopack_handle_async_dependencies__, __turbopack_async_result__) => { try {

// 手動觸發爬蟲 API
__turbopack_context__.s([
    "GET",
    ()=>GET,
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$auth$2f5b2e2e2e$nextauth$5d2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/auth/[...nextauth]/route.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__ = __turbopack_context__.i("[project]/lib/crawler/CrawlerManager.ts [app-route] (ecmascript) <locals>");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$saveCrawlerResults$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/saveCrawlerResults.ts [app-route] (ecmascript)");
var __turbopack_async_dependencies__ = __turbopack_handle_async_dependencies__([
    __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__
]);
[__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__] = __turbopack_async_dependencies__.then ? (await __turbopack_async_dependencies__)() : __turbopack_async_dependencies__;
;
;
;
;
;
async function POST(request) {
    try {
        // 檢查用戶是否為管理員（可選：添加管理員權限檢查）
        const session = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getServerSession"])(__TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$auth$2f5b2e2e2e$nextauth$5d2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["authOptions"]);
        if (!session?.user?.email) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: '請先登入'
            }, {
                status: 401
            });
        }
        const body = await request.json();
        const { source, category } = body;
        if (!source) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: '請指定爬蟲來源'
            }, {
                status: 400
            });
        }
        // 檢查爬蟲是否存在
        const availableCrawlers = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["crawlerManager"].getAvailableCrawlers();
        if (!availableCrawlers.includes(source)) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: `找不到爬蟲: ${source}`,
                availableCrawlers
            }, {
                status: 400
            });
        }
        console.log(`[API] 開始執行 ${source} 爬蟲...`);
        // 執行爬蟲並儲存結果
        const result = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$saveCrawlerResults$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["runCrawlerAndSave"])(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["crawlerManager"], source);
        if (!result.success) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: result.error || '爬蟲執行失敗',
                jobId: result.jobId
            }, {
                status: 500
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            message: '爬蟲執行成功',
            jobId: result.jobId,
            stats: result.stats,
            productsFound: result.result?.productsFound
        });
    } catch (error) {
        console.error('爬蟲 API 執行失敗:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: error instanceof Error ? error.message : '爬蟲執行失敗'
        }, {
            status: 500
        });
    }
}
async function GET() {
    try {
        const availableCrawlers = __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$CrawlerManager$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__$3c$locals$3e$__["crawlerManager"].getAvailableCrawlers();
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            crawlers: availableCrawlers
        });
    } catch (error) {
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: error instanceof Error ? error.message : '獲取爬蟲列表失敗'
        }, {
            status: 500
        });
    }
}
__turbopack_async_result__();
} catch(e) { __turbopack_async_result__(e); } }, false);}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__22e27520._.js.map