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
"[externals]/fs [external] (fs, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs", () => require("fs"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[externals]/stream [external] (stream, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("stream", () => require("stream"));

module.exports = mod;
}),
"[project]/lib/cloudinary.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Cloudinary 圖片上傳與管理工具
__turbopack_context__.s([
    "default",
    ()=>__TURBOPACK__default__export__,
    "deleteImage",
    ()=>deleteImage,
    "getPublicIdFromUrl",
    ()=>getPublicIdFromUrl,
    "uploadDesignResult",
    ()=>uploadDesignResult,
    "uploadImage",
    ()=>uploadImage,
    "uploadRoomPhoto",
    ()=>uploadRoomPhoto
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cloudinary$2f$cloudinary$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/cloudinary/cloudinary.js [app-route] (ecmascript)");
;
// 配置 Cloudinary
__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cloudinary$2f$cloudinary$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["v2"].config({
    cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
    api_key: process.env.CLOUDINARY_API_KEY,
    api_secret: process.env.CLOUDINARY_API_SECRET
});
async function uploadImage(file, folder = 'roomhub') {
    try {
        // 檢查 Cloudinary 配置
        if (!process.env.CLOUDINARY_CLOUD_NAME || !process.env.CLOUDINARY_API_KEY || !process.env.CLOUDINARY_API_SECRET) {
            console.warn('Cloudinary 配置不完整，使用開發模式');
            throw new Error('Cloudinary 未配置');
        }
        console.log(`[Cloudinary] 開始上傳圖片到 ${folder}...`);
        const result = await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cloudinary$2f$cloudinary$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["v2"].uploader.upload(file, {
            folder,
            resource_type: 'image',
            transformation: [
                {
                    quality: 'auto',
                    fetch_format: 'auto'
                }
            ]
        });
        console.log(`[Cloudinary] 上傳成功: ${result.secure_url}`);
        return result.secure_url;
    } catch (error) {
        console.error('Cloudinary upload error:', error);
        // 提供更詳細的錯誤資訊
        if (error instanceof Error) {
            throw new Error(`圖片上傳失敗: ${error.message}`);
        }
        throw new Error('圖片上傳失敗');
    }
}
async function uploadRoomPhoto(file) {
    try {
        return await uploadImage(file, 'roomhub/room-photos');
    } catch (error) {
        console.error('房間照片上傳失敗，使用 fallback URL:', error);
        // 開發模式：返回 placeholder 圖片
        if ("TURBOPACK compile-time truthy", 1) {
            return 'https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=800&h=600&fit=crop';
        }
        //TURBOPACK unreachable
        ;
    }
}
async function uploadDesignResult(file) {
    return uploadImage(file, 'roomhub/ai-designs');
}
async function deleteImage(publicId) {
    try {
        await __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cloudinary$2f$cloudinary$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["v2"].uploader.destroy(publicId);
    } catch (error) {
        console.error('Cloudinary delete error:', error);
        throw new Error('圖片刪除失敗');
    }
}
function getPublicIdFromUrl(url) {
    const parts = url.split('/');
    const filename = parts[parts.length - 1];
    return filename.split('.')[0];
}
const __TURBOPACK__default__export__ = __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$cloudinary$2f$cloudinary$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["v2"];
}),
"[project]/lib/nanoBanana.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Nano Banana AI API 整合
__turbopack_context__.s([
    "buildDesignPrompt",
    ()=>buildDesignPrompt,
    "default",
    ()=>__TURBOPACK__default__export__,
    "detectFurniturePositions",
    ()=>detectFurniturePositions,
    "generateDesign",
    ()=>generateDesign
]);
const API_KEY = process.env.NANO_BANANA_API_KEY;
const API_URL = process.env.NANO_BANANA_API_URL || 'https://api.nanobanana.com/v1';
async function generateDesign(request) {
    if (!API_KEY) {
        throw new Error('NANO_BANANA_API_KEY 未設定');
    }
    try {
        const response = await fetch(`${API_URL}/generate`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${API_KEY}`
            },
            body: JSON.stringify({
                prompt: request.prompt,
                image: request.image,
                num_images: request.numImages || 3,
                resolution: request.resolution || {
                    width: 3840,
                    height: 2160
                }
            })
        });
        if (!response.ok) {
            const error = await response.text();
            throw new Error(`Nano Banana API 錯誤: ${error}`);
        }
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Nano Banana API 呼叫失敗:', error);
        throw error;
    }
}
function buildDesignPrompt(style, colors, spaceUsage, variant) {
    const colorStr = colors.length > 0 ? colors.join('、') : '自然色調';
    // 風格關鍵字映射
    const styleKeywords = {
        'modern': {
            en: 'modern minimalist',
            zh: '現代簡約',
            desc: 'clean lines, neutral tones, functional'
        },
        'nordic': {
            en: 'scandinavian',
            zh: '北歐風',
            desc: 'bright, natural materials, cozy'
        },
        'industrial': {
            en: 'industrial loft',
            zh: '工業風',
            desc: 'exposed brick, metal, raw textures'
        },
        'japanese': {
            en: 'japanese zen',
            zh: '日式禪意',
            desc: 'minimalist, natural wood, serene'
        },
        'chinese': {
            en: 'modern chinese',
            zh: '新中式',
            desc: 'traditional elements, elegant, sophisticated'
        },
        'american': {
            en: 'american country',
            zh: '美式鄉村',
            desc: 'warm, rustic, comfortable'
        }
    };
    // 空間關鍵字映射
    const spaceKeywords = {
        '客廳': 'living room',
        '臥室': 'bedroom',
        '書房': 'home office / study room',
        '餐廳': 'dining room',
        '廚房': 'kitchen',
        '兒童房': 'kids room',
        '工作室': 'studio / workspace'
    };
    const styleInfo = styleKeywords[style] || {
        en: 'interior design',
        zh: style,
        desc: 'beautiful, professional'
    };
    const spaceEn = spaceKeywords[spaceUsage] || spaceUsage;
    // 根據預算版本調整 Prompt 細節
    let qualityLevel = '';
    let furnitureLevel = '';
    let materialLevel = '';
    if (variant === 'budget') {
        qualityLevel = 'practical and affordable';
        furnitureLevel = 'essential furniture pieces, smart space utilization';
        materialLevel = 'cost-effective materials, laminate and engineered wood';
    } else if (variant === 'premium') {
        qualityLevel = 'luxurious and high-end';
        furnitureLevel = 'premium designer furniture, sophisticated layout';
        materialLevel = 'premium materials, solid wood, marble, high-quality fabrics';
    } else {
        qualityLevel = 'well-balanced and tasteful';
        furnitureLevel = 'comfortable and stylish furniture';
        materialLevel = 'quality materials, natural finishes';
    }
    return `
Create a photorealistic ${styleInfo.en} style interior design for a ${spaceEn}.

Design Requirements:
- Style: ${styleInfo.en} (${styleInfo.desc})
- Space Type: ${spaceEn}
- Color Scheme: ${colorStr}
- Quality Level: ${qualityLevel}
- Furniture: ${furnitureLevel}
- Materials: ${materialLevel}

The design should include:
✓ Thoughtful furniture placement and layout
✓ Appropriate lighting design (ambient, task, accent)
✓ Decorative elements and accessories
✓ Proper color coordination
✓ Realistic textures and materials
✓ Professional interior photography quality

高品質室內設計渲染圖要求：
風格：${styleInfo.zh}（${styleInfo.desc}）
空間：${spaceUsage}
配色：${colorStr}
品質：${qualityLevel}
家具：${furnitureLevel}
材質：${materialLevel}

包含完整的家具擺設、照明設計、裝飾元素，專業攝影級別的效果圖。
  `.trim();
}
function detectFurniturePositions(imageUrl) {
    // TODO: 整合物件偵測 API (例如 YOLO, Google Vision API)
    // 目前回傳模擬資料
    return [
        {
            position: {
                x: 25,
                y: 30
            },
            category: 'sofa',
            confidence: 0.95
        },
        {
            position: {
                x: 60,
                y: 40
            },
            category: 'table',
            confidence: 0.88
        },
        {
            position: {
                x: 80,
                y: 25
            },
            category: 'lamp',
            confidence: 0.92
        },
        {
            position: {
                x: 15,
                y: 70
            },
            category: 'chair',
            confidence: 0.85
        }
    ];
}
const __TURBOPACK__default__export__ = {
    generateDesign,
    buildDesignPrompt,
    detectFurniturePositions
};
}),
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
"[project]/lib/smartProductSelection.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// 智能選品引擎 - 基於 AI 評分自動選擇最佳商品組合
__turbopack_context__.s([
    "smartProductSelection",
    ()=>smartProductSelection
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scoring$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/scoring.ts [app-route] (ecmascript)");
;
;
async function smartProductSelection(criteria) {
    const { style, budgetMin, budgetMax, colorPreferences = [], materialPreferences = [], roomWidth, roomHeight, roomDepth, spaceUsage, itemsPerSet = 6 } = criteria;
    // 1. 查詢符合條件的所有商品
    const allProducts = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].product.findMany({
        where: {
            price: {
                gte: budgetMin * 0.7,
                lte: budgetMax * 1.3
            },
            // 如果指定風格，優先篩選（SQLite 不支援 mode 參數）
            ...style && {
                style: {
                    contains: style
                }
            }
        },
        take: 200
    });
    // 2. 計算每個商品的評分
    const scoredProducts = allProducts.map((product)=>{
        const scores = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$scoring$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["scoreProduct"])({
            price: product.price,
            material: product.material || undefined,
            style: product.style || undefined,
            width: product.width || undefined,
            height: product.height || undefined,
            depth: product.depth || undefined,
            weight: product.weight || undefined,
            rating: product.rating || undefined,
            reviews: product.reviews || undefined,
            sold: product.sold || undefined,
            flatPack: product.flatPack || undefined,
            roomWidth,
            roomHeight,
            roomDepth
        });
        return {
            id: product.id,
            title: product.title,
            price: product.price,
            currency: product.currency,
            imageUrl: JSON.parse(product.images)[0] || '',
            category: product.category,
            material: product.material || undefined,
            style: product.style || undefined,
            width: product.width || undefined,
            height: product.height || undefined,
            depth: product.depth || undefined,
            weight: product.weight || undefined,
            rating: product.rating || undefined,
            reviews: product.reviews || undefined,
            sold: product.sold || undefined,
            flatPack: product.flatPack || undefined,
            externalUrl: product.externalUrl || undefined,
            source: product.source || undefined,
            ...scores
        };
    });
    // 3. 按分類分組
    const categorized = {};
    scoredProducts.forEach((product)=>{
        if (!categorized[product.category]) {
            categorized[product.category] = [];
        }
        categorized[product.category].push(product);
    });
    // 4. 根據空間用途決定需要的家具類別
    const requiredCategories = getRequiredCategories(spaceUsage);
    // 5. 生成三個預算版本的商品組合
    const budgetSet = selectProductSet(categorized, requiredCategories, budgetMin * 0.85, budgetMin * 1.05, itemsPerSet, 'budget');
    const standardSet = selectProductSet(categorized, requiredCategories, budgetMin, budgetMax, itemsPerSet, 'standard');
    const premiumSet = selectProductSet(categorized, requiredCategories, budgetMax * 0.9, budgetMax * 1.15, itemsPerSet, 'premium');
    return {
        budgetSet,
        standardSet,
        premiumSet
    };
}
/**
 * 根據空間用途決定需要的家具類別
 */ function getRequiredCategories(spaceUsage) {
    const categoryMap = {
        '客廳': [
            '沙發',
            '茶几',
            '電視櫃',
            '邊桌',
            '置物櫃'
        ],
        '臥室': [
            '床架',
            '床頭櫃',
            '衣櫃',
            '梳妝台',
            '邊桌'
        ],
        '書房': [
            '書桌',
            '辦公椅',
            '書櫃',
            '檯燈',
            '置物櫃'
        ],
        '餐廳': [
            '餐桌',
            '餐椅',
            '餐櫃',
            '吧台',
            '酒櫃'
        ],
        '廚房': [
            '廚房櫃',
            '餐桌',
            '餐椅',
            '置物架',
            '吧台'
        ],
        '兒童房': [
            '床架',
            '書桌',
            '玩具櫃',
            '書櫃',
            '衣櫃'
        ],
        '工作室': [
            '工作桌',
            '辦公椅',
            '置物櫃',
            '展示架',
            '檯燈'
        ]
    };
    return categoryMap[spaceUsage] || [
        '沙發',
        '桌子',
        '椅子',
        '櫃子',
        '置物架'
    ];
}
/**
 * 選擇商品組合
 */ function selectProductSet(categorized, requiredCategories, minPrice, maxPrice, itemsPerSet, variant) {
    const selectedProducts = [];
    const usedCategories = new Set();
    // 首先從必需類別中選擇
    for (const category of requiredCategories){
        if (selectedProducts.length >= itemsPerSet) break;
        const candidates = categorized[category]?.filter((p)=>p.price >= minPrice * 0.5 && p.price <= maxPrice * 0.5) || [];
        if (candidates.length > 0) {
            // 按綜合評分排序
            candidates.sort((a, b)=>b.overallScore - a.overallScore);
            selectedProducts.push(candidates[0]);
            usedCategories.add(category);
        }
    }
    // 如果還需要更多商品，從其他類別補充
    if (selectedProducts.length < itemsPerSet) {
        const allCandidates = Object.values(categorized).flat().filter((p)=>!usedCategories.has(p.category) && p.price >= minPrice * 0.3 && p.price <= maxPrice * 0.7).sort((a, b)=>b.overallScore - a.overallScore);
        const needed = itemsPerSet - selectedProducts.length;
        selectedProducts.push(...allCandidates.slice(0, needed));
    }
    // 計算組合統計
    const totalCost = selectedProducts.reduce((sum, p)=>sum + p.price, 0);
    const avgPopularity = average(selectedProducts.map((p)=>p.popularityScore));
    const avgDurability = average(selectedProducts.map((p)=>100 - p.durabilityRisk));
    const avgShippingScore = average(selectedProducts.map((p)=>100 - p.shippingRisk));
    const avgSizeMatch = average(selectedProducts.map((p)=>p.sizeMatchScore));
    const overallScore = average(selectedProducts.map((p)=>p.overallScore));
    return {
        variant,
        products: selectedProducts,
        totalCost,
        avgPopularity,
        avgDurability,
        avgShippingScore,
        avgSizeMatch,
        overallScore
    };
}
/**
 * 計算平均值
 */ function average(numbers) {
    if (numbers.length === 0) return 0;
    return numbers.reduce((sum, n)=>sum + n, 0) / numbers.length;
}
}),
"[project]/app/api/ai-designer/generate/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// AI 設計生成 API - 整合智能選品引擎
__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2d$auth$2f$index$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next-auth/index.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$app$2f$api$2f$auth$2f5b2e2e2e$nextauth$5d2f$route$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/app/api/auth/[...nextauth]/route.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cloudinary$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/cloudinary.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/nanoBanana.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smartProductSelection$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/smartProductSelection.ts [app-route] (ecmascript)");
;
;
;
;
;
;
;
async function POST(request) {
    try {
        // 檢查用戶是否登入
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
        const { roomPhoto, style, colorPreferences, budgetRange, dimensions, spaceUsage } = body;
        if (!roomPhoto || !style || !spaceUsage) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: '缺少必要參數'
            }, {
                status: 400
            });
        }
        // 查找用戶
        const user = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].user.findUnique({
            where: {
                email: session.user.email
            }
        });
        if (!user) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                success: false,
                message: '用戶不存在'
            }, {
                status: 404
            });
        }
        // 1. 上傳房間照片至 Cloudinary
        const roomImageUrl = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$cloudinary$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["uploadRoomPhoto"])(roomPhoto);
        // 2. 建立 AI prompt（為每個預算版本創建不同的 prompt）
        const budgetPrompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildDesignPrompt"])(style, colorPreferences, spaceUsage, 'budget');
        const standardPrompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildDesignPrompt"])(style, colorPreferences, spaceUsage, 'standard');
        const premiumPrompt = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["buildDesignPrompt"])(style, colorPreferences, spaceUsage, 'premium');
        console.log('[AI Designer] 生成三種預算版本的 Prompt');
        console.log('[AI Designer] Budget Prompt:', budgetPrompt.substring(0, 100) + '...');
        console.log('[AI Designer] Standard Prompt:', standardPrompt.substring(0, 100) + '...');
        console.log('[AI Designer] Premium Prompt:', premiumPrompt.substring(0, 100) + '...');
        // 3. 即時生成三個不同預算版本的設計圖（4K 解析度）
        console.log('[AI Designer] 開始即時生成三個預算版本的設計圖...');
        let budgetImage;
        let standardImage;
        let premiumImage;
        try {
            // 並行生成三個版本的設計圖
            const [budgetResponse, standardResponse, premiumResponse] = await Promise.all([
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateDesign"])({
                    prompt: budgetPrompt,
                    image: roomPhoto,
                    numImages: 1,
                    resolution: {
                        width: 3840,
                        height: 2160
                    }
                }),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateDesign"])({
                    prompt: standardPrompt,
                    image: roomPhoto,
                    numImages: 1,
                    resolution: {
                        width: 3840,
                        height: 2160
                    }
                }),
                (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$nanoBanana$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["generateDesign"])({
                    prompt: premiumPrompt,
                    image: roomPhoto,
                    numImages: 1,
                    resolution: {
                        width: 3840,
                        height: 2160
                    }
                })
            ]);
            budgetImage = budgetResponse.images[0];
            standardImage = standardResponse.images[0];
            premiumImage = premiumResponse.images[0];
            console.log('[AI Designer] ✓ 經濟版生成完成');
            console.log('[AI Designer] ✓ 標準版生成完成');
            console.log('[AI Designer] ✓ 豪華版生成完成');
        } catch (error) {
            console.error('[AI Designer] AI 生成失敗，使用 Mock 資料作為備援:', error);
            // Fallback: 使用 Mock 資料（僅在 API 失敗時）
            // Mock 資料 - 完整的風格×空間圖片庫（每組 5-10 張）
            const interiorPhotos = {
                // 現代風
                'modern-客廳': [
                    '1616486338812-3dadae4b4ace',
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c',
                    '1600566752355-35792bedcfea',
                    '1600566753190-17f0baa2a6c3'
                ],
                'modern-臥室': [
                    '1616047006878-c6e60d0075e8',
                    '1616594039152-9b1c6c7b8c3f',
                    '1505693416388-8d03a8b6f5f1',
                    '1522771739844-6a9f6d5f14af',
                    '1540518614846-7eded433c457'
                ],
                'modern-書房': [
                    '1600566752355-35792bedcfea',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154340-be07c3c8f560',
                    '1616486338812-3dadae4b4ace',
                    '1600210492486-724fe5c67fb0'
                ],
                'modern-餐廳': [
                    '1600566753190-17f0baa2a6c3',
                    '1600210492486-724fe5c67fb0',
                    '1600585154526-990dced4db0d',
                    '1600607687939-ce8a6c25118c',
                    '1616486338812-3dadae4b4ace'
                ],
                'modern-廚房': [
                    '1600585154526-990dced4db0d',
                    '1556912167-f556f1f39faa',
                    '1600566753190-17f0baa2a6c3',
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c'
                ],
                // 北歐風
                'nordic-客廳': [
                    '1586023492125-27b2c045efd7',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154340-be07c3c8f560',
                    '1616486338812-3dadae4b4ace',
                    '1600210492486-724fe5c67fb0'
                ],
                'nordic-臥室': [
                    '1617806255134-6b6d3c5f5e2c',
                    '1522771739844-6a9f6d5f14af',
                    '1540518614846-7eded433c457',
                    '1616594039152-9b1c6c7b8c3f',
                    '1505693416388-8d03a8b6f5f1'
                ],
                'nordic-書房': [
                    '1600566752355-35792bedcfea',
                    '1586023492125-27b2c045efd7',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154340-be07c3c8f560',
                    '1616486338812-3dadae4b4ace'
                ],
                'nordic-餐廳': [
                    '1600566753190-17f0baa2a6c3',
                    '1586023492125-27b2c045efd7',
                    '1600210492486-724fe5c67fb0',
                    '1600585154526-990dced4db0d',
                    '1600607687939-ce8a6c25118c'
                ],
                'nordic-廚房': [
                    '1600585154526-990dced4db0d',
                    '1600566753190-17f0baa2a6c3',
                    '1586023492125-27b2c045efd7',
                    '1600210492486-724fe5c67fb0',
                    '1556912167-f556f1f39faa'
                ],
                // 工業風
                'industrial-客廳': [
                    '1556912167-f556f1f39faa',
                    '1567767292278-a4f21aa2d36e',
                    '1600585154526-990dced4db0d',
                    '1600607687939-ce8a6c25118c',
                    '1616486338812-3dadae4b4ace'
                ],
                'industrial-臥室': [
                    '1556912167-f556f1f39faa',
                    '1567767292278-a4f21aa2d36e',
                    '1505693416388-8d03a8b6f5f1',
                    '1522771739844-6a9f6d5f14af',
                    '1540518614846-7eded433c457'
                ],
                'industrial-書房': [
                    '1556912167-f556f1f39faa',
                    '1600566752355-35792bedcfea',
                    '1567767292278-a4f21aa2d36e',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154340-be07c3c8f560'
                ],
                'industrial-餐廳': [
                    '1556912167-f556f1f39faa',
                    '1567767292278-a4f21aa2d36e',
                    '1600585154526-990dced4db0d',
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c'
                ],
                // 日式
                'japanese-客廳': [
                    '1615874694520-223952e7c0c2',
                    '1616594039152-9b1c6c7b8c3f',
                    '1600607687939-ce8a6c25118c',
                    '1586023492125-27b2c045efd7',
                    '1616486338812-3dadae4b4ace'
                ],
                'japanese-臥室': [
                    '1615874694520-223952e7c0c2',
                    '1522771739844-6a9f6d5f14af',
                    '1540518614846-7eded433c457',
                    '1617806255134-6b6d3c5f5e2c',
                    '1505693416388-8d03a8b6f5f1'
                ],
                'japanese-書房': [
                    '1615874694520-223952e7c0c2',
                    '1600566752355-35792bedcfea',
                    '1600566753190-17f0baa2a6c3',
                    '1586023492125-27b2c045efd7',
                    '1616486338812-3dadae4b4ace'
                ],
                // 新中式
                'chinese-客廳': [
                    '1616486338812-3dadae4b4ace',
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c',
                    '1615874694520-223952e7c0c2',
                    '1586023492125-27b2c045efd7'
                ],
                'chinese-臥室': [
                    '1616594039152-9b1c6c7b8c3f',
                    '1522771739844-6a9f6d5f14af',
                    '1505693416388-8d03a8b6f5f1',
                    '1615874694520-223952e7c0c2',
                    '1540518614846-7eded433c457'
                ],
                'chinese-餐廳': [
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c',
                    '1616486338812-3dadae4b4ace',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154526-990dced4db0d'
                ],
                // 美式鄉村
                'american-客廳': [
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c',
                    '1616486338812-3dadae4b4ace',
                    '1600566753190-17f0baa2a6c3',
                    '1586023492125-27b2c045efd7'
                ],
                'american-臥室': [
                    '1505693416388-8d03a8b6f5f1',
                    '1522771739844-6a9f6d5f14af',
                    '1540518614846-7eded433c457',
                    '1617806255134-6b6d3c5f5e2c',
                    '1616594039152-9b1c6c7b8c3f'
                ],
                'american-餐廳': [
                    '1600210492486-724fe5c67fb0',
                    '1600607687939-ce8a6c25118c',
                    '1600566753190-17f0baa2a6c3',
                    '1600585154526-990dced4db0d',
                    '1616486338812-3dadae4b4ace'
                ]
            };
            // 智能 Fallback 邏輯：優先匹配風格，其次匹配空間
            const key = `${style}-${spaceUsage}`;
            let photoSet = interiorPhotos[key];
            if (!photoSet) {
                // 嘗試只匹配風格
                const styleMatches = Object.keys(interiorPhotos).filter((k)=>k.startsWith(`${style}-`));
                if (styleMatches.length > 0) {
                    photoSet = interiorPhotos[styleMatches[0]];
                    console.log(`[Mock] 使用風格匹配: ${styleMatches[0]}`);
                }
            }
            if (!photoSet) {
                // 嘗試只匹配空間
                const spaceMatches = Object.keys(interiorPhotos).filter((k)=>k.endsWith(`-${spaceUsage}`));
                if (spaceMatches.length > 0) {
                    photoSet = interiorPhotos[spaceMatches[0]];
                    console.log(`[Mock] 使用空間匹配: ${spaceMatches[0]}`);
                }
            }
            if (!photoSet) {
                // 最終 fallback
                photoSet = interiorPhotos['modern-客廳'];
                console.log('[Mock] 使用預設: modern-客廳');
            }
            // 使用時間戳記增加隨機性，確保每次生成都不同
            const randomSeed = Date.now();
            const photoIndex = randomSeed % photoSet.length;
            // 為三個預算版本選擇不同的圖片
            const budgetPhotoId = photoSet[photoIndex % photoSet.length];
            const standardPhotoId = photoSet[(photoIndex + 1) % photoSet.length];
            const premiumPhotoId = photoSet[(photoIndex + 2) % photoSet.length];
            console.log(`[Mock] 選擇圖片: budget=${budgetPhotoId.slice(0, 10)}... standard=${standardPhotoId.slice(0, 10)}... premium=${premiumPhotoId.slice(0, 10)}...`);
            budgetImage = `https://images.unsplash.com/photo-${budgetPhotoId}?w=3840&h=2160&fit=crop&q=95&auto=format&dpr=2`;
            standardImage = `https://images.unsplash.com/photo-${standardPhotoId}?w=3840&h=2160&fit=crop&q=95&auto=format&dpr=2`;
            premiumImage = `https://images.unsplash.com/photo-${premiumPhotoId}?w=3840&h=2160&fit=crop&q=95&auto=format&dpr=2`;
        }
        // 組合 AI 生成結果
        const aiResponse = {
            images: [
                budgetImage,
                standardImage,
                premiumImage
            ],
            metadata: {
                processingTime: 0,
                model: 'nano-banana-v1',
                style,
                space: spaceUsage,
                prompts: {
                    budget: budgetPrompt,
                    standard: standardPrompt,
                    premium: premiumPrompt
                }
            }
        };
        // 4. 使用智能選品引擎選擇最佳商品組合
        console.log('[AI Designer] 開始智能選品...');
        const productSets = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$smartProductSelection$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["smartProductSelection"])({
            style,
            budgetMin: budgetRange.min,
            budgetMax: budgetRange.max,
            colorPreferences,
            roomWidth: dimensions.width,
            roomHeight: dimensions.height,
            roomDepth: dimensions.depth,
            spaceUsage,
            itemsPerSet: 6
        });
        // 5. 為每個預算版本生成設計圖和家具位置
        const designResults = [];
        const variants = [
            {
                key: 'budget',
                set: productSets.budgetSet,
                image: aiResponse.images[0]
            },
            {
                key: 'standard',
                set: productSets.standardSet,
                image: aiResponse.images[1]
            },
            {
                key: 'premium',
                set: productSets.premiumSet,
                image: aiResponse.images[2]
            }
        ];
        for (const { key, set, image } of variants){
            // 為每個產品生成隨機位置（實際環境中由 AI 偵測）
            const furnitureItems = set.products.map((product, idx)=>{
                const position = {
                    x: 20 + idx % 3 * 30 + Math.random() * 10,
                    y: 20 + Math.floor(idx / 3) * 30 + Math.random() * 10
                };
                // 轉換 ProductWithScores 為 BudgetAlternative 格式
                const convertToAlternative = (p)=>({
                        id: p.id,
                        name: p.title,
                        price: p.price,
                        currency: p.currency,
                        imageUrl: p.imageUrl,
                        sourceName: p.source,
                        description: `${p.category}${p.material ? ` - ${p.material}` : ''}`,
                        matchScore: p.overallScore
                    });
                return {
                    id: `furniture-${key}-${idx}`,
                    position,
                    furniture: {
                        id: product.id,
                        name: product.title,
                        price: product.price,
                        currency: product.currency,
                        imageUrl: product.imageUrl,
                        category: product.category,
                        description: '',
                        rating: product.rating || 0,
                        officialUrl: product.externalUrl || ''
                    },
                    budgetAlternatives: {
                        budget: convertToAlternative(productSets.budgetSet.products[idx] || product),
                        standard: convertToAlternative(productSets.standardSet.products[idx] || product),
                        premium: convertToAlternative(productSets.premiumSet.products[idx] || product)
                    }
                };
            });
            designResults.push({
                imageUrl: image,
                variant: key,
                resolution: {
                    width: 3840,
                    height: 2160
                },
                furnitureItems,
                totalCost: {
                    budget: productSets.budgetSet.totalCost,
                    standard: productSets.standardSet.totalCost,
                    premium: productSets.premiumSet.totalCost
                }
            });
        }
        console.log('[AI Designer] 智能選品完成，共選出三組方案');
        // 6. 儲存到資料庫
        const aiDesign = await __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].aIDesign.create({
            data: {
                userId: user.id,
                roomImageUrl,
                style,
                colors: JSON.stringify(colorPreferences),
                budgetMin: budgetRange.min,
                budgetMax: budgetRange.max,
                width: dimensions.width,
                height: dimensions.height,
                depth: dimensions.depth,
                spaceUsage,
                results: {
                    create: designResults.map((result)=>({
                            imageUrl: result.imageUrl,
                            variant: result.variant,
                            resolution: JSON.stringify(result.resolution),
                            totalCost: result.totalCost.standard,
                            hotspots: {
                                create: result.furnitureItems.map((item)=>({
                                        furnitureId: item.furniture.id,
                                        positionX: item.position.x,
                                        positionY: item.position.y,
                                        budgetAltId: item.budgetAlternatives.budget?.id,
                                        standardAltId: item.budgetAlternatives.standard.id,
                                        premiumAltId: item.budgetAlternatives.premium?.id
                                    }))
                            }
                        }))
                }
            },
            include: {
                results: {
                    include: {
                        hotspots: true
                    }
                }
            }
        });
        // 7. 格式化回傳資料
        const response = {
            id: aiDesign.id,
            designImages: designResults.map((result)=>({
                    url: result.imageUrl,
                    resolution: result.resolution,
                    variant: result.variant
                })),
            furnitureItems: designResults[1].furnitureItems,
            totalCost: designResults[1].totalCost
        };
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: true,
            data: response
        });
    } catch (error) {
        console.error('AI design generation error:', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            success: false,
            message: error instanceof Error ? error.message : 'AI 設計生成失敗'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__704ace1a._.js.map