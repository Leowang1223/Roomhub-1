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
"[externals]/fs/promises [external] (fs/promises, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("fs/promises", () => require("fs/promises"));

module.exports = mod;
}),
"[externals]/path [external] (path, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("path", () => require("path"));

module.exports = mod;
}),
"[project]/lib/crawler/tagging.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "classifySpaces",
    ()=>classifySpaces,
    "classifyStyles",
    ()=>classifyStyles,
    "detectMaterials",
    ()=>detectMaterials,
    "extractDimensions",
    ()=>extractDimensions
]);
const MATERIAL_KEYWORDS = {
    Wood: [
        'wood',
        'oak',
        'walnut',
        'pine',
        'ash',
        'acacia',
        'birch',
        'mahogany',
        '胡桃',
        '實木',
        '木質',
        '竹',
        'bamboo'
    ],
    Metal: [
        'metal',
        'steel',
        'iron',
        'aluminum',
        'alloy',
        '金屬',
        '鋼',
        '鐵'
    ],
    Fabric: [
        'fabric',
        'linen',
        'cotton',
        'velvet',
        'polyester',
        '布',
        '織物',
        '絨',
        '亞麻'
    ],
    Glass: [
        'glass',
        'mirror',
        'tempered',
        '玻璃'
    ],
    Stone: [
        'marble',
        'stone',
        'granite',
        '大理石',
        '石材'
    ],
    Leather: [
        'leather',
        '皮革'
    ],
    Rattan: [
        'rattan',
        'wicker',
        '藤',
        '編織'
    ]
};
const STYLE_KEYWORDS = {
    Nordic: [
        'nordic',
        'scandinavian',
        '北歐'
    ],
    Japanese: [
        'japanese',
        'zen',
        '和風',
        '日式'
    ],
    Minimal: [
        'minimal',
        'minimalist',
        '極簡',
        'clean lined'
    ],
    Industrial: [
        'industrial',
        '工業'
    ],
    Modern: [
        'modern',
        '當代',
        'contemporary'
    ],
    Classic: [
        'classic',
        'traditional',
        'classic',
        '古典'
    ],
    Bohemian: [
        'boho',
        'bohemian',
        '藤編',
        '民族'
    ]
};
const SPACE_BY_CATEGORY = {
    Sofa: [
        'Living Room'
    ],
    Chair: [
        'Living Room',
        'Study'
    ],
    Bed: [
        'Bedroom'
    ],
    Dressers: [
        'Bedroom',
        'Living Room'
    ],
    Table: [
        'Dining Room',
        'Study'
    ],
    Lamps: [
        'Living Room',
        'Bedroom'
    ],
    Speakers: [
        'Living Room'
    ],
    Others: [
        'Living Room'
    ]
};
const SPACE_KEYWORDS = [
    {
        space: 'Living Room',
        keywords: [
            'living',
            '客廳',
            '沙發'
        ]
    },
    {
        space: 'Bedroom',
        keywords: [
            'bedroom',
            '臥室',
            'bed'
        ]
    },
    {
        space: 'Dining Room',
        keywords: [
            'dining',
            '餐桌',
            '餐廳'
        ]
    },
    {
        space: 'Study',
        keywords: [
            'study',
            '書房',
            'desk',
            '工作桌'
        ]
    },
    {
        space: 'Entryway',
        keywords: [
            'entry',
            '玄關'
        ]
    }
];
function normalizeUnit(unit) {
    if (!unit) return 'cm';
    if (unit.includes('mm') || unit.includes('毫米')) return 'mm';
    if (unit.includes('in') || unit.includes('"') || unit.includes('吋')) return 'in';
    return 'cm';
}
function convertToCm(value, unit) {
    if (unit === 'mm') {
        return value / 10;
    }
    if (unit === 'in') {
        return value * 2.54;
    }
    return value;
}
function extractDimensions(textParts) {
    const text = textParts.filter(Boolean).join(' | ').toLowerCase();
    if (!text) {
        return undefined;
    }
    const regex = /(width|depth|height|length|seat width|seat depth|seat height|寬|深|高|長)[^\d]{0,12}(\d+(?:\.\d+)?)[ ]?(cm|毫米|mm|公分|吋|in|")?/g;
    const dimensions = {
        unit: 'cm'
    };
    let found = false;
    let match;
    while(match = regex.exec(text)){
        const label = match[1]?.toLowerCase() ?? '';
        const value = parseFloat(match[2]);
        const unit = normalizeUnit(match[3]?.toLowerCase());
        const converted = convertToCm(value, unit);
        if (Number.isNaN(converted)) {
            continue;
        }
        if (label.includes('width') || label.includes('寬')) {
            dimensions.width = converted;
        } else if (label.includes('depth') || label.includes('seat depth') || label.includes('深')) {
            dimensions.depth = converted;
        } else if (label.includes('height') || label.includes('seat height') || label.includes('高')) {
            dimensions.height = converted;
        } else if (label.includes('length') || label.includes('長')) {
            if (!dimensions.depth) {
                dimensions.depth = converted;
            } else if (!dimensions.width) {
                dimensions.width = converted;
            }
        }
        found = true;
    }
    return found ? dimensions : undefined;
}
function detectMaterials(textParts) {
    const text = textParts.filter(Boolean).join(' ').toLowerCase();
    const materials = new Set();
    if (!text) {
        return [];
    }
    Object.entries(MATERIAL_KEYWORDS).forEach(([label, keywords])=>{
        if (keywords.some((keyword)=>text.includes(keyword))) {
            materials.add(label);
        }
    });
    return Array.from(materials);
}
function classifyStyles(textParts, category) {
    const target = `${textParts.filter(Boolean).join(' ')} ${category}`.toLowerCase();
    const styles = new Set();
    Object.entries(STYLE_KEYWORDS).forEach(([style, keywords])=>{
        if (keywords.some((keyword)=>target.includes(keyword))) {
            styles.add(style);
        }
    });
    if (styles.size === 0) {
        styles.add(category === 'Chair' || category === 'Table' ? 'Minimal' : 'Modern');
    }
    return Array.from(styles);
}
function classifySpaces(category, textParts) {
    const spaces = new Set(SPACE_BY_CATEGORY[category] ?? []);
    const target = textParts.filter(Boolean).join(' ').toLowerCase();
    SPACE_KEYWORDS.forEach(({ space, keywords })=>{
        if (keywords.some((keyword)=>target.includes(keyword))) {
            spaces.add(space);
        }
    });
    if (spaces.size === 0) {
        spaces.add('Living Room');
    }
    return Array.from(spaces);
}
}),
"[project]/lib/crawler/risk.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "evaluateRisk",
    ()=>evaluateRisk
]);
const FRAGILE_MATERIALS = [
    'Glass',
    'Stone'
];
const HIGH_RETURN_CATEGORIES = [
    'Sofa',
    'Chair',
    'Bed',
    'Mattress'
];
function evaluateRisk(input) {
    const flags = [];
    const notes = [];
    let logisticScore = 0;
    if (input.materials.some((material)=>FRAGILE_MATERIALS.includes(material))) {
        flags.push('fragile');
        notes.push('Fragile materials detected (glass/stone) – require careful packaging.');
    }
    if (input.furniture.rating < 4.3 || HIGH_RETURN_CATEGORIES.includes(input.furniture.category)) {
        flags.push('highReturnRate');
        if (input.furniture.rating < 4.3) {
            notes.push('Average rating below 4.3 – monitor customer satisfaction to reduce returns.');
        } else {
            notes.push('Category historically yields a higher return rate.');
        }
    }
    const dimensionRisk = (input.dimensions?.width ?? 0) > 200 || (input.dimensions?.depth ?? 0) > 80 || (input.dimensions?.height ?? 0) > 200;
    if (dimensionRisk) {
        flags.push('logistics');
        logisticScore = 0.85;
        notes.push('Oversized dimensions detected – plan for freight or two-person delivery.');
    } else if (input.materials.includes('Stone') || input.materials.includes('Wood')) {
        logisticScore = 0.35;
    }
    return {
        flags: Array.from(new Set(flags)),
        notes,
        logisticScore: logisticScore || undefined
    };
}
}),
"[project]/lib/formatPrice.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "formatPrice",
    ()=>formatPrice
]);
const formatterCache = new Map();
function formatPrice(amount, currency = 'USD') {
    const key = `${currency}-0`;
    if (!formatterCache.has(key)) {
        formatterCache.set(key, new Intl.NumberFormat('en-US', {
            style: 'currency',
            currency,
            maximumFractionDigits: 0
        }));
    }
    return formatterCache.get(key).format(amount);
}
}),
"[project]/lib/crawler/recommendations.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "attachRecommendations",
    ()=>attachRecommendations
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$formatPrice$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/formatPrice.ts [app-route] (ecmascript)");
;
function buildReason(entry, currency = 'USD') {
    const reasons = [];
    if (entry.priceDifference < 0) {
        reasons.push(`Cheaper by ${(0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$formatPrice$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["formatPrice"])(Math.abs(entry.priceDifference), currency)}.`);
    }
    if (entry.materialOverlap.length > 0) {
        reasons.push(`Similar materials: ${entry.materialOverlap.join(', ')}.`);
    }
    if (entry.styleOverlap.length > 0) {
        reasons.push(`Matches style: ${entry.styleOverlap.join(', ')}.`);
    }
    if (reasons.length === 0) {
        reasons.push('Comparable quality within the same category.');
    }
    return reasons.join(' ');
}
function buildRecommendationList(source, catalog) {
    const styles = new Set(source.insights?.styles ?? []);
    const materials = new Set(source.insights?.materials ?? []);
    const candidates = catalog.filter((candidate)=>candidate.id !== source.id && candidate.category === source.category).map((candidate)=>{
        const candidateStyles = new Set(candidate.insights?.styles ?? []);
        const candidateMaterials = new Set(candidate.insights?.materials ?? []);
        const styleOverlap = Array.from(candidateStyles).filter((style)=>styles.has(style));
        const materialOverlap = Array.from(candidateMaterials).filter((material)=>materials.has(material));
        const priceDifference = candidate.price - source.price;
        const score = styleOverlap.length * 2 + materialOverlap.length + (priceDifference < 0 ? 2 : 0) + (candidate.rating >= source.rating ? 0.5 : 0);
        return {
            candidate,
            styleOverlap,
            materialOverlap,
            priceDifference,
            score
        };
    }).filter((entry)=>entry.score > 0);
    candidates.sort((a, b)=>b.score - a.score);
    return candidates.slice(0, 3).map((entry)=>({
            id: entry.candidate.id,
            name: entry.candidate.name,
            price: entry.candidate.price,
            currency: entry.candidate.currency,
            imageUrl: entry.candidate.imageUrl,
            sourceName: entry.candidate.source?.name,
            reason: buildReason(entry, entry.candidate.currency),
            matchScore: Number(entry.score.toFixed(2)),
            styleOverlap: entry.styleOverlap,
            materialOverlap: entry.materialOverlap,
            priceDifference: entry.priceDifference
        }));
}
function attachRecommendations(catalog) {
    return catalog.map((item)=>({
            ...item,
            recommendations: buildRecommendationList(item, catalog)
        }));
}
}),
"[project]/lib/crawler/index.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "getFurnitureById",
    ()=>getFurnitureById,
    "getFurnitureCatalog",
    ()=>getFurnitureCatalog
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/fs/promises [external] (fs/promises, cjs)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/path [external] (path, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$tagging$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/tagging.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$risk$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/risk.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$recommendations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/recommendations.ts [app-route] (ecmascript)");
;
;
;
;
;
const SOURCE_CONFIGS = [
    {
        id: 'roomhub-fixture',
        label: 'RoomHub Legacy Catalog',
        type: 'legacy',
        filePath: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'public', 'furniture.json')
    },
    {
        id: 'ikea',
        label: 'IKEA Global',
        type: 'fixture',
        filePath: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'crawler', 'sources', 'ikea.json')
    },
    {
        id: 'shopee',
        label: 'Shopee TW',
        type: 'fixture',
        filePath: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'crawler', 'sources', 'shopee.json')
    },
    {
        id: 'amazon',
        label: 'Amazon Global Store',
        type: 'fixture',
        filePath: __TURBOPACK__imported__module__$5b$externals$5d2f$path__$5b$external$5d$__$28$path$2c$__cjs$29$__["default"].join(process.cwd(), 'data', 'crawler', 'sources', 'amazon.json')
    }
];
async function readJsonFile(filePath) {
    const buffer = await __TURBOPACK__imported__module__$5b$externals$5d2f$fs$2f$promises__$5b$external$5d$__$28$fs$2f$promises$2c$__cjs$29$__["default"].readFile(filePath, 'utf-8');
    return JSON.parse(buffer);
}
function convertLegacyRecord(record) {
    return {
        ...record,
        id: record.id.toString(),
        currency: 'USD',
        source: {
            id: 'roomhub-fixture',
            name: 'RoomHub Legacy Catalog',
            externalId: record.id.toString(),
            url: record.officialUrl
        }
    };
}
function normalizeFixtureRecord(record, source) {
    return {
        id: record.id,
        name: record.title,
        category: record.category,
        price: record.price,
        currency: record.currency ?? 'USD',
        rating: record.rating ?? 4.5,
        imageUrl: record.images[0],
        images: record.images,
        description: [
            record.description,
            record.dimensions
        ].filter(Boolean).join(' '),
        features: [
            ...record.features ?? [],
            record.materials
        ].filter(Boolean),
        officialUrl: record.url,
        source: {
            id: source.id,
            name: source.label,
            externalId: record.id,
            url: record.url
        }
    };
}
function enrichFurniture(record) {
    const dimensions = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$tagging$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["extractDimensions"])([
        record.description,
        record.features?.join(', ')
    ]);
    const materials = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$tagging$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["detectMaterials"])([
        record.description,
        record.features?.join(' ')
    ]);
    const styles = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$tagging$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifyStyles"])([
        record.description,
        record.name
    ], record.category);
    const spaces = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$tagging$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["classifySpaces"])(record.category, [
        record.description
    ]);
    const risk = (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$risk$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["evaluateRisk"])({
        furniture: record,
        materials,
        dimensions,
        spaces
    });
    return {
        ...record,
        insights: {
            dimensions,
            materials,
            styles,
            spaces,
            risk
        }
    };
}
async function buildCatalog() {
    const datasets = await Promise.all(SOURCE_CONFIGS.map(async (source)=>{
        try {
            if (source.type === 'legacy') {
                const raw = await readJsonFile(source.filePath);
                return raw.map((record)=>enrichFurniture(convertLegacyRecord(record)));
            }
            const raw = await readJsonFile(source.filePath);
            return raw.map((record)=>enrichFurniture(normalizeFixtureRecord(record, source)));
        } catch (error) {
            console.error(`Failed to load ${source.label}:`, error);
            return [];
        }
    }));
    const flattened = datasets.flat();
    const sorted = flattened.sort((a, b)=>b.rating - a.rating);
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$recommendations$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["attachRecommendations"])(sorted);
}
const CACHE_TTL = 1000 * 60 * 30;
let cachedCatalog = null;
async function getFurnitureCatalog(forceRefresh = false) {
    if (!cachedCatalog || forceRefresh || Date.now() - cachedCatalog.timestamp > CACHE_TTL) {
        const data = await buildCatalog();
        cachedCatalog = {
            data,
            timestamp: Date.now()
        };
    }
    return cachedCatalog;
}
async function getFurnitureById(id) {
    const catalog = await getFurnitureCatalog();
    return catalog?.data.find((item)=>item.id === id);
}
}),
"[project]/app/api/products/[id]/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GET",
    ()=>GET
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/crawler/index.ts [app-route] (ecmascript)");
;
;
async function GET(_request, { params }) {
    try {
        const product = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$crawler$2f$index$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getFurnitureById"])(params.id);
        if (!product) {
            return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
                error: 'NOT_FOUND'
            }, {
                status: 404
            });
        }
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            data: product
        });
    } catch (error) {
        console.error('Failed to load product', error);
        return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
            error: 'FAILED_TO_LOAD_PRODUCT'
        }, {
            status: 500
        });
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__ec2a9d11._.js.map