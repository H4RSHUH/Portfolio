module.exports = [
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[project]/lib/data.js [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

// Portfolio data constants — sourced from README.md
__turbopack_context__.s([
    "NAV_ITEMS",
    ()=>NAV_ITEMS,
    "PROFILE",
    ()=>PROFILE,
    "PROJECTS",
    ()=>PROJECTS,
    "SKILLS",
    ()=>SKILLS,
    "SKILL_PROJECT_MAP",
    ()=>SKILL_PROJECT_MAP
]);
const PROFILE = {
    name: 'Harsh',
    fullName: 'Harsh Garg',
    role: 'Mern-Stack & Gen AI Engineer',
    location: 'Jind, Haryana, India',
    education: {
        institution: 'Chandigarh University',
        batch: '2023 – 2027',
        cgpa: '7.82',
        degree: 'Computer Science'
    },
    email: 'harsh.garg.cs@gmail.com',
    links: {
        github: 'https://github.com/H4RSHUH',
        linkedin: 'https://www.linkedin.com/in/harsh-3055-garg/',
        leetcode: 'https://leetcode.com/u/H4RSHH/'
    },
    stats: {
        cpProblems: 700,
        leetcodeStreak: 150,
        leetcodeStreak50: 100,
        cgpa: 7.82,
        leetcodeBadges: [
            '50 Days',
            '100 Days',
            '3650 Days'
        ]
    }
};
const SKILLS = {
    Languages: {
        color: 'cyber',
        items: [
            'C',
            'C++',
            'JavaScript'
        ]
    },
    'Web Stack': {
        color: 'matrix',
        items: [
            'HTML',
            'CSS',
            'React.js',
            'Node.js',
            'Express.js',
            'Tailwind CSS'
        ]
    },
    'AI & GenAI': {
        color: 'purple',
        items: [
            'Retrieval-Augmented Generation (RAG)',
            'LangChain',
            'Generative AI',
            'Vector Embeddings',
            'Large Language Models'
        ]
    },
    Databases: {
        color: 'amber',
        items: [
            'MongoDB',
            'PostgreSQL',
            'Qdrant (Vector Database)'
        ]
    },
    'Core Backend': {
        color: 'pink',
        items: [
            'RESTful API Design',
            'Authentication & Authorization (JWT)'
        ]
    },
    Tools: {
        color: 'cyber',
        items: [
            'Git',
            'GitHub',
            'VS Code',
            'Postman'
        ]
    }
};
const PROJECTS = [
    {
        id: 'docfinder',
        name: 'DocFinder',
        subtitle: 'Full-Stack PDF Question Answering System',
        links: {
            live: 'https://doc-finder-six.vercel.app/',
            github: 'https://github.com/H4RSHUH/DocFinder'
        },
        tech: [
            'React.js',
            'Node.js',
            'Express.js',
            'LangChain',
            'Qdrant (Vector Database)',
            'Generative AI'
        ],
        nodes: [
            {
                id: 'df-input',
                label: 'PDF Upload / User Query',
                icon: 'FileUp',
                color: 'cyber',
                detail: 'Processes files via Multer into memory buffers. Utilizes LangChain PDF Loaders paired with a RecursiveCharacterTextSplitter (chunkSize: 1000, chunkOverlap: 200) to optimize semantic context preservation.'
            },
            {
                id: 'df-api',
                label: 'Express.js API Endpoint',
                icon: 'Server',
                color: 'matrix',
                detail: 'RESTful API built with Express.js handling multipart uploads via Multer memory storage. Routes orchestrate document ingestion, query processing, and session-based cleanup with structured error handling middleware.'
            },
            {
                id: 'df-langchain',
                label: 'LangChain Processing Engine',
                icon: 'Brain',
                color: 'purple',
                detail: 'Generates dense vector embeddings using Google Gen AI models, handling upserts smoothly. Implements a robust Retrieval-Augmented Generation (RAG) framework for context-aware workspace indexing.'
            },
            {
                id: 'df-qdrant',
                label: 'Qdrant Vector Database',
                icon: 'Database',
                color: 'amber',
                detail: 'Handles low-latency, multi-tenant vector similarities. Configured custom REST endpoints managing session-based collection cleanups to guarantee completely isolated and secure document conversations.'
            }
        ],
        flow: [
            [
                'df-input',
                'df-api'
            ],
            [
                'df-api',
                'df-langchain'
            ],
            [
                'df-langchain',
                'df-qdrant'
            ]
        ]
    },
    {
        id: 'brainly',
        name: 'Brainly',
        subtitle: 'Personal Knowledge Management App',
        links: {
            live: 'https://brainly-umber.vercel.app/',
            github: 'https://github.com/H4RSHUH/Brainly'
        },
        tech: [
            'React.js',
            'Node.js',
            'Express.js',
            'MongoDB',
            'Tailwind CSS',
            'Authentication & Authorization (JWT)'
        ],
        nodes: [
            {
                id: 'br-auth',
                label: 'User Authenticated via JWT',
                icon: 'Shield',
                color: 'matrix',
                detail: 'Secures all client routes using signed JSON Web Tokens stored in HTTP-only cookies, protecting against XSS attacks. Implements middleware-based auth guards for all protected endpoints.'
            },
            {
                id: 'br-dash',
                label: 'React Dashboard with Filters',
                icon: 'LayoutDashboard',
                color: 'cyber',
                detail: 'Responsive React dashboard with dynamic category-based filtering. Users can organize content by type: Notes, Links, YouTube Videos, and Tweets with real-time state management and optimistic UI updates.'
            },
            {
                id: 'br-server',
                label: 'Express Server & REST APIs',
                icon: 'Server',
                color: 'purple',
                detail: 'Architected structured Mongoose schemas linking content types (notes, links, YouTube links, tweets) dynamically to verified User IDs, optimizing querying with specific index keys.'
            },
            {
                id: 'br-db',
                label: 'MongoDB Resource Storage',
                icon: 'Database',
                color: 'amber',
                detail: 'Implemented highly performant custom indexing on MongoDB tag arrays to deliver instantaneous content filtering and discovery across complex user dashboards.'
            }
        ],
        flow: [
            [
                'br-auth',
                'br-dash'
            ],
            [
                'br-dash',
                'br-server'
            ],
            [
                'br-server',
                'br-db'
            ]
        ]
    },
    {
        id: 'maskchat',
        name: 'MaskChat',
        subtitle: 'AI-Powered Persona-Based Chat Application',
        links: {
            github: 'https://github.com/H4RSHUH/Chat-Bot'
        },
        tech: [
            'React.js',
            'Node.js',
            'Express.js',
            'Generative AI',
            'Prompt Engineering'
        ],
        nodes: [
            {
                id: 'mc-ui',
                label: 'React UI Frontend',
                icon: 'Monitor',
                color: 'cyber',
                detail: 'Clean chat interface built with React featuring persona selection cards, real-time message streaming, and smooth scroll-to-bottom behavior. Each AI persona displays distinct visual theming.'
            },
            {
                id: 'mc-api',
                label: 'Real-time Express API Flow',
                icon: 'Zap',
                color: 'matrix',
                detail: 'Maintains conversational context over deep state loops by feeding an optimized, structured array of back-and-forth chat history payloads into each consecutive API stream invocation.'
            },
            {
                id: 'mc-ai',
                label: 'Gemini API + Prompt Engineering',
                icon: 'Sparkles',
                color: 'purple',
                detail: 'Leverages system instructions and prompt engineering to ground the LLM into strict behavioral guardrails, ensuring character-consistent workflows across all conversation sessions.'
            }
        ],
        flow: [
            [
                'mc-ui',
                'mc-api'
            ],
            [
                'mc-api',
                'mc-ai'
            ]
        ]
    }
];
const NAV_ITEMS = [
    {
        label: 'About',
        href: '#hero'
    },
    {
        label: 'Projects',
        href: '#projects'
    },
    {
        label: 'Skills',
        href: '#skills'
    },
    {
        label: 'Contact',
        href: '#contact'
    }
];
const SKILL_PROJECT_MAP = {};
PROJECTS.forEach((project)=>{
    project.tech.forEach((tech)=>{
        if (!SKILL_PROJECT_MAP[tech]) {
            SKILL_PROJECT_MAP[tech] = [];
        }
        SKILL_PROJECT_MAP[tech].push(project.id);
    });
});
}),
"[project]/context/SkillHighlightContext.jsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "SkillHighlightProvider",
    ()=>SkillHighlightProvider,
    "useSkillHighlight",
    ()=>useSkillHighlight
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/lib/data.js [app-ssr] (ecmascript)");
'use client';
;
;
;
const SkillHighlightContext = /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["createContext"])({
    highlightedSkill: null,
    setHighlightedSkill: ()=>{},
    highlightedProjects: []
});
function SkillHighlightProvider({ children }) {
    const [highlightedSkill, setHighlightedSkill] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [highlightedProjects, setHighlightedProjects] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])([]);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (!highlightedSkill) {
            setHighlightedProjects([]);
            return;
        }
        setHighlightedProjects(__TURBOPACK__imported__module__$5b$project$5d2f$lib$2f$data$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["SKILL_PROJECT_MAP"][highlightedSkill] || []);
    }, [
        highlightedSkill
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SkillHighlightContext.Provider, {
        value: {
            highlightedSkill,
            setHighlightedSkill,
            highlightedProjects
        },
        children: children
    }, void 0, false, {
        fileName: "[project]/context/SkillHighlightContext.jsx",
        lineNumber: 25,
        columnNumber: 5
    }, this);
}
function useSkillHighlight() {
    return (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useContext"])(SkillHighlightContext);
}
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/dynamic-access-async-storage.external.js [external] (next/dist/server/app-render/dynamic-access-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/dynamic-access-async-storage.external.js", () => require("next/dist/server/app-render/dynamic-access-async-storage.external.js"));

module.exports = mod;
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0l74_ly._.js.map