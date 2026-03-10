module.exports = [
"[externals]/next/dist/server/app-render/action-async-storage.external.js [external] (next/dist/server/app-render/action-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/action-async-storage.external.js", () => require("next/dist/server/app-render/action-async-storage.external.js"));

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
"[project]/studytheskill-next/src/courses/dbms/sidebarMeta.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DBMS_SIDEBAR_MODULES",
    ()=>DBMS_SIDEBAR_MODULES
]);
const DBMS_SIDEBAR_MODULES = [
    {
        id: 'm0',
        title: 'Roadmap: Learning Path',
        priority: 1,
        topics: [
            {
                id: 't0-roadmap',
                title: 'DBMS Learning Roadmap',
                slug: 'dbms-learning-roadmap'
            }
        ]
    },
    {
        id: 'm1',
        title: 'Module 1: DBMS Basics',
        priority: 1,
        topics: [
            {
                id: 't1-0',
                title: 'What is DBMS?',
                slug: 'what-is-dbms'
            },
            {
                id: 't1-1',
                title: 'Data Abstraction & Independence',
                slug: 'data-abstraction-independence'
            },
            {
                id: 't1-2',
                title: 'Schema vs Instance',
                slug: 'schema-vs-instance'
            },
            {
                id: 't1-3',
                title: 'Types of Databases',
                slug: 'types-of-databases'
            },
            {
                id: 't1-4',
                title: 'DBMS Architecture',
                slug: 'dbms-architecture'
            },
            {
                id: 't1-5',
                title: 'Database Users',
                slug: 'database-users'
            }
        ]
    },
    {
        id: 'm2',
        title: 'Module 2: Keys',
        priority: 1,
        topics: [
            {
                id: 't2-1',
                title: 'Primary & Foreign Keys',
                slug: 'primary-foreign-keys'
            },
            {
                id: 't2-2',
                title: 'Super Key vs Candidate Key',
                slug: 'super-key-candidate-key'
            }
        ]
    },
    {
        id: 'm3',
        title: 'Module 3: ER Model (Detailed)',
        priority: 1,
        topics: [
            {
                id: 't3-1',
                title: 'ER Symbols & Attributes',
                slug: 'er-symbols-attributes'
            },
            {
                id: 't3-2',
                title: 'Advanced Attributes',
                slug: 'advanced-attributes'
            },
            {
                id: 't3-3',
                title: 'Relationships & Weak Entities',
                slug: 'relationships-weak-entities'
            }
        ]
    },
    {
        id: 'm4',
        title: 'Module 4: Normalization (Simplified)',
        priority: 1,
        topics: [
            {
                id: 't4-1',
                title: '1NF (Atomicity)',
                slug: '1nf-atomicity'
            },
            {
                id: 't4-2',
                title: '2NF (No Half-Key Dependency)',
                slug: '2nf-partial-dependency'
            },
            {
                id: 't4-3',
                title: '3NF (No Chain Reactions)',
                slug: '3nf-transitive-dependency'
            },
            {
                id: 't4-4',
                title: 'BCNF (Strong 3NF)',
                slug: 'bcnf-strong-3nf'
            },
            {
                id: 't4-5',
                title: '4NF (No Multi-Valued Facts)',
                slug: '4nf-multi-valued-dependency'
            },
            {
                id: 't4-6',
                title: '5NF (Project-Join)',
                slug: '5nf-project-join'
            }
        ]
    },
    {
        id: 'm5',
        title: 'Module 5: Transactions',
        priority: 2,
        topics: [
            {
                id: 't5-1',
                title: 'ACID Properties',
                slug: 'acid-properties'
            },
            {
                id: 't5-2',
                title: 'Transaction States',
                slug: 'transaction-states'
            }
        ]
    },
    {
        id: 'm6',
        title: 'Module 6: SQL Basics',
        priority: 2,
        topics: [
            {
                id: 't6-1',
                title: 'Select, Where, Order By',
                slug: 'sql-select-where'
            },
            {
                id: 't6-2',
                title: 'Group By vs Having',
                slug: 'group-by-having'
            }
        ]
    },
    {
        id: 'm7',
        title: 'Module 7: Joins',
        priority: 2,
        topics: [
            {
                id: 't7-1',
                title: 'Inner, Left, Right, Full Joins',
                slug: 'joins-types'
            }
        ]
    },
    {
        id: 'm8',
        title: 'Module 8: Indexing',
        priority: 3,
        topics: [
            {
                id: 't8-1',
                title: 'Clustered vs Non-Clustered',
                slug: 'indexing-clustered-non-clustered'
            }
        ]
    },
    {
        id: 'm9',
        title: 'Module 9: DB Languages',
        priority: 3,
        topics: [
            {
                id: 't9-1',
                title: 'DDL, DML, DCL, TCL',
                slug: 'db-languages-ddl-dml'
            }
        ]
    },
    {
        id: 'm10',
        title: 'Module 10: Triggers',
        priority: 3,
        topics: [
            {
                id: 't10-1',
                title: 'Triggers & Cursors',
                slug: 'triggers-cursors'
            }
        ]
    }
];
}),
"[project]/studytheskill-next/src/courses/dbms/config.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dbmsCourse",
    ()=>dbmsCourse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/sidebarMeta.ts [app-ssr] (ecmascript)");
;
;
const dbmsCourse = {
    id: 'dbms',
    name: 'DBMS',
    basePath: '/dbms',
    color: '#04AA6D',
    sidebarTitle: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            "DBMS",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/studytheskill-next/src/courses/dbms/config.tsx",
                lineNumber: 9,
                columnNumber: 26
            }, ("TURBOPACK compile-time value", void 0)),
            "MASTER"
        ]
    }, void 0, true),
    modules: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DBMS_SIDEBAR_MODULES"],
    revisionPath: '/dbms/revision'
};
}),
"[project]/studytheskill-next/src/courses/dsa/sidebarMeta.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "DSA_SIDEBAR_MODULES",
    ()=>DSA_SIDEBAR_MODULES
]);
const slugify = (text)=>text.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
const t = (id, moduleName, shortTitle)=>({
        id,
        title: shortTitle,
        slug: slugify(moduleName + '-' + shortTitle)
    });
const DSA_SIDEBAR_MODULES = [
    {
        id: 'm1',
        title: 'Roadmap: Learning Path',
        priority: 1,
        topics: [
            t('roadmap-1', 'Roadmap: Learning Path', 'Learning Roadmap')
        ]
    },
    {
        id: 'm2',
        title: 'Module 1: Time & Space Complexity',
        priority: 1,
        topics: [
            t('1', 'Module 1: Time & Space Complexity', '1. Time Complexity'),
            t('2', 'Module 1: Time & Space Complexity', '2. Space Complexity'),
            t('3', 'Module 1: Time & Space Complexity', '3. Best/Avg/Worst'),
            t('4', 'Module 1: Time & Space Complexity', '4. Recap')
        ]
    },
    {
        id: 'm3',
        title: 'Module 2: Arrays',
        priority: 1,
        topics: [
            t('201', 'Module 2: Arrays', '1. What is an Array?'),
            t('202', 'Module 2: Arrays', '2. Operations'),
            t('203', 'Module 2: Arrays', '3. 1D & 2D'),
            t('204', 'Module 2: Arrays', '4. Static vs Dynamic'),
            t('205', 'Module 2: Arrays', '5. Summary')
        ]
    },
    {
        id: 'm4',
        title: 'Module 3: Strings',
        priority: 1,
        topics: [
            t('301', 'Module 3: Strings', '1. What is a String?'),
            t('302', 'Module 3: Strings', '2. String vs Char Array'),
            t('303', 'Module 3: Strings', '3. String Operations'),
            t('304', 'Module 3: Strings', '4. Time & Space Complexity'),
            t('305', 'Module 3: Strings', '5. Mutable vs Immutable'),
            t('306', 'Module 3: Strings', '6. Classic Problems'),
            t('307', 'Module 3: Strings', '7. Summary & Pitfalls')
        ]
    },
    {
        id: 'm5',
        title: 'Module 4: Linked Lists',
        priority: 1,
        topics: [
            t('401', 'Module 4: Linked Lists', '1. Introduction & Node Structure'),
            t('402', 'Module 4: Linked Lists', '2. Memory View'),
            t('403', 'Module 4: Linked Lists', '3. Types'),
            t('404', 'Module 4: Linked Lists', '4. Operations'),
            t('405', 'Module 4: Linked Lists', '5. Complexity Analysis'),
            t('406', 'Module 4: Linked Lists', '6. LL vs Array & Trade-offs'),
            t('407', 'Module 4: Linked Lists', '7. Summary & Pitfalls')
        ]
    },
    {
        id: 'm6',
        title: 'Module 5: Stacks',
        priority: 1,
        topics: [
            t('501', 'Module 5: Stacks', '1. Intro & Terms'),
            t('502', 'Module 5: Stacks', '2. Operations'),
            t('503', 'Module 5: Stacks', '3. Under the Hood'),
            t('504', 'Module 5: Stacks', '4. Applications'),
            t('505', 'Module 5: Stacks', '5. Summary')
        ]
    },
    {
        id: 'm7',
        title: 'Module 6: Queues',
        priority: 1,
        topics: [
            t('601', 'Module 6: Queues', '1. Intro & Terms'),
            t('602', 'Module 6: Queues', '2. Operations'),
            t('603', 'Module 6: Queues', '3. Implementation'),
            t('604', 'Module 6: Queues', '4. Types & Circular'),
            t('605', 'Module 6: Queues', '5. Applications'),
            t('606', 'Module 6: Queues', '6. Summary')
        ]
    },
    {
        id: 'm8',
        title: 'Module 7: Trees',
        priority: 1,
        topics: [
            t('701', 'Module 7: Trees', '1. Intro & Definition'),
            t('702', 'Module 7: Trees', '2. Terms'),
            t('703', 'Module 7: Trees', '3. Binary Tree'),
            t('704', 'Module 7: Trees', '4. Types'),
            t('705', 'Module 7: Trees', '5. Traversals'),
            t('706', 'Module 7: Trees', '6. BST'),
            t('707', 'Module 7: Trees', '7. BST Search'),
            t('708', 'Module 7: Trees', '8. Time Complexity'),
            t('709', 'Module 7: Trees', '9. Space Complexity'),
            t('710', 'Module 7: Trees', '10. Comparison'),
            t('711', 'Module 7: Trees', '11. Pitfalls'),
            t('712', 'Module 7: Trees', '12. Summary')
        ]
    },
    {
        id: 'm9',
        title: 'Module 8: Hashing',
        priority: 1,
        topics: [
            t('801', 'Module 8: Hashing', '1. Introduction'),
            t('802', 'Module 8: Hashing', '2. Hash Function & Collisions'),
            t('803', 'Module 8: Hashing', '3. Handling Collisions'),
            t('804', 'Module 8: Hashing', '4. Load Factor & Rehashing'),
            t('805', 'Module 8: Hashing', '5. Complexity'),
            t('806', 'Module 8: Hashing', '6. Comparison'),
            t('807', 'Module 8: Hashing', '7. Applications & Summary')
        ]
    },
    {
        id: 'm10',
        title: 'Module 9: Searching',
        priority: 1,
        topics: [
            t('901', 'Module 9: Searching', '1. Introduction'),
            t('902', 'Module 9: Searching', '2. Linear Search'),
            t('903', 'Module 9: Searching', '3. Binary Search'),
            t('904', 'Module 9: Searching', '4. Space Complexity'),
            t('905', 'Module 9: Searching', '5. Comparison & Structures'),
            t('906', 'Module 9: Searching', '6. Pitfalls & Summary')
        ]
    }
];
}),
"[project]/studytheskill-next/src/courses/dsa/config.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "dsaCourse",
    ()=>dsaCourse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dsa/sidebarMeta.ts [app-ssr] (ecmascript)");
;
;
const dsaCourse = {
    id: 'dsa',
    name: 'DSA',
    basePath: '/dsa',
    color: '#FF5722',
    sidebarTitle: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
        children: [
            "DSA",
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("br", {}, void 0, false, {
                fileName: "[project]/studytheskill-next/src/courses/dsa/config.tsx",
                lineNumber: 9,
                columnNumber: 25
            }, ("TURBOPACK compile-time value", void 0)),
            "SKETCHY GUIDE"
        ]
    }, void 0, true),
    modules: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["DSA_SIDEBAR_MODULES"]
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module1_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module1Telugu",
    ()=>module1Telugu
]);
const module1Telugu = {
    'py-m1-l1': {
        explanation: 'Programming ante computer ki clear ga, step-by-step instructions ivvadam, so adi oka problem solve cheyagaladu. Idi mostly logical ga alochinchi, pedda tasks ni chinna actions ga break cheyadam gurinchi.',
        keyPoints: [
            'Code ante oka set of instructions.',
            'Computers instructions ni exactly rasinattu follow chestaayi.',
            'Programming ante problem-solving, syntax batti pettukune vishayam kaadu.'
        ]
    },
    'py-m1-l2': {
        explanation: 'Python oka beginner-friendly programming language, daani syntax clean ga, easy ga chadavagalaru. Idi automation, web apps, data science, AI, mariyu scripting lo chala ekkuva vadataru.',
        keyPoints: [
            'Python code easy ga chadavagalaru.',
            'Idi Windows, macOS, mariyu Linux lo pani chestundi.',
            'Oka language tho chala career paths lo use cheyochu.'
        ]
    },
    'py-m1-l3': {
        explanation: 'Python ni official website nundi install chesi, terminal nundi verify cheyandi. Ee one-time setup mee machine ni upcoming lessons anni ki ready chestundi.',
        keyPoints: [
            'python.org nundi matrame download cheyandi.',
            'Windows lo installation cheseppudu "Add Python to PATH" enable cheyandi.',
            'Verify cheyyadaaniki: python --version (leda python3 --version) use cheyandi.'
        ]
    },
    'py-m1-l4': {
        explanation: 'Interactive mode (REPL) lo meeru Python oka line type chesi instant results chudochu. Idi quick experiments ki mariyu basics nerchukovaadaaniki chala baguntundi, files create cheyalsina avasaram ledu.',
        keyPoints: [
            'Terminal lo python leda python3 type chesi REPL start cheyandi.',
            'Prathi Enter press chesthe oka statement immediately run avtundi.',
            'REPL nundi bayataki ravaadaaniki exit() leda Ctrl+D/Ctrl+Z use cheyandi.'
        ]
    },
    'py-m1-l5': {
        explanation: 'Oka .py file Python code ni store chestundi, so meeru danni malli run cheyochu mariyu others tho share cheyochu. Real projects quick REPL testing kante ilaa organize avtaayi.',
        keyPoints: [
            'Code ni .py extension tho file lo save cheyandi.',
            'Terminal nundi run cheyadaaniki: python filename.py use cheyandi.',
            'File execution repeatable ga untundi mariyu maintain cheyadam easy.'
        ]
    },
    'py-m1-l6': {
        explanation: 'Mee first Python program usually print() vadtundi screen meeda text chupinchadaaniki. Ee chinna success confidence build chestundi mariyu meeru already working code run cheyagalaru ani chupistundi.',
        keyPoints: [
            'print() screen meeda output display chestundi.',
            'Text values ni quotes lopala raayali.',
            'Chinna first programs beginner fear ni quick ga thaggistaayi.'
        ]
    },
    'py-m1-l7': {
        explanation: 'Python indentation (line start lo spaces) use chesi code blocks define chestundi. If statements, loops, mariyu functions ki correct indentation compulsory.',
        keyPoints: [
            'Indentation Python syntax lo bhagam.',
            'Consistent spaces use cheyandi (usually 4 spaces).',
            'Tappu indentation syntax errors ki lead avtundi.'
        ]
    },
    'py-m1-l8': {
        explanation: 'Comments ante code lo humans kosam notes, Python run cheseppudu ignore chestundi. Ivi intent, steps, mariyu reminders explain cheyadaaniki help chestaayi.',
        keyPoints: [
            'Single-line comments # tho start avtaayi.',
            'Inline comments code tarvata place cheyochu.',
            'Manchi comments readability mariyu teamwork ni improve chestaayi.'
        ]
    },
    'py-m1-l9': {
        explanation: 'Practice theory ni comfort ga maarchutundi. Ee chinna tasks complete chesi printing, variables, comments, mariyu indentation tho confidence build cheyandi.',
        keyPoints: [
            'Chinna tasks nundi start chesi prathi okati finish cheyandi.',
            'Tharuchuga run chesi errors ni calmly fix cheyandi.',
            'Confidence repetition tho perugutu untundi.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module1.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE1",
    ()=>PYTHON_MODULE1,
    "PYTHON_MODULE1_GOAL",
    ()=>PYTHON_MODULE1_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module1_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 1: Python Setup & Basics';
const PYTHON_MODULE1_GOAL = 'Remove fear and make beginners comfortable with Python.';
const module1Lessons = [
    {
        id: 'py-m1-l1',
        title: 'What is Programming?',
        slug: 'what-is-programming',
        explanation: 'Programming means giving clear, step-by-step instructions to a computer so it can solve a problem. It is mostly about thinking logically and breaking big tasks into small actions.',
        keyPoints: [
            'Code is a set of instructions.',
            'Computers follow instructions exactly as written.',
            'Programming is problem-solving, not memorizing syntax.'
        ],
        hasEditor: false,
        animationType: 'instruction-flow'
    },
    {
        id: 'py-m1-l2',
        title: 'What is Python?',
        slug: 'what-is-python',
        explanation: 'Python is a beginner-friendly programming language known for clean, readable syntax. It is widely used in automation, web apps, data science, AI, and scripting.',
        keyPoints: [
            'Python code is easy to read.',
            'It works on Windows, macOS, and Linux.',
            'One language can be used in many career paths.'
        ],
        hasEditor: false,
        animationType: 'what-is-python'
    },
    {
        id: 'py-m1-l3',
        title: 'Installing Python',
        slug: 'installing-python',
        explanation: 'Install Python from the official website and verify installation from the terminal. This one-time setup prepares your machine for all upcoming lessons.',
        keyPoints: [
            'Download from python.org only.',
            'Enable "Add Python to PATH" during installation on Windows.',
            'Verify with: python --version (or python3 --version).'
        ],
        hasEditor: false,
        animationType: 'installation-process'
    },
    {
        id: 'py-m1-l4',
        title: 'Running Python (Interactive Mode)',
        slug: 'running-python-interactive-mode',
        explanation: 'Interactive mode (REPL) lets you type Python one line at a time and see instant results. It is perfect for quick experiments and learning basics without creating files.',
        keyPoints: [
            'Start REPL using python or python3 in terminal.',
            'Each Enter runs one statement immediately.',
            'Use exit() or Ctrl+D/Ctrl+Z to quit REPL.'
        ],
        hasEditor: true,
        starterCode: '2 + 3\nprint("Welcome to Python!")',
        expectedOutput: '5\nWelcome to Python!',
        animationType: 'terminal-live'
    },
    {
        id: 'py-m1-l5',
        title: 'Running a .py File',
        slug: 'running-a-py-file',
        explanation: 'A .py file stores Python code so you can run it again and share it with others. This is how real projects are organized beyond quick REPL testing.',
        keyPoints: [
            'Save code in a file ending with .py.',
            'Run from terminal using: python filename.py.',
            'File execution is repeatable and easier to maintain.'
        ],
        hasEditor: true,
        starterCode: 'name = "Learner"\nprint("Hello,", name)',
        expectedOutput: 'Hello, Learner',
        animationType: 'file-to-terminal'
    },
    {
        id: 'py-m1-l6',
        title: 'First Program - print("Hello")',
        slug: 'first-program-print-hello',
        explanation: 'Your first Python program usually prints text to the screen using print(). This small win builds confidence and shows that you can already run working code.',
        keyPoints: [
            'print() displays output on screen.',
            'Text values are written inside quotes.',
            'Small first programs reduce beginner fear quickly.'
        ],
        hasEditor: true,
        starterCode: 'print("Hello")',
        expectedOutput: 'Hello',
        animationType: 'code-breakdown'
    },
    {
        id: 'py-m1-l7',
        title: 'Understanding Syntax (Indentation Basics)',
        slug: 'understanding-syntax-indentation-basics',
        explanation: 'Python uses indentation (spaces at line start) to define code blocks. Correct indentation is required for if statements, loops, and functions.',
        keyPoints: [
            'Indentation is part of Python syntax.',
            'Use consistent spaces (commonly 4 spaces).',
            'Wrong indentation causes syntax errors.'
        ],
        hasEditor: true,
        starterCode: 'ready = True\n\nif ready:\n    print("Python reads this block.")\nprint("Program finished.")',
        expectedOutput: 'Python reads this block.\nProgram finished.',
        animationType: 'indentation-visualizer'
    },
    {
        id: 'py-m1-l8',
        title: 'Comments',
        slug: 'comments',
        explanation: 'Comments are notes in code for humans and are ignored by Python when running. They help explain intent, steps, and reminders.',
        keyPoints: [
            'Single-line comments start with #.',
            'Inline comments can be placed after code.',
            'Good comments improve readability and teamwork.'
        ],
        hasEditor: true,
        starterCode: '# This is a single-line comment.\nmessage = "Practice daily"  # Inline comment\nprint(message)',
        expectedOutput: 'Practice daily',
        animationType: 'comment-ignore'
    },
    {
        id: 'py-m1-l9',
        title: 'Practice Exercises',
        slug: 'practice-exercises',
        explanation: 'Practice turns theory into comfort. Complete these tiny tasks to build confidence with printing, variables, comments, and indentation.',
        keyPoints: [
            'Start from small tasks and finish each one.',
            'Run often and fix errors calmly.',
            'Confidence grows through repetition.'
        ],
        hasEditor: true,
        starterCode: '# Practice one task at a time.\n# Task 1: print your name\n# Task 2: add two numbers and print result\n# Task 3: write an if block with proper indentation',
        expectedOutput: 'Expected output depends on your task answers.',
        practice: {
            title: 'Module 1 Practice Set',
            instructions: 'Solve these in order. Keep code simple and readable.',
            exercises: [
                {
                    id: 'py-m1-p1',
                    prompt: 'Print your name using print().',
                    starterCode: 'print("Your Name Here")',
                    expectedOutput: 'Your Name Here',
                    hint: 'Replace the text inside quotes with your name.'
                },
                {
                    id: 'py-m1-p2',
                    prompt: 'Create a variable called language with value "Python" and print it.',
                    starterCode: 'language = "Python"\nprint(language)',
                    expectedOutput: 'Python',
                    hint: 'Variables store values without quotes around variable names.'
                },
                {
                    id: 'py-m1-p3',
                    prompt: 'Add 7 and 5, store in total, then print total.',
                    starterCode: 'total = 7 + 5\nprint(total)',
                    expectedOutput: '12',
                    hint: 'Use + for addition.'
                },
                {
                    id: 'py-m1-p4',
                    prompt: 'If score is at least 50, print "Pass"; otherwise print "Try Again".',
                    starterCode: 'score = 60\nif score >= 50:\n    print("Pass")\nelse:\n    print("Try Again")',
                    expectedOutput: 'Pass',
                    hint: 'Keep indentation consistent inside if and else blocks.'
                }
            ]
        },
        animationType: 'practice-mode'
    }
];
const PYTHON_MODULE1 = {
    id: 'py-m1',
    title: MODULE_TITLE,
    priority: 1,
    topics: module1Lessons
};
// Merge Telugu content
PYTHON_MODULE1.topics = PYTHON_MODULE1.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module1Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module2_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module2Telugu",
    ()=>module2Telugu
]);
const module2Telugu = {
    'py-m2-l1': {
        explanation: 'Computer lo memory (RAM) untundi, adi chinna chinna numbered cells tho tayaru ayyindi. Prathi cell lo oka piece of data store cheyochu. Variables ee cells ki friendly names istaayi, so mee program oka value okasari store chesi, raw addresses gurtu pettukokunda chala saarlu use cheyagaladu.',
        keyPoints: [
            'RAM ante numbered storage cells grid.',
            'Variables ante memory cells ki point chese labels.',
            'Value store cheyadam ante specific cell lo data rayadam.'
        ]
    },
    'py-m2-bits-bytes': {
        explanation: 'Computer memory anni data ni binary (1s and 0s) lo numbers ga store chestundi. Data yokka smallest piece ni "bit" (0 leda 1) antaru. Eight bits kalisi oka "byte" avtundi, adi 0 nundi 255 varaku oka number represent cheyagaladu. Kindha bits tho interact chesi binary ela decimal numbers ni memory lo form chestundo chudandi.',
        keyPoints: [
            'Bit ante data yokka smallest unit (0 leda 1).',
            'Byte ante 8 bits kalisi oka group.',
            'Prathi bit position oka power of 2 ni represent chestundi (1, 2, 4, 8, ... 128).'
        ]
    },
    'py-m2-l2': {
        explanation: 'Variable ante memory lo store chesina value ki point chese oka name. Daanni oka box meeda label antukondi — label ante variable name, box lopala data ante value. Meeru x = 10 raasthe, Python memory lo oka box create chesi, 10 lopala petti, "x" ane label antistundi, so meeru tarvata danni kanukkovachu.',
        keyPoints: [
            'Variable ante value ki point chese oka name.',
            'Idi memory location ki oka label laaga pani chestundi.',
            'x = 10 ante: box create cheyandi, 10 store cheyandi, x ani label pettandi.'
        ]
    },
    'py-m2-l3': {
        explanation: 'Assignment ante oka name ni oka value ki connect cheyadam. Meeru x = 10 raasthe, Python first value 10 ni memory lo create chestundi, tarvata x ane label create chesi, aa label ni aa value ki bind chestundi. = sign math lo "equals" kaadu — idi "ee value ni ee name ki assign cheyyi" ani meaning.',
        keyPoints: [
            'x = 10 ante: x ane name ki 10 value assign cheyyi.',
            'Python first value create chesi, tarvata name ni daniki bind chestundi.',
            '= sign assignment operator, math equality check kaadu.'
        ]
    },
    'py-m2-l4': {
        explanation: 'x = 10 tarvata x = 20 raasthe, Python 10 ni change cheyadu. Adi vere memory location lo brand-new object 20 create chesi, x label ni daniki move chestundi. Old 10, ippudu label ledu, garbage collection dwara automatically delete avtundi. Anduke reassignment ante "label move cheyadam," "box edit cheyadam" kaadu.',
        keyPoints: [
            'Reassignment memory lo new object create chestundi — old danini edit cheyadu.',
            'Variable label old value nundi detach ayyi new value ki point chestundi.',
            'Old, unreferenced value ni Python automatically garbage-collect chestundi.'
        ]
    },
    'py-m2-l5': {
        explanation: 'Python variable names letter leda underscore tho start avvali, mariyu letters, digits, mariyu underscores matrame undochu. Names case-sensitive, so "score" mariyu "Score" different variables. Python reserved keywords like class, if, leda return ni variable names ga vadakoodadu.',
        keyPoints: [
            'Letter (a–z, A–Z) leda underscore (_) tho start avvali.',
            'Letters, digits (0–9), mariyu underscores matrame undochu.',
            'Names case-sensitive: score ≠ Score ≠ SCORE.',
            'Python keywords like class, if, for, return vadakoodadu.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module2.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE2",
    ()=>PYTHON_MODULE2,
    "PYTHON_MODULE2_GOAL",
    ()=>PYTHON_MODULE2_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module2_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 2: Variables & Memory';
const PYTHON_MODULE2_GOAL = 'Understand how computers store data in memory and how variables work.';
const module2Lessons = [
    {
        id: 'py-m2-l1',
        title: 'What is Memory?',
        slug: 'what-is-memory',
        explanation: 'A computer has memory (RAM) made up of tiny numbered cells. Each cell can hold a piece of data. Variables give friendly names to these cells so your program can store a value once and use it many times without remembering raw addresses.',
        keyPoints: [
            'RAM is a grid of numbered storage cells.',
            'Variables are labels that point to memory cells.',
            'Storing a value means writing data into a specific cell.'
        ],
        hasEditor: false,
        animationType: 'memory-grid'
    },
    {
        id: 'py-m2-bits-bytes',
        title: 'Bits & Bytes Storage',
        slug: 'bits-and-bytes-storage',
        explanation: 'A computer’s memory stores all data as numbers using binary (1s and 0s). The smallest piece of data is a "bit" (0 or 1). Eight bits grouped together form a "byte", which can represent any number from 0 to 255. Interact with the bits below to see how binary forms standard decimal numbers in memory.',
        keyPoints: [
            'A bit is the smallest unit of data (0 or 1).',
            'A byte is a group of 8 bits.',
            'Each bit position represents a power of 2 (1, 2, 4, 8, ... 128).'
        ],
        hasEditor: false,
        animationType: 'bits-and-bytes'
    },
    {
        id: 'py-m2-l2',
        title: 'What is a Variable?',
        slug: 'what-is-a-variable',
        explanation: 'A variable is a name that points to a value stored in memory. Think of it as a label you stick on a box — the label is the variable name, and the data inside the box is the value. When you write x = 10, Python creates a box in memory, puts 10 inside, and attaches the label "x" so you can find it later.',
        keyPoints: [
            'A variable is a name pointing to a value.',
            'It acts as a label for a memory location.',
            'x = 10 means: create a box, store 10, label it x.'
        ],
        hasEditor: false,
        animationType: 'variable-box'
    },
    {
        id: 'py-m2-l3',
        title: 'Variable Assignment',
        slug: 'variable-assignment',
        explanation: 'Assignment is the act of connecting a name to a value. When you write x = 10, Python first creates the value 10 in memory, then creates a label called x, and finally binds the label to that value. The = sign does not mean "equals" in math — it means "assign this value to this name."',
        keyPoints: [
            'x = 10 means: assign the value 10 to the name x.',
            'Python creates the value first, then binds the name to it.',
            'The = sign is the assignment operator, not a math equality check.'
        ],
        hasEditor: false,
        animationType: 'variable-assignment'
    },
    {
        id: 'py-m2-l4',
        title: 'Reassigning Variables',
        slug: 'reassigning-variables',
        explanation: 'When you write x = 20 after x = 10, Python does not change the 10. It creates a brand-new object 20 in a different memory location, then moves the label x to point at it. The old 10, now unlabelled, is automatically deleted by garbage collection. This is why reassignment is "moving the label," not "editing the box."',
        keyPoints: [
            'Reassignment creates a new object in memory — it does not edit the old one.',
            'The variable label detaches from the old value and points to the new one.',
            'The old, unreferenced value is automatically garbage-collected by Python.'
        ],
        hasEditor: false,
        animationType: 'reassignment'
    },
    {
        id: 'py-m2-l5',
        title: 'Naming Rules',
        slug: 'naming-rules',
        explanation: 'Python variable names must start with a letter or underscore, and can only contain letters, digits, and underscores. Names are case-sensitive, so "score" and "Score" are different variables. You cannot use Python reserved keywords like class, if, or return as variable names.',
        keyPoints: [
            'Must start with a letter (a–z, A–Z) or underscore (_).',
            'Can contain letters, digits (0–9), and underscores only.',
            'Names are case-sensitive: score ≠ Score ≠ SCORE.',
            'Cannot use Python keywords like class, if, for, return.'
        ],
        hasEditor: false,
        animationType: 'naming-rules'
    }
];
const PYTHON_MODULE2 = {
    id: 'py-m2',
    title: MODULE_TITLE,
    priority: 2,
    topics: module2Lessons
};
// Merge Telugu content
PYTHON_MODULE2.topics = PYTHON_MODULE2.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module2Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module3_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module3Telugu",
    ()=>module3Telugu
]);
const module3Telugu = {
    'py-m3-l1': {
        explanation: 'Python lo, integer (`int`) ante decimal part leni whole number. Integers positive, negative, leda zero avvochu. Ivi counting, indexing, mariyu discrete math operations ki vadataru. Python chala pedda integers ni handle cheyagaladu, vaati size mee computer memory dwara matrame limit avtundi.',
        keyPoints: [
            'Integers ante whole numbers: 42, -10, 0.',
            'Vaatilo decimal point undadu (floats laaga kaadu).',
            'Positive, negative, leda zero avvochu.',
            'Python integers indefinitely pedda ga grow avvochu.',
            'type(value) vadite value type check cheyochu, adi <class \'int\'> return chestundi.'
        ]
    },
    'py-m3-l2': {
        explanation: 'Python lo, float (floating-point number) ante decimal point leda scientific notation unna number. Idi real numbers ni represent chestundi, whole number kante ekkuva precision kavalasinappudu vadataru. Python lo floats usually double precision lo implement avtaayi, daadaapu 15 decimal places accuracy istaayi.',
        keyPoints: [
            'Floats real numbers ni represent chestaayi: 3.14, -1.0, 0.0.',
            'Vaatilo decimal point leda scientific "e" notation untundi.',
            'Floats ki limited precision untundi (~15 decimal places accuracy).',
            'type(value) vadite value type check cheyochu, adi <class \'float\'> return chestundi.'
        ]
    },
    'py-m3-l3': {
        explanation: 'Python lo, string (`str`) ante text ni represent chese characters sequence. Strings ni single quotes (`\'...\'`), double quotes (`"..."`), leda triple quotes (`"""..."""` leda `\'\'\'...\'\'\'`) lo create cheyochu, multiline strings kosam. Strings immutable, ante okasari create chesaka vaati contents change cheyalemu. Concatenation, repetition, indexing, mariyu slicing laanti operations cheyochu.',
        keyPoints: [
            'Strings text ni represent chestaayi: "hello", \'Python\'.',
            'Single, double, leda triple quotes lo enclose chestaru.',
            'Strings immutable (create chesaka change cheyalemu).',
            'Individual characters ni indexing tho access cheyochu (example: `text[0]`).',
            'type(value) vadite value type check cheyochu, adi <class \'str\'> return chestundi.'
        ]
    },
    'py-m3-l4': {
        explanation: 'Python lo, boolean (`bool`) ante rendu possible states lo okati: `True` leda `False`. Booleans program flow control cheyadaniki essential, like oka code piece run avvalaa vadda ani decide cheyadam (`if` statements vadtaru). Ivi values compare chesettappudu leda conditions evaluate chesettappudu result ga vastaayi. Internally, Python `True` ni `1` ga mariyu `False` ni `0` ga treat chestundi.',
        keyPoints: [
            'Booleans ki rendu values matrame: `True` leda `False`.',
            'Code lo logic mariyu decision making ki vadataru.',
            'Comparisons (like `10 > 5`) boolean return chestaayi.',
            'Internally, `True` ante `1` mariyu `False` ante `0` laaga pani chestundi.',
            'type(value) vadite value type check cheyochu, adi <class \'bool\'> return chestundi.'
        ]
    },
    'py-m3-l5': {
        explanation: 'Type conversion leda "casting" ante value ni oka data type nundi inkoka data type ki change cheyadam. Python lo, idi interpreter dwara implicitly (like `int` mariyu `float` add chesettappudu) leda programmer dwara explicitly `int()`, `float()`, `str()`, mariyu `bool()` laanti built-in functions vadtaru. Oka operation ki specific data type kavalasinappudu idi essential, like text tho number concatenate chesettappudu.',
        keyPoints: [
            'Casting variable ni oka data type nundi inkokadaniki change chestundi.',
            'Explicit casting functions vadataru: `int()`, `float()`, `str()`, `bool()`.',
            '`int(3.9)` decimal ni truncate chesi `3` istundi.',
            '`float(5)` decimal add chesi `5.0` chestundi.',
            '`str(25)` number ni text `"25"` ga maarchutundi.'
        ]
    },
    'py-m3-l6': {
        explanation: 'Built-in input() function mee program ni pause chesi, terminal lo prompt chupistundi, mariyu user type chesevaraku wait chestundi. User Enter press chesthe, input() vallu type chesina danni string ga return chestundi, meeru daanni variable lo store chesi tarvata use cheyochu.',
        keyPoints: [
            'input() eppudu string (text) return chestundi, number kaadu.',
            'input() ki pass chesina prompt terminal lo cursor mundhu display avtundi.',
            'Mee program input() daggara aagipoyyi user Enter press chesevaraku wait chestundi.',
            'Result ni normally variable lo store chestaru, like name = input("Enter your name: ").'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module3.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE3",
    ()=>PYTHON_MODULE3,
    "PYTHON_MODULE3_GOAL",
    ()=>PYTHON_MODULE3_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module3_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 3: Data Types';
const PYTHON_MODULE3_GOAL = 'Understand the fundamental data types in Python and how to use them.';
const module3Lessons = [
    {
        id: 'py-m3-l1',
        title: 'Int Data Type',
        slug: 'int-data-type',
        explanation: 'In Python, an integer (`int`) is a whole number without a fractional part (no decimals). Integers can be positive, negative, or zero. They are typically used for counting, indexing, and discrete math operations. Python handles arbitrarily large integers, meaning their size is only limited by your computer\'s memory.',
        keyPoints: [
            'Integers are whole numbers: 42, -10, 0.',
            'They contain no decimal point (unlike floats).',
            'Can be positive, negative, or zero.',
            'Python integers can grow indefinitely large.',
            'You can check a value\'s type using type(value), which returns <class \'int\'>.'
        ],
        hasEditor: false,
        animationType: 'int-data-type'
    },
    {
        id: 'py-m3-l2',
        title: 'Float Data Type',
        slug: 'float-data-type',
        explanation: 'In Python, a float (floating-point number) is a number that contains a decimal point or uses scientific notation. It represents real numbers and is typically used when you need more precision than a whole number can provide. Floats in Python are usually implemented as double precision, giving them about 15 decimal places of accuracy.',
        keyPoints: [
            'Floats represent real numbers: 3.14, -1.0, 0.0.',
            'They contain a decimal point or scientific "e" notation.',
            'Floats have limited precision (~15 decimal places of accuracy).',
            'You can check a value\'s type using type(value), which returns <class \'float\'>.'
        ],
        hasEditor: false,
        animationType: 'float-data-type'
    },
    {
        id: 'py-m3-l3',
        title: 'String Data Type',
        slug: 'string-data-type',
        explanation: 'In Python, a string (`str`) is a sequence of characters used to represent text. Strings are created by enclosing characters in single quotes (`\'...\'`), double quotes (`"..."`), or triple quotes (`"""..."""` or `\'\'\'...\'\'\'`) for multiline strings. Strings are immutable, meaning once created, their contents cannot be changed. You can perform various operations on strings like concatenation, repetition, indexing, and slicing.',
        keyPoints: [
            'Strings represent text: "hello", \'Python\'.',
            'Enclosed in single, double, or triple quotes.',
            'Strings are immutable (cannot be changed after creation).',
            'You can access individual characters using indexing (e.g., `text[0]`).',
            'You can check a value\'s type using type(value), which returns <class \'str\'>.'
        ],
        hasEditor: false,
        animationType: 'string-data-type'
    },
    {
        id: 'py-m3-l4',
        title: 'Boolean Data Type',
        slug: 'boolean-data-type',
        explanation: 'In Python, a boolean (`bool`) represents one of two possible states: `True` or `False`. Booleans are essential for controlling the flow of a program, such as deciding whether a piece of code should run (using `if` statements). They are often the result of comparing values or evaluating conditions. Under the hood, Python treats `True` as `1` and `False` as `0`.',
        keyPoints: [
            'Booleans have only two values: `True` or `False`.',
            'They are used for logic and decision making in code.',
            'Comparisons (like `10 > 5`) return a boolean.',
            'Under the hood, `True` acts as `1` and `False` acts as `0`.',
            'You can check a value\'s type using type(value), which returns <class \'bool\'>.'
        ],
        hasEditor: false,
        animationType: 'bool-data-type'
    },
    {
        id: 'py-m3-l5',
        title: 'Type Conversion (Casting)',
        slug: 'type-conversion',
        explanation: 'Type conversion or "casting" is the process of changing a value from one data type to another. In Python, this can be done implicitly by the interpreter (like adding an `int` and a `float`) or explicitly by the programmer using built-in functions like `int()`, `float()`, `str()`, and `bool()`. This is essential when a specific data type is required for an operation, such as concatenating text with a number.',
        keyPoints: [
            'Casting changes a variable from one data type to another.',
            'Explicit casting uses functions: `int()`, `float()`, `str()`, `bool()`.',
            '`int(3.9)` truncates the decimal and results in `3`.',
            '`float(5)` adds a decimal making it `5.0`.',
            '`str(25)` turns the number into the text `"25"`.'
        ],
        hasEditor: false,
        animationType: 'type-transformation'
    },
    {
        id: 'py-m3-l6',
        title: 'Reading input with input()',
        slug: 'reading-input-with-input',
        explanation: 'The built-in input() function pauses your program, shows a prompt in the terminal, and waits for the user to type. When they press Enter, input() returns whatever they typed as a string, which you can store in a variable for later use.',
        keyPoints: [
            'input() always returns a string (text), not a number.',
            'The prompt you pass to input() appears in the terminal before the cursor.',
            'Your program stops and waits at input() until the user presses Enter.',
            'You normally store the result in a variable, such as name = input("Enter your name: ").'
        ],
        hasEditor: false,
        animationType: 'io-input-terminal'
    }
];
const PYTHON_MODULE3 = {
    id: 'py-m3',
    title: MODULE_TITLE,
    priority: 3,
    topics: module3Lessons
};
// Merge Telugu content
PYTHON_MODULE3.topics = PYTHON_MODULE3.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module3Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module4_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module4Telugu",
    ()=>module4Telugu
]);
const module4Telugu = {
    'py-m4-l1': {
        explanation: 'Arithmetic operators Python lo mathematical calculations cheyyadaaniki vadataru, calculator laaga. Python lo seven arithmetic operators untaayi: addition (+), subtraction (−), multiplication (*), division (/), floor division (//), modulus (%), mariyu exponentiation (**). Division eppudu float return chestundi, floor division decimal drop chesi integer return chestundi. Modulus operator division tarvata remainder istundi, exponentiation number ni power ki raise chestundi.',
        keyPoints: [
            '+ rendu numbers add chestundi: 5 + 3 → 8.',
            '- subtract chestundi: 10 - 4 → 6.',
            '* multiply chestundi: 3 * 7 → 21.',
            '/ divide chesi eppudu float return chestundi: 10 / 3 → 3.333…',
            '// floor-divide chestundi (decimal drop): 10 // 3 → 3.',
            '% remainder istundi (modulus): 10 % 3 → 1.',
            '** power ki raise chestundi (exponentiation): 2 ** 4 → 16.'
        ]
    },
    'py-m4-l2': {
        explanation: 'Assignment operators variables lo values store leda update chestaayi. Basic assignment operator (=) oka value ni name ki bind chestundi, compound assignment operators like +=, -=, *=, /=, //=, %=, mariyu **= oka arithmetic operation chesi result ni oka step lo reassign chestaayi. Example ki, x += 5 ante x = x + 5 ki shorthand. Ee operators mee code ni short ga mariyu readable ga chestaayi.',
        keyPoints: [
            '= variable ki value assign chestundi: x = 10.',
            '+= add chesi reassign chestundi: x += 3 ante x = x + 3.',
            '-= subtract chesi reassign chestundi: x -= 2 ante x = x - 2.',
            '*= multiply chesi reassign chestundi: x *= 4 ante x = x * 4.',
            '/= divide chesi reassign chestundi (result float): x /= 2 ante x = x / 2.',
            '//= floor-divide chesi reassign: x //= 3 ante x = x // 3.',
            '%= remainder ichchi reassign: x %= 3 ante x = x % 3.',
            '**= power ki raise chesi reassign: x **= 2 ante x = x ** 2.'
        ]
    },
    'py-m4-l3': {
        explanation: 'Comparison operators rendu values ni compare chesi boolean result — True leda False — return chestaayi. Python lo six comparison operators untaayi: equal to (==), not equal to (!=), greater than (>), less than (<), greater than or equal to (>=), mariyu less than or equal to (<=). If statements mariyu loops lo decisions teesukodaaniki ivi essential.',
        keyPoints: [
            '== rendu values equal ayite check chestundi: 5 == 5 → True.',
            '!= rendu values equal kaaka pothe check chestundi: 5 != 3 → True.',
            '> left ekkuva ayite check chestundi: 10 > 3 → True.',
            '< left thakkuva ayite check chestundi: 3 < 10 → True.',
            '>= greater than or equal check chestundi: 5 >= 5 → True.',
            '<= less than or equal check chestundi: 3 <= 10 → True.',
            'Anni comparison operators bool (True or False) return chestaayi.'
        ]
    },
    'py-m4-l4': {
        explanation: 'Logical operators multiple boolean expressions ni okati ga combine chestaayi. Python lo moodu logical operators untaayi: and, or, mariyu not. "and" operator rendu conditions True ayite matrame True return chestundi. "or" operator oka condition ayina True ayite True return chestundi. "not" operator boolean value ni reverse chestundi — True ni False ga, False ni True ga maarchutundi. Ivi mee code lo complex decision-making ki building blocks.',
        keyPoints: [
            'and rendu sides True ayite matrame True return chestundi.',
            'or oka side ayina True ayite True return chestundi.',
            'not boolean ni flip chestundi: not True → False.',
            'Logical operators booleans produce chese expressions tho work chestaayi.',
            'If statements lo multiple conditions check cheyadaaniki commonly vadataru.',
            'Python left to right evaluate chesi short-circuit evaluation vadatundi.'
        ]
    },
    'py-m4-l5': {
        explanation: 'Bitwise operators integers yokka binary (bit-level) representation meeda directly work chestaayi. Python lo six bitwise operators untaayi: AND (&), OR (|), XOR (^), NOT (~), left shift (<<), mariyu right shift (>>). Ee operators individual bits ni manipulate chestaayi, low-level programming, flags, permissions, mariyu performance-critical code ki useful.',
        keyPoints: [
            '& (AND) rendu bits 1 ayite matrame bit ni 1 ga set chestundi: 5 & 3 → 1.',
            '| (OR) oka bit ayina 1 ayite bit ni 1 ga set chestundi: 5 | 3 → 7.',
            '^ (XOR) bits different ayite bit ni 1 ga set chestundi: 5 ^ 3 → 6.',
            '~ (NOT) anni bits flip chestundi (bitwise complement): ~5 → -6.',
            '<< (Left Shift) bits ni left ki shift chesi 2 tho multiply: 5 << 1 → 10.',
            '>> (Right Shift) bits ni right ki shift chesi 2 tho divide: 5 >> 1 → 2.',
            'Bitwise operators integers meeda matrame work chestaayi, floats meeda kaadu.'
        ]
    },
    'py-m4-l6': {
        explanation: 'Ee interactive lab lo mee bitwise knowledge ni practice cheyandi. Individual bits toggle chesi, operator choose chesi, CPU prathi bit position ni step by step process chesedhi chudandi. Visualizer Input A mariyu Input B ni binary lo chupistundi, current processing bit ni highlight chesi, result ni live Python code mariyu truth table tho paatu display chestundi. AND, OR, XOR, NOT, left shift, mariyu right shift tho experiment chesi bitwise operations hardware level lo ela work chestayo deep intuition build cheyandi.',
        keyPoints: [
            'Individual bits click chesi Input A mariyu Input B values set cheyandi.',
            '6 bitwise operators lo eedi ayina select chesi results real time lo chudandi.',
            'Play/pause mariyu skip controls tho bit-by-bit processing step through cheyandi.',
            'Bits manipulate chesettappudu equivalent Python code mariyu output chudandi.',
            'Truth table current bit combination process avtunna danni highlight chestundi.',
            'Shift operators ki shift amount (1–7) control chese slider untundi.'
        ]
    },
    'py-m4-l7': {
        explanation: 'Ee interactive lab lo Python logical operators tho experiment cheyandi. Input A mariyu Input B ni True leda False ga set chesi, and, or, leda not choose chesi, result instantly update avvadam chudandi. Live Python code mariyu truth table prathi operator ela behave avtundo exact ga chupistaayi, conditionals mariyu boolean logic ki intuition build cheyadaaniki help chestaayi.',
        keyPoints: [
            'Input A mariyu Input B ni True mariyu False madyha toggle cheyandi.',
            'and, or, leda not select chesi result real time lo chudandi.',
            'Truth table current row highlight chesi anni combinations chupistundi.',
            'Python code preview current expression mariyu result reflect chestundi.',
            'not ki, Input A matrame vadataru; Input B disable avtundi.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module4.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE4",
    ()=>PYTHON_MODULE4,
    "PYTHON_MODULE4_GOAL",
    ()=>PYTHON_MODULE4_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module4_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 4: Operators';
const PYTHON_MODULE4_GOAL = 'Master Python operators to perform calculations and manipulate data.';
const module4Lessons = [
    {
        id: 'py-m4-l1',
        title: 'Arithmetic Operators',
        slug: 'arithmetic-operators',
        explanation: 'Arithmetic operators let you perform mathematical calculations in Python, just like a calculator. Python supports seven arithmetic operators: addition (+), subtraction (−), multiplication (*), division (/), floor division (//), modulus (%), and exponentiation (**). Division always returns a float, while floor division drops the decimal and returns an integer. The modulus operator gives the remainder after division, and exponentiation raises a number to a power.',
        keyPoints: [
            '+ adds two numbers: 5 + 3 → 8.',
            '- subtracts: 10 - 4 → 6.',
            '* multiplies: 3 * 7 → 21.',
            '/ divides and always returns a float: 10 / 3 → 3.333…',
            '// floor-divides (drops the decimal): 10 // 3 → 3.',
            '% gives the remainder (modulus): 10 % 3 → 1.',
            '** raises to a power (exponentiation): 2 ** 4 → 16.'
        ],
        hasEditor: false,
        animationType: 'arithmetic-operators'
    },
    {
        id: 'py-m4-l2',
        title: 'Assignment Operators',
        slug: 'assignment-operators',
        explanation: 'Assignment operators store or update values in variables. The basic assignment operator (=) binds a value to a name, while compound assignment operators like +=, -=, *=, /=, //=, %=, and **= perform an arithmetic operation and reassign the result in one step. For example, x += 5 is shorthand for x = x + 5. These operators make your code shorter and more readable.',
        keyPoints: [
            '= assigns a value to a variable: x = 10.',
            '+= adds and reassigns: x += 3 means x = x + 3.',
            '-= subtracts and reassigns: x -= 2 means x = x - 2.',
            '*= multiplies and reassigns: x *= 4 means x = x * 4.',
            '/= divides and reassigns (result is float): x /= 2 means x = x / 2.',
            '//= floor-divides and reassigns: x //= 3 means x = x // 3.',
            '%= gives remainder and reassigns: x %= 3 means x = x % 3.',
            '**= raises to power and reassigns: x **= 2 means x = x ** 2.'
        ],
        hasEditor: false,
        animationType: 'assignment-operators'
    },
    {
        id: 'py-m4-l3',
        title: 'Comparison Operators',
        slug: 'comparison-operators',
        explanation: 'Comparison operators compare two values and return a boolean result — either True or False. Python provides six comparison operators: equal to (==), not equal to (!=), greater than (>), less than (<), greater than or equal to (>=), and less than or equal to (<=). They are essential for making decisions in your code with if statements and loops.',
        keyPoints: [
            '== checks if two values are equal: 5 == 5 → True.',
            '!= checks if two values are not equal: 5 != 3 → True.',
            '> checks if left is greater: 10 > 3 → True.',
            '< checks if left is smaller: 3 < 10 → True.',
            '>= checks greater than or equal: 5 >= 5 → True.',
            '<= checks less than or equal: 3 <= 10 → True.',
            'All comparison operators return a bool (True or False).'
        ],
        hasEditor: false,
        animationType: 'comparison-operators'
    },
    {
        id: 'py-m4-l4',
        title: 'Logical Operators',
        slug: 'logical-operators',
        explanation: 'Logical operators combine multiple boolean expressions into one. Python has three logical operators: and, or, and not. The "and" operator returns True only if both conditions are True. The "or" operator returns True if at least one condition is True. The "not" operator reverses a boolean value — True becomes False and False becomes True. These operators are the building blocks of complex decision-making in your code.',
        keyPoints: [
            'and returns True only when both sides are True.',
            'or returns True when at least one side is True.',
            'not flips a boolean: not True → False.',
            'Logical operators work with any expressions that produce booleans.',
            'They are commonly used in if statements to check multiple conditions.',
            'Python evaluates left to right and uses short-circuit evaluation.'
        ],
        hasEditor: false,
        animationType: 'logical-operators'
    },
    {
        id: 'py-m4-l5',
        title: 'Bitwise Operators',
        slug: 'bitwise-operators',
        explanation: 'Bitwise operators work directly on the binary (bit-level) representation of integers. Python supports six bitwise operators: AND (&), OR (|), XOR (^), NOT (~), left shift (<<), and right shift (>>). These operators manipulate individual bits, making them useful for low-level programming, flags, permissions, and performance-critical code.',
        keyPoints: [
            '& (AND) sets a bit to 1 only if both bits are 1: 5 & 3 → 1.',
            '| (OR) sets a bit to 1 if either bit is 1: 5 | 3 → 7.',
            '^ (XOR) sets a bit to 1 if the bits are different: 5 ^ 3 → 6.',
            '~ (NOT) flips all bits (bitwise complement): ~5 → -6.',
            '<< (Left Shift) shifts bits left, multiplying by 2: 5 << 1 → 10.',
            '>> (Right Shift) shifts bits right, dividing by 2: 5 >> 1 → 2.',
            'Bitwise operators only work on integers, not floats.'
        ],
        hasEditor: false,
        animationType: 'bitwise-operators'
    },
    {
        id: 'py-m4-l6',
        title: 'Bitwise Lab — Interactive',
        slug: 'bitwise-lab-interactive',
        explanation: 'Put your bitwise knowledge into practice with this interactive lab. Toggle individual bits, choose an operator, and watch the CPU process each bit position step by step. The visualizer shows Input A and Input B in binary, highlights the current processing bit, and displays the result alongside live Python code and a truth table. Experiment with AND, OR, XOR, NOT, left shift, and right shift to build deep intuition for how bitwise operations work at the hardware level.',
        keyPoints: [
            'Toggle individual bits by clicking to set values for Input A and Input B.',
            'Select any of the 6 bitwise operators to see results update in real time.',
            'Step through bit-by-bit processing with play/pause and skip controls.',
            'View the equivalent Python code and output as you manipulate bits.',
            'Truth table highlights the current bit combination being processed.',
            'Shift operators include a slider to control the shift amount (1–7).'
        ],
        hasEditor: false,
        animationType: 'bitwise-lab-interactive'
    },
    {
        id: 'py-m4-l7',
        title: 'Logical Lab — Interactive',
        slug: 'logical-lab-interactive',
        explanation: 'Experiment with Python logical operators in this interactive lab. Set Input A and Input B to True or False, choose and, or, or not, and see the result update instantly. The live Python code and truth table show exactly how each operator behaves, helping you build intuition for conditionals and boolean logic.',
        keyPoints: [
            'Toggle Input A and Input B between True and False.',
            'Select and, or, or not to see the result in real time.',
            'Truth table highlights the current row and shows all combinations.',
            'Python code preview reflects the current expression and result.',
            'For not, only Input A is used; Input B is disabled.'
        ],
        hasEditor: false,
        animationType: 'logical-lab-interactive'
    }
];
const PYTHON_MODULE4 = {
    id: 'py-m4',
    title: MODULE_TITLE,
    priority: 4,
    topics: module4Lessons
};
// Merge Telugu content
PYTHON_MODULE4.topics = PYTHON_MODULE4.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module4Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module5_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module5Telugu",
    ()=>module5Telugu
]);
const module5Telugu = {
    'py-m5-l1': {
        explanation: 'if/else statement Python lo decision-making ki foundation. Idi mee program ki oka condition True ayitey oka path, False ayitey inkoka path choose cheyyanistundi. if block condition True ayinappudu run avtundi; else block False ayinappudu run avtundi. Python indentation (4 spaces) vadtundi prathi block lo unna lines ni define cheyadaaniki. Condition edi ayina boolean ga evaluate ayye expression avvochu — comparisons, logical operators, leda truthy/falsy values.',
        keyPoints: [
            'if condition check chestundi: if condition: — True ayite indented block run avtundi.',
            'else alternative istundi: else: — if condition False ayite run avtundi.',
            'Indentation important: Python 4 spaces vadtundi block contents group cheyadaaniki.',
            'Condition lo comparison operators vadochu: ==, !=, >, <, >=, <=.',
            'Conditions ni logical operators tho combine cheyochu: and, or, not.',
            'Oka branch matrame execute avtundi: if block leda else block, rendu kaadu.',
            'if mariyu else tarvata colon (:) required syntax.'
        ]
    },
    'py-m5-l2': {
        explanation: 'elif keyword ("else if" ki short) multiple conditions ni sequence lo check cheyanistundi. Python prathi condition ni top nundi bottom ki evaluate chesi, first True ayina branch ni matrame execute chestundi — migithaa branches skip avtaayi. Initial if mariyu final else madhya enni elif blocks ayina chain cheyochu. Rendu kante ekkuva outcomes kavalasinappudu elif perfect — grading systems, menu selections, leda data ni multiple groups ga categorize cheyadam laanti.',
        keyPoints: [
            'elif ante "else if" — extra conditions check cheyadaaniki add chestundi.',
            'Python conditions ni top-to-bottom check chestundi; first True branch run avtundi.',
            'Kavalasinanni elif branches pettukkovachu.',
            'if/elif/else chain lo oka branch matrame execute avtundi.',
            'End lo else block optional — migithaa anni catch chestundi.',
            'Prathi elif ki daani condition mariyu colon (:) kavali.',
            'Order important: specific conditions ni general conditions kante mundu pettandi.'
        ]
    },
    'py-m5-l3': {
        explanation: 'Nested if/else ante oka if/else block lopala inkoka if/else block pettadam. Inner condition outer condition True ayinappudu matrame check avtundi. Idi multi-layered decisions teesukodaaniki help chestundi — example ki, first evaraina age sufficient undo check chesi, tarvata ticket undo check cheyadam. Prathi nesting level ki 4 extra spaces indentation add avtundi. Powerful ayina, readability kosam 2-3 levels ki limit cheyandi.',
        keyPoints: [
            'Nested if = oka if statement lopala inkoka if statement.',
            'Inner block outer condition True ayinappudu matrame run avtundi.',
            'Prathi nesting level ki 4 extra spaces indentation add avtundi.',
            'Python indentation vadtundi code ee block ki belong avtundo determine cheyadaaniki.',
            'else blocks ni if blocks lopala, if blocks ni else blocks lopala nest cheyochu.',
            'Readable code kosam nesting ni 2-3 levels max ki keep cheyandi.',
            'Nesting thagginchadaaniki elif leda and/or operators consider cheyandi.'
        ]
    },
    'py-m5-l4': {
        explanation: '',
        keyPoints: []
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module5.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE5",
    ()=>PYTHON_MODULE5,
    "PYTHON_MODULE5_GOAL",
    ()=>PYTHON_MODULE5_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module5_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 5: Conditional Statements';
const PYTHON_MODULE5_GOAL = 'Understand how Python makes decisions using conditional statements like if, else, and elif.';
const module5Lessons = [
    {
        id: 'py-m5-l1',
        title: 'if / else Statement',
        slug: 'if-else-statement',
        explanation: 'The if/else statement is the foundation of decision-making in Python. It lets your program choose between two paths based on whether a condition is True or False. The if block runs when the condition is True; the else block runs when it is False. Python uses indentation (4 spaces) to define which lines belong to each block. The condition can be any expression that evaluates to a boolean — comparisons, logical operators, or even truthy/falsy values.',
        keyPoints: [
            'if checks a condition: if condition: runs the indented block when True.',
            'else provides an alternative: else: runs when the if condition is False.',
            'Indentation matters: Python uses 4 spaces to group block contents.',
            'The condition can use comparison operators: ==, !=, >, <, >=, <=.',
            'You can combine conditions with logical operators: and, or, not.',
            'Only one branch executes: either the if block or the else block, never both.',
            'The colon (:) after if and else is required syntax.'
        ],
        hasEditor: false,
        animationType: 'if-else-statement'
    },
    {
        id: 'py-m5-l2',
        title: 'elif Statement',
        slug: 'elif-statement',
        explanation: 'The elif keyword (short for "else if") lets you check multiple conditions in sequence. Python evaluates each condition from top to bottom and executes only the first branch whose condition is True — all remaining branches are skipped. You can chain as many elif blocks as you need between the initial if and the final else. This makes elif perfect for situations where you need more than two possible outcomes, like grading systems, menu selections, or categorizing data into multiple groups.',
        keyPoints: [
            'elif is short for "else if" — it adds extra conditions to check.',
            'Python checks conditions top-to-bottom; the first True branch runs.',
            'You can have as many elif branches as needed.',
            'Only one branch ever executes in an if/elif/else chain.',
            'The else block at the end is optional — it catches everything else.',
            'Each elif needs its own condition and a colon (:).',
            'Order matters: place more specific conditions before general ones.'
        ],
        hasEditor: false,
        animationType: 'elif-statement'
    },
    {
        id: 'py-m5-l3',
        title: 'Nested if / else',
        slug: 'nested-if-else',
        explanation: 'Nested if/else means placing one if/else block inside another. The inner condition is only checked when the outer condition is True. This lets you make multi-layered decisions — for example, first checking if someone is old enough, then checking if they have a ticket. Each nesting level adds 4 more spaces of indentation. While powerful, you should limit nesting to 2-3 levels for readability.',
        keyPoints: [
            'Nested if = an if statement inside another if statement.',
            'The inner block only runs when the outer condition is True.',
            'Each nesting level adds 4 extra spaces of indentation.',
            'Python uses indentation to determine which block code belongs to.',
            'You can nest else blocks inside if blocks and vice versa.',
            'Keep nesting to 2-3 levels max for readable code.',
            'Consider using elif or and/or operators to reduce nesting.'
        ],
        hasEditor: false,
        animationType: 'nested-if-else'
    },
    {
        id: 'py-m5-l4',
        title: 'Interactive Conditional Operators',
        slug: 'interactive-conditional-operators',
        explanation: '',
        keyPoints: [],
        hasEditor: false,
        animationType: 'logic-flow-lab-interactive'
    }
];
const PYTHON_MODULE5 = {
    id: 'py-m5',
    title: MODULE_TITLE,
    priority: 5,
    topics: module5Lessons
};
// Merge Telugu content
PYTHON_MODULE5.topics = PYTHON_MODULE5.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module5Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module6_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module6Telugu",
    ()=>module6Telugu
]);
const module6Telugu = {
    'py-m6-l1': {
        explanation: 'for loop oka sequence lo unna prathi item ki oka block of code ni okasari repeat cheyanistundi — list, string, leda range of numbers laanti. Python sequence ni left nundi right ki chadivi, prathi item ni loop variable ki assign chesi, next item ki move avvaka mundu indented body run chestundi. Prathi item visit ayipoyyaka, loop end ayyi execution next unindented line tho continue avtundi. Built-in range() function counting loops kosam numbers sequence generate cheyadaaniki chala common ga vadataru.',
        keyPoints: [
            'for variable in sequence: — prathi item ki body okasari run avtundi.',
            'range(n) 0 nundi n-1 varaku numbers generate chestundi.',
            'range(start, stop) start nundi stop-1 varaku numbers generate chestundi.',
            'range(start, stop, step) numbers madhya custom step add chestundi.',
            'Loop variable prathi iteration lo automatically update avtundi.',
            'Indentation (4 spaces) ee lines loop body ki belong avtayo define chestundi.',
            'Last item tarvata, execution loop daatipoyyi continue avtundi.'
        ]
    },
    'py-m6-l2': {
        explanation: 'while loop oka condition True ga unnapudu oka block of code ni repeat chestundi. Prathi iteration ki mundu, Python condition check chestundi — True ayite body run avtundi; False ayite loop aagipoyyi execution next unindented line tho continue avtundi. Loop body lopala condition ni update cheyali (example ki counter increment cheyali), lekapothe loop forever run avtundi (infinite loop). Mundu enni saarlu code repeat avvalo teliyanappudu while loops ideal.',
        keyPoints: [
            'while condition: — condition True ga unnapudu body run avtundi.',
            'Condition prathi iteration ki mundu check avtundi, tarvata kaadu.',
            'Infinite loops avoid cheyadaaniki loop lopala condition variable change cheyali.',
            'Counter variable loop ki mundu initialize chesi lopala update chestaru.',
            'while True: intentional infinite loop create chestundi (break tho stop chestaru).',
            'Indentation (4 spaces) ee lines loop body ki belong avtayo define chestundi.',
            'Condition False ayinappudu, execution loop daatipoyyi continue avtundi.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module6.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE6",
    ()=>PYTHON_MODULE6,
    "PYTHON_MODULE6_GOAL",
    ()=>PYTHON_MODULE6_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module6_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 6: Control Statements';
const PYTHON_MODULE6_GOAL = 'Master loops and iteration to automate repetitive tasks in Python.';
const module6Lessons = [
    {
        id: 'py-m6-l1',
        title: 'for Loop',
        slug: 'for-loop',
        explanation: 'The for loop lets you repeat a block of code once for each item in a sequence — such as a list, a string, or a range of numbers. Python reads the sequence from left to right, assigns each item to a loop variable, and runs the indented body before moving to the next item. When every item has been visited, the loop ends and execution continues with the next unindented line. The built-in range() function is the most common way to generate a sequence of numbers for counting loops.',
        keyPoints: [
            'for variable in sequence: runs the body once per item.',
            'range(n) generates numbers from 0 up to n-1.',
            'range(start, stop) generates numbers from start up to stop-1.',
            'range(start, stop, step) adds a custom step between numbers.',
            'The loop variable updates automatically on each iteration.',
            'Indentation (4 spaces) defines which lines belong to the loop body.',
            'After the last item, execution continues past the loop.'
        ],
        hasEditor: false,
        animationType: 'for-loop'
    },
    {
        id: 'py-m6-l2',
        title: 'while Loop',
        slug: 'while-loop',
        explanation: 'The while loop repeats a block of code as long as a condition remains True. Before each iteration, Python checks the condition — if it is True, the body runs; if it is False, the loop stops and execution continues with the next unindented line. You must update the condition inside the loop body (e.g. increment a counter), otherwise the loop will run forever (an infinite loop). While loops are ideal when you do not know in advance how many times the code should repeat.',
        keyPoints: [
            'while condition: runs the body as long as the condition is True.',
            'The condition is checked before each iteration, not after.',
            'You must change the condition variable inside the loop to avoid infinite loops.',
            'A counter variable is often initialized before the loop and updated inside it.',
            'while True: creates an intentional infinite loop (stopped with break).',
            'Indentation (4 spaces) defines which lines belong to the loop body.',
            'When the condition becomes False, execution continues past the loop.'
        ],
        hasEditor: false,
        animationType: 'while-loop'
    }
];
const PYTHON_MODULE6 = {
    id: 'py-m6',
    title: MODULE_TITLE,
    priority: 6,
    topics: module6Lessons
};
// Merge Telugu content
PYTHON_MODULE6.topics = PYTHON_MODULE6.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module6Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module7_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module7Telugu",
    ()=>module7Telugu
]);
const module7Telugu = {
    'py-m7-l1': {
        explanation: 'Python lo list ante ordered, mutable collection of items, adi multiple data types contain cheyochu. List lo elements 0 nundi index avtaayi, so meeru data sequences ni efficiently access, modify, mariyu manage cheyochu.',
        keyPoints: [
            'Lists square brackets [] vadtundi create cheyadaaniki.',
            'List items ordered ga mariyu changeable ga (mutable) untaayi.',
            'Lists lo different data types items undochu (example: integers, strings, floats).'
        ]
    },
    'py-m7-l1b': {
        explanation: 'Python lo Lists ki chala built-in methods untaayi, avi original list ni in-place modify cheyanistaayi. `append()`, `insert()`, `pop()`, mariyu `remove()` laanti methods original list ni directly alter chestaayi, new list create cheyakunda.',
        keyPoints: [
            '.append(value): List end lo oka single element add chestundi.',
            '.insert(index, value): Specified position lo element insert chesi, migithaa elements ni right ki shift chestundi.',
            '.pop([index]): Specified index lo element remove chesi return chestundi. Index ivvakapothe, last item remove chesi return chestundi.',
            '.remove(value): List lo search chesi specified value yokka first occurrence ni remove chestundi.'
        ]
    },
    'py-m7-l2': {
        explanation: 'Python lo tuple ante list laanti ordered collection of items, kani idi immutable. Ante okasari tuple create chesaka, daani elements change cheyalemu, add cheyalemu, leda remove cheyalemu. Tuples generally lists kante fast ga untaayi mariyu accidental modification nundi data ni protect chestaayi.',
        keyPoints: [
            'Tuples parentheses () vadtundi create cheyadaaniki.',
            'Tuple items ordered ga mariyu unchangeable ga (immutable) untaayi.',
            'Tuples lo different data types items undochu.'
        ]
    },
    'py-m7-l2b': {
        explanation: 'Tuples Python lo immutable (ante creation tarvata change cheyalemu) kabatti, lists lo unna extensive modification methods like `append()`, `remove()`, leda `insert()` tuples lo undavu. Python tuples ki rendu built-in methods matrame istundi, strictly searching kosam: `count()` mariyu `index()`.',
        keyPoints: [
            '.count(value): Tuple lo search chesi specified value enni saarlu kanipistundo return chestundi.',
            '.index(value): Specified value yokka first occurrence ni kanukoni daani index position return chestundi.',
            'Object modify chese methods (like .append) vadite tuple meeda AttributeError vastundi.'
        ]
    },
    'py-m7-l3': {
        explanation: 'Python lo set ante unordered collection of unique elements. Sets automatically duplicate values remove chestaayi mariyu element position leda insertion order record cheyavu. Index vadtundi set lo items access cheyalemu.',
        keyPoints: [
            'Sets curly braces {} vadtundi create cheyadaaniki.',
            'Sets automatically duplicates remove chestaayi.',
            'Set lo elements unordered, ante index numbers (like my_set[0]) vadtundi access cheyalemu.'
        ]
    },
    'py-m7-l3b': {
        explanation: 'Sets unordered data pools kabatti, vaatini modify chese methods indices meeda depend avvavu. Elements add leda remove cheyochu, kani sets strictly uniqueness enforce chestaayi, so duplicate value intentionally add chesthe emi effect undadu. Common set methods lo `add()`, `remove()`, mariyu `clear()` untaayi.',
        keyPoints: [
            '.add(value): Pool lo ekkadaina new element add chestundi. Value already unte, emi change avvadu.',
            '.remove(value): Pool lo search chesi exact value delete chestundi. Item lekapothe KeyError raise avtundi.',
            '.clear(): Entire set ni instantly empty chesi, anni elements remove chestundi.'
        ]
    },
    'py-m7-l4': {
        explanation: 'Python lo dictionary ante mutable, ordered (Python 3.7 nundi) collection of key-value pairs. Lists laaga numerical indices (0, 1, 2) vadakunda, dictionaries unique "keys" vadtundi specific "values" ki map chestaayi. Idi data retrieve, add, mariyu modify cheyadam incredibly fast ga chestundi.',
        keyPoints: [
            'Dictionaries curly braces {} lo key: value pairs tho create chestaru.',
            'Elements ni vaati unique key vadtundi square brackets lo access chestaru (example: my_dict["name"]).',
            'Dictionaries mutable; existing key ki re-assign chesi values update cheyochu (example: my_dict["age"] = 26).'
        ]
    },
    'py-m7-l4b': {
        explanation: 'Dictionaries ki robust methods untaayi key-value pairs ni safely modify mariyu access cheyadaaniki, bracket notation `[]` directly depend avvakunda — adi key missing ayite program crash avvochu. Key methods lo `.update()`, `.get()`, `.pop()`, mariyu `.clear()` untaayi.',
        keyPoints: [
            '.update({key: value}): New key-value pairs merge chestundi. New data add cheyadaaniki leda existing values override cheyadaaniki useful.',
            '.get(key, [default]): Key ki value safely retrieve chestundi. Key missing ayite, crash avvakunda `None` (leda specified default) return chestundi.',
            '.pop(key): Specific key yokka value extract chesi return chestundi, aa key-value pair ni dictionary nundi delete chestundi.',
            '.clear(): Anni key-value mappings instantly remove chesi, empty dictionary `{}` result chestundi.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module7.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE7",
    ()=>PYTHON_MODULE7,
    "PYTHON_MODULE7_GOAL",
    ()=>PYTHON_MODULE7_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module7_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 7: Lists, Tuples, Sets & Dictionaries';
const PYTHON_MODULE7_GOAL = 'Understand and use Python Lists, Tuples, Sets, and Dictionaries for robust data management.';
const module7Lessons = [
    {
        id: 'py-m7-l1',
        title: 'Introduction to Lists',
        slug: 'introduction-to-lists',
        explanation: 'A list in Python is an ordered, mutable collection of items that can contain multiple data types. Elements in a list are indexed starting from 0, allowing you to access, modify, and manage sequences of data efficiently.',
        keyPoints: [
            'Lists are created using square brackets [].',
            'List items are ordered and changeable (mutable).',
            'Lists can contain items of different data types (e.g., integers, strings, floats).'
        ],
        hasEditor: true,
        starterCode: 'my_list = [42, "apple", 3.14]\nprint(my_list[0])\nprint(my_list[1])\nprint(my_list[2])',
        expectedOutput: '42\napple\n3.14',
        animationType: 'list-animation'
    },
    {
        id: 'py-m7-l1b',
        title: 'Python List Methods',
        slug: 'python-list-methods',
        explanation: 'Lists in Python come with several built-in methods that allow you to modify them in-place. Methods like `append()`, `insert()`, `pop()`, and `remove()` alter the original list directly without creating a new one.',
        keyPoints: [
            '.append(value): Adds a single element to the end of the list.',
            '.insert(index, value): Inserts an element at a specified position, shifting other elements to the right.',
            '.pop([index]): Removes and returns the element at the specified index. If no index is provided, it removes and returns the last item.',
            '.remove(value): Searches the list and removes the first occurrence of the specified value.'
        ],
        hasEditor: true,
        starterCode: 'nums = [10, 20]\nnums.append(30)\nnums.insert(1, 15)\nnums.pop()\nnums.remove(15)\nprint(nums)',
        expectedOutput: '[10, 20]',
        animationType: 'list-methods-animation'
    },
    {
        id: 'py-m7-l2',
        title: 'Introduction to Tuples',
        slug: 'introduction-to-tuples',
        explanation: 'A tuple in Python is an ordered collection of items similar to a list, but it is immutable. This means once a tuple is created, its elements cannot be changed, added, or removed. Tuples are generally faster than lists and serve to protect data from accidental modification.',
        keyPoints: [
            'Tuples are created using parentheses ().',
            'Tuple items are ordered and unchangeable (immutable).',
            'Tuples can contain items of different data types.'
        ],
        hasEditor: true,
        starterCode: 'my_tuple = (10, "hello", 3.14)\nprint(my_tuple[0])\n# my_tuple[0] = 99 # Uncommenting this line causes a TypeError',
        expectedOutput: '10',
        animationType: 'tuple-animation'
    },
    {
        id: 'py-m7-l2b',
        title: 'Python Tuple Methods',
        slug: 'python-tuple-methods',
        explanation: 'Because tuples in Python are immutable (meaning they cannot be changed after creation), they lack the extensive modification methods that lists have, such as `append()`, `remove()`, or `insert()`. Python provides only two built-in methods for tuples, strictly designed for searching: `count()` and `index()`.',
        keyPoints: [
            '.count(value): Searches the tuple and returns the number of times a specified value appears.',
            '.index(value): Finds the first occurrence of the specified value and returns its index position.',
            'Using methods that modify an object (like .append) will raise an AttributeError on a tuple.'
        ],
        hasEditor: true,
        starterCode: 'nums = (10, 20, 10, 30)\nprint("Count of 10:", nums.count(10))\nprint("Index of 30:", nums.index(30))\n# nums.append(40) # Uncommenting this line causes an AttributeError',
        expectedOutput: 'Count of 10: 2\nIndex of 30: 3',
        animationType: 'tuple-methods-animation'
    },
    {
        id: 'py-m7-l3',
        title: 'Introduction to Sets',
        slug: 'introduction-to-sets',
        explanation: 'A set in Python is an unordered collection of unique elements. Sets automatically remove duplicate values and do not record element position or order of insertion. You cannot access items in a set using an index.',
        keyPoints: [
            'Sets are created using curly braces {}.',
            'Sets automatically remove duplicates.',
            'Elements in a set are unordered, meaning you cannot use index numbers (like my_set[0]) to access them.'
        ],
        hasEditor: true,
        starterCode: 'my_set = {42, "apple", 42}\nprint(my_set)\n# print(my_set[0]) # Uncommenting this line causes a TypeError',
        expectedOutput: "{42, 'apple'}",
        animationType: 'set-animation'
    },
    {
        id: 'py-m7-l3b',
        title: 'Python Set Methods',
        slug: 'python-set-methods',
        explanation: 'Because sets are unordered pools of data, methods that modify them do not rely on indices. You can add or remove elements, but remember that sets strictly enforce uniqueness, so intentionally adding a duplicate value will have no effect. Some of the most common set methods are `add()`, `remove()`, and `clear()`.',
        keyPoints: [
            '.add(value): Drops a new element anywhere into the pool. If the value already exists, no change occurs.',
            '.remove(value): Searches the pool and deletes the exact value. Raises a KeyError if the item does not exist.',
            '.clear(): Instantly empties the entire set, removing all elements at once.'
        ],
        hasEditor: true,
        starterCode: 'my_set = {10, 20}\nmy_set.add(30)\nmy_set.add(10) # Duplicate, won\'t be added\nmy_set.remove(20)\nprint("Modified set:", my_set)\nmy_set.clear()\nprint("After clear:", my_set)',
        expectedOutput: 'Modified set: {10, 30}\nAfter clear: set()',
        animationType: 'set-methods-animation'
    },
    {
        id: 'py-m7-l4',
        title: 'Introduction to Dictionaries',
        slug: 'introduction-to-dictionaries',
        explanation: 'A dictionary in Python is a mutable, ordered (as of Python 3.7) collection of key-value pairs. Instead of using numerical indices (like 0, 1, 2) to access elements like lists do, dictionaries use unique "keys" to map to specific "values". This makes retrieving, adding, and modifying data incredibly fast.',
        keyPoints: [
            'Dictionaries are created using curly braces {} containing key: value pairs.',
            'Access elements using their unique key inside square brackets (e.g., my_dict["name"]).',
            'Dictionaries are mutable; you can update values by re-assigning them to an existing key (e.g., my_dict["age"] = 26).'
        ],
        hasEditor: true,
        starterCode: 'my_dict = {"name": "Bob", "age": 25}\nprint(my_dict["name"])\nmy_dict["age"] = 26\nprint(my_dict["age"])',
        expectedOutput: "Bob\n26",
        animationType: 'dict-animation'
    },
    {
        id: 'py-m7-l4b',
        title: 'Python Dictionary Methods',
        slug: 'python-dictionary-methods',
        explanation: 'Dictionaries come with robust methods to safely modify and access key-value pairs without directly relying on bracket notation `[]` which could crash your program if a key is missing. Key methods include `.update()`, `.get()`, `.pop()`, and `.clear()`.',
        keyPoints: [
            '.update({key: value}): Merges new key-value pairs in. Useful for adding new data or overriding existing values.',
            '.get(key, [default]): Safely retrieves a value for a key. If the key is missing, it returns `None` (or a specified default) rather than crashing.',
            '.pop(key): Extacts and returns the value of a specific key, deleting the key-value pair from the dictionary.',
            '.clear(): Instantly removes all key-value mappings, resulting in an empty dictionary `{}`.'
        ],
        hasEditor: true,
        starterCode: 'student = {"name": "Alice"}\nstudent.update({"age": 20})\nprint("Age:", student.get("age"))\nprint("Grade:", student.get("grade", "Not set"))\nstudent.pop("name")\nprint("After pop:", student)',
        expectedOutput: "Age: 20\nGrade: Not set\nAfter pop: {'age': 20}",
        animationType: 'dict-methods-animation'
    }
];
const PYTHON_MODULE7 = {
    id: 'py-m7',
    title: MODULE_TITLE,
    priority: 7,
    topics: module7Lessons
};
// Merge Telugu content
PYTHON_MODULE7.topics = PYTHON_MODULE7.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module7Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module8_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module8Telugu",
    ()=>module8Telugu
]);
const module8Telugu = {
    'py-m8-l1': {
        explanation: 'Function ante oka reusable block of code, adi exactly oka specific task chestundi. Functions tho mee program ni chinna chinna modular pieces ga break cheyochu, so code repeat avvadu mariyu chadavadam easy avtundi. def keyword tho define chesi, parentheses () tho call chestaru.',
        keyPoints: [
            'Functions ni `def` keyword tho define chestaru.',
            'Function lopala code parentheses () tho call cheste thappa run avvadu.',
            'Functions code ni vaati own local scope lo isolate chestaayi, so mee program lo accidental side-effects raavu.'
        ]
    },
    'py-m8-l2': {
        explanation: 'Parameters ante function definition lopala unna placeholder variables — avi data kosam wait chestaayi. Arguments ante function call chesappudu meeru pass chese actual values. Different arguments pass cheste same function different results istundi.',
        keyPoints: [
            'Parameters ante function definition lo parentheses lopala unna variables.',
            'Arguments ante function call chesappudu actual data provide chese values.',
            'Different arguments pass cheste same function different results produce chestundi.'
        ]
    },
    'py-m8-l3': {
        explanation: '`return` keyword function execution result ni back caller ki send cheyadaaniki use chestaru. Idi function execution ni immediately stop chestundi kuda. return tarvata unna code run avvadu. Meeru explicitly return use cheyakapothe, Python automatically `None` return chestundi.',
        keyPoints: [
            '`return` data ni local function scope nundi back global script ki pass chestundi.',
            '`return` statement execute ayinappudu function running immediately stop avtundi. Same block lo return tarvata unna code execute avvadu.',
            'Meeru explicitly `return` use cheyakapothe, Python functions `None` return chestaayi.'
        ]
    },
    'py-m8-l4': {
        explanation: 'Python functions lo arguments pass cheyadam lo chala flexibility undi. Parameters ki default values define cheyochu, mariyu keyword arguments tho parameter names based ga data out of order pass cheyochu. Default values ante oka safety fallback — argument ivvakapothe default value use avtundi.',
        keyPoints: [
            'Default arguments parameter list lo `=` assignment tho define chestaru.',
            'Aa parameter ki argument ivvakapothe default value execute avtundi.',
            'Keyword arguments tho parameter name explicitly cheppi (`name="value"`) data pass cheyochu, position matter avvadu.'
        ]
    },
    'py-m8-l5': {
        explanation: 'Function lopala create chesina variables aa function yokka local scope ki belong avtaayi — avi aa function lopala matrame use cheyochu. Function bayata create chesina variables global scope ki belong avtaayi — avi ekkada ayina use cheyochu. Idi "One-Way Glass" rule — function lopala code bayata global variables chudagaladu, kaani global script function lopala chudaledu.',
        keyPoints: [
            'Global Scope: Function bayata define chesina variables global — ekkada nundi ayina access cheyochu.',
            'Local Scope: Function lopala define chesina variables local — function end ayinappudu destroy avtaayi.',
            '"One-Way Glass" Rule: Function lopala code global variables chadavagaladu, kaani global script local function scope lopala chudaledu.'
        ]
    },
    'py-m8-l6': {
        explanation: 'Konni saarlu function ki exact ga enni arguments vastayo teliyadu. Python `*args` mariyu `**kwargs` tho arbitrary number of arguments handle cheyyanistundi. `*args` extra positional arguments anni oka tuple lo pack chestundi, `**kwargs` extra keyword arguments anni oka dictionary lo pack chestundi.',
        keyPoints: [
            '`*args` extra positional arguments ni oka tuple lo collect chestundi. (`*` important, `args` ane peru convention matrame).',
            '`**kwargs` extra keyword arguments ni oka dictionary lo collect chestundi. (`**` important, `kwargs` ane peru convention matrame).',
            'Rendu kalisi use chesappudu order strictly ila undali: standard arguments, tarvata `*args`, tarvata `**kwargs`.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module8.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE8",
    ()=>PYTHON_MODULE8,
    "PYTHON_MODULE8_GOAL",
    ()=>PYTHON_MODULE8_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module8_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 8: Functions';
const PYTHON_MODULE8_GOAL = 'Understand how to create, use, and manage reusable blocks of code using Python functions.';
const module8Lessons = [
    {
        id: 'py-m8-l1',
        title: 'Introduction to Functions',
        slug: 'introduction-to-functions',
        explanation: 'A function is a reusable block of code that performs exactly one specific task. Functions allow you to break your program into smaller, modular chunks, reducing repetition and making your code easier to read and maintain.',
        keyPoints: [
            'Functions are defined using the `def` keyword.',
            'Code inside a function does not execute until the function is "called" using parentheses ().',
            'Functions isolate code within their own local scope, protecting the rest of your program from accidental side-effects.'
        ],
        hasEditor: true,
        starterCode: 'def greet():\n    print("Hello, Functions!")\n\ngreet()',
        expectedOutput: 'Hello, Functions!',
        animationType: 'function-animation'
    },
    {
        id: 'py-m8-l2',
        title: 'Function Parameters & Arguments',
        slug: 'function-parameters-arguments',
        explanation: 'Parameters act as placeholders inside a function definition, waiting for data. Arguments are the actual values passed into the function when it is called.',
        keyPoints: [
            'Parameters are variables listed inside the parentheses in the function definition.',
            'Arguments are passed into the function when it is called to provide the actual data.',
            'Passing different arguments allows the same function to produce different results contextually.'
        ],
        hasEditor: true,
        starterCode: 'def greet(name):\n    print("Hi " + name)\n\ngreet("Alice")\ngreet("Bob")',
        expectedOutput: 'Hi Alice\nHi Bob',
        animationType: 'function-parameters-animation'
    },
    {
        id: 'py-m8-l3',
        title: 'The Return Statement',
        slug: 'the-return-statement',
        explanation: 'The `return` keyword is used to send the result of a function\'s execution back to the place where it was called. It also terminates the execution of the function immediately.',
        keyPoints: [
            '`return` passes data from a local function scope back to the global script.',
            'When a `return` statement is executed, the function stops running immediately. Any code after a `return` statement in the same block will not be executed.',
            'If you don\'t explicitly use a `return` statement, Python functions implicitly return `None`.'
        ],
        hasEditor: true,
        starterCode: 'def add(a, b):\n    return a + b\n\nresult = add(5, 3)\nprint(result)',
        expectedOutput: '8',
        animationType: 'return-statement-animation'
    },
    {
        id: 'py-m8-l4',
        title: 'Default & Keyword Arguments',
        slug: 'default-keyword-arguments',
        explanation: 'Python functions offer flexibility in how arguments are passed. You can define default values for parameters, and use keyword arguments to pass data out of order based on parameter names.',
        keyPoints: [
            'Default arguments use the `=` assignment in the parameter list.',
            'Default arguments execute when no argument is provided for that parameter.',
            'Keyword arguments allow passing arguments by explicitly naming the parameter (`name="value"`), entirely ignoring position.'
        ],
        hasEditor: true,
        starterCode: 'def profile(name="N/A", age=0):\n    print(name, age)\n\nprofile("Alice", 25)\nprofile()\nprofile(age=99, name="Bob")',
        expectedOutput: 'Alice 25\nN/A 0\nBob 99',
        animationType: 'keyword-arguments-animation'
    },
    {
        id: 'py-m8-l5',
        title: 'Local vs Global Scope',
        slug: 'local-vs-global-scope',
        explanation: 'Variables created inside a function belong to the local scope of that function, and can only be used inside that function. Variables created outside of a function belong to the global scope, and can be used by anyone, both inside and outside of functions.',
        keyPoints: [
            'Global Scope: Variables defined outside any function are global and accessible anywhere.',
            'Local Scope: Variables defined inside a function are local to that function and are destroyed when the function finishes execution.',
            'The "One-Way Glass" Rule: Code inside a function can see and read global variables, but the global script cannot see inside a local function\'s scope.'
        ],
        hasEditor: true,
        starterCode: 'msg = "Hello" # Global\n\ndef greet():\n    name = "Alice" # Local\n    print(msg, name)\n\ngreet()\nprint(name) # This will cause an error',
        expectedOutput: 'Hello Alice\nNameError: name \'name\' is not defined',
        animationType: 'scope-animation'
    },
    {
        id: 'py-m8-l6',
        title: '*args and **kwargs',
        slug: 'args-and-kwargs',
        explanation: 'Sometimes you won\'t know exactly how many arguments will be passed into a function. Python allows you to handle an arbitrary number of arguments using `*args` and `**kwargs`.',
        keyPoints: [
            '`*args` collects any number of extra positional arguments into a tuple. (The `*` is what matters, `args` is just convention).',
            '`**kwargs` collects any number of extra keyword arguments into a dictionary. (The `**` is what matters, `kwargs` is just convention).',
            'When creating a function that accepts both, the order must strictly be: standard arguments, then `*args`, then `**kwargs`.'
        ],
        hasEditor: true,
        starterCode: 'def make_smoothie(*args):\n    print("Ingredients:", args)\n\nmake_smoothie("Apple", "Banana", "Kiwi")\n\ndef build_profile(**kwargs):\n    print("Profile:", kwargs)\n\nbuild_profile(name="Alice", age=25, city="NY")',
        expectedOutput: 'Ingredients: (\'Apple\', \'Banana\', \'Kiwi\')\nProfile: {\'name\': \'Alice\', \'age\': 25, \'city\': \'NY\'}',
        animationType: 'kwargs-animation'
    }
];
const PYTHON_MODULE8 = {
    id: 'py-m8',
    title: MODULE_TITLE,
    priority: 8,
    topics: module8Lessons
};
PYTHON_MODULE8.topics = PYTHON_MODULE8.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module8Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/data/data_module9_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module9Telugu",
    ()=>module9Telugu
]);
const module9Telugu = {
    'py-m9-l1': {
        explanation: 'Class ante objects create cheyadaaniki oka blueprint leda template. Idi oka set of attributes (data) mariyu methods (behavior) define chestundi — aa class nundi create chesina objects ki avi untaayi. Classes tho real-world concepts ni mee code lo model cheyochu.',
        keyPoints: [
            'Class ni `class` keyword tho define chestaru, class name PascalCase lo raastaru.',
            'Class body lo method definitions mariyu optionally class-level attributes untaayi.',
            'Class daanikantha matrame em cheyadu — meeru daaninundi object (instance) create chesthe thappa.'
        ]
    },
    'py-m9-l2': {
        explanation: 'Object ante oka class nundi create chesina specific instance. Class blueprint ayite, object aa blueprint tho build chesina real thing. Prathi object ki class define chesina data yokka own copy untundi.',
        keyPoints: [
            'Object create cheyadaaniki class name ni parentheses tho call chestaru, function call laaga: `MyClass()`.',
            'Prathi object unique instance — same class nundi create chesina multiple objects okadaniki okadu independent.',
            'Object yokka type verify cheyadaaniki `type()` leda `isinstance()` use cheyochu.'
        ]
    },
    'py-m9-l3': {
        explanation: '`__init__` method oka special method — meeru new object create chesina prathi saari Python automatically danni call chestundi. Idi object yokka attributes ni starting values tho initialize cheyadaaniki use chestaru. Danni mee new object kosam "setup routine" anukondhi.',
        keyPoints: [
            '`__init__` object create chesappudu automatically call avtundi — meeru directly call cheyaru.',
            '`__init__` yokka first parameter always `self`, adi new object ni refer chestundi.',
            'Object creation lo pass chesina arguments (example: `Dog("Rex")`) `self` tarvata `__init__` ki forward avtaayi.'
        ]
    },
    'py-m9-l4': {
        explanation: 'Instance variables ante oka specific object ki belong ayye attributes. Class nundi create chesina prathi object ki instance variables yokka own independent copy untundi. Oka object data change cheste inkoka object ki em avvadu.',
        keyPoints: [
            'Instance variables ni methods lopala (usually `__init__` lo) `self.variable_name` ki assign chesi create chestaru.',
            'Prathi object own values store chestundi — avi completely independent.',
            'Instance variables access cheyadaaniki dot notation use chestaru: `object.variable_name`.'
        ]
    },
    'py-m9-l5': {
        explanation: 'Methods ante class lopala define chesina functions. Avi aa class objects cheyagalige behaviors describe chestaayi. Methods `self` parameter through object yokka instance variables access chesi modify cheyochu.',
        keyPoints: [
            'Methods ni class body lo `def` tho define chestaru, regular functions laagane.',
            'Prathi method yokka first parameter `self` — adi calling object data ki method ki access istundi.',
            'Method call cheyadaaniki dot notation use chestaru: `object.method_name()`.'
        ]
    },
    'py-m9-l6': {
        explanation: '`self` parameter ante current instance ki oka reference. Method ki ee object data read cheyali leda write cheyali ani teliyajeyadaaniki self use chestaru. Python self ni automatically pass chestundi — meeru first parameter ga include cheyyali anthey.',
        keyPoints: [
            '`self` oka keyword kaadu — idi naming convention. Technically inka edi ayina pettukkovachu, kaani `self` universally use chestaru.',
            'Meeru `obj.method()` call chesappudu, Python danni `ClassName.method(obj)` ga convert chestundi behind the scenes.',
            '`self` valla prathi object daaniki own state separate ga unchukogaladu.'
        ]
    },
    'py-m9-l7': {
        explanation: 'Ippudu meeku classes, objects, __init__, instance variables, methods, mariyu self anni ardam ayyaayi — ivi anni kalisi oka complete, realistic example lo ela work chestayo chuddam.',
        keyPoints: [
            'Class data (instance variables) mariyu behavior (methods) rendu ni oka single unit lo encapsulate chestundi.',
            'Same class nundi create chesina objects same structure share chestaayi kaani independent data hold chestaayi.',
            'Ee pattern — related data mariyu behavior group cheyadam — Object-Oriented Programming (OOP) ki foundation.'
        ]
    }
};
}),
"[project]/studytheskill-next/src/courses/python/data/data_module9.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_MODULE9",
    ()=>PYTHON_MODULE9,
    "PYTHON_MODULE9_GOAL",
    ()=>PYTHON_MODULE9_GOAL
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module9_telugu.ts [app-ssr] (ecmascript)");
;
const MODULE_TITLE = 'Module 9: Classes & Objects';
const PYTHON_MODULE9_GOAL = 'Understand how Python uses classes as blueprints to create objects, and how objects store data and behavior together.';
const module9Lessons = [
    {
        id: 'py-m9-l1',
        title: 'What is a Class?',
        slug: 'what-is-a-class',
        explanation: 'A class is a blueprint or template for creating objects. It defines a set of attributes (data) and methods (behavior) that the objects created from the class will have. Classes let you model real-world concepts in your code.',
        keyPoints: [
            'A class is defined using the `class` keyword followed by the class name (conventionally in PascalCase).',
            'A class body contains method definitions and optionally class-level attributes.',
            'A class by itself does nothing until you create an object (instance) from it.'
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    sound = "Woof"\n\nprint(Dog)\nprint(type(Dog))',
        expectedOutput: "<class '__main__.Dog'>\n<class 'type'>",
        animationType: 'class-blueprint-animation'
    },
    {
        id: 'py-m9-l2',
        title: 'What is an Object?',
        slug: 'what-is-an-object',
        explanation: 'An object is a specific instance created from a class. While a class is the blueprint, an object is a real thing built from that blueprint. Each object has its own copy of the data defined by the class.',
        keyPoints: [
            'An object is created by calling the class name with parentheses, like calling a function: `MyClass()`.',
            'Each object is a unique instance — multiple objects from the same class are independent of each other.',
            'You can verify an object\'s type using `type()` or `isinstance()`.'
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    sound = "Woof"\n\nmy_dog = Dog()\nyour_dog = Dog()\n\nprint(type(my_dog))\nprint(my_dog is your_dog)',
        expectedOutput: "<class '__main__.Dog'>\nFalse",
        animationType: 'object-creation-animation'
    },
    {
        id: 'py-m9-l3',
        title: 'The __init__ Constructor',
        slug: 'init-constructor',
        explanation: 'The `__init__` method is a special method that Python automatically calls every time you create a new object. It is used to initialize the object\'s attributes with starting values. Think of it as the "setup routine" for your new object.',
        keyPoints: [
            '`__init__` is called automatically when you create an object — you never call it directly.',
            'The first parameter of `__init__` is always `self`, which refers to the new object being created.',
            'Arguments passed during object creation (e.g., `Dog("Rex")`) are forwarded to `__init__` after `self`.'
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    def __init__(self, name, age):\n        self.name = name\n        self.age = age\n\nmy_dog = Dog("Rex", 3)\nprint(my_dog.name)\nprint(my_dog.age)',
        expectedOutput: 'Rex\n3',
        animationType: 'init-constructor-animation'
    },
    {
        id: 'py-m9-l4',
        title: 'Instance Variables',
        slug: 'instance-variables',
        explanation: 'Instance variables are attributes that belong to a specific object. Each object created from a class gets its own independent copy of instance variables. Changing one object\'s data does not affect another.',
        keyPoints: [
            'Instance variables are created by assigning to `self.variable_name` inside methods (usually `__init__`).',
            'Each object stores its own values — they are completely independent.',
            'Access instance variables using dot notation: `object.variable_name`.'
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n        self.tricks = []\n\na = Dog("Rex")\nb = Dog("Buddy")\na.tricks.append("roll over")\n\nprint(a.name, a.tricks)\nprint(b.name, b.tricks)',
        expectedOutput: "Rex ['roll over']\nBuddy []",
        animationType: 'instance-variables-animation'
    },
    {
        id: 'py-m9-l5',
        title: 'Methods',
        slug: 'methods',
        explanation: 'Methods are functions defined inside a class. They describe the behaviors that objects of that class can perform. Methods can access and modify the object\'s instance variables through the `self` parameter.',
        keyPoints: [
            'Methods are defined with `def` inside the class body, just like regular functions.',
            'The first parameter of every method is `self`, which gives the method access to the calling object\'s data.',
            'You call a method using dot notation: `object.method_name()`.'
        ],
        hasEditor: true,
        starterCode: 'class Dog:\n    def __init__(self, name):\n        self.name = name\n\n    def bark(self):\n        print(self.name + " says Woof!")\n\n    def rename(self, new_name):\n        self.name = new_name\n\nmy_dog = Dog("Rex")\nmy_dog.bark()\nmy_dog.rename("Max")\nmy_dog.bark()',
        expectedOutput: 'Rex says Woof!\nMax says Woof!',
        animationType: 'methods-animation'
    },
    {
        id: 'py-m9-l6',
        title: 'The self Keyword',
        slug: 'the-self-keyword',
        explanation: 'The `self` parameter is a reference to the current instance of the class. It is how a method knows which object\'s data to read or write. Python passes `self` automatically — you just need to include it as the first parameter.',
        keyPoints: [
            '`self` is not a keyword — it is a naming convention. You could technically name it anything, but `self` is universally used.',
            'When you call `obj.method()`, Python translates it to `ClassName.method(obj)` behind the scenes.',
            '`self` lets each object keep its own state separate from every other object.'
        ],
        hasEditor: true,
        starterCode: 'class Counter:\n    def __init__(self):\n        self.count = 0\n\n    def increment(self):\n        self.count += 1\n        return self.count\n\nc1 = Counter()\nc2 = Counter()\nprint(c1.increment())\nprint(c1.increment())\nprint(c2.increment())',
        expectedOutput: '1\n2\n1',
        animationType: 'self-keyword-animation'
    },
    {
        id: 'py-m9-l7',
        title: 'Putting It All Together',
        slug: 'classes-full-example',
        explanation: 'Now that you understand classes, objects, __init__, instance variables, methods, and self, let\'s see how they all work together in a complete, realistic example.',
        keyPoints: [
            'A class encapsulates both data (instance variables) and behavior (methods) into a single unit.',
            'Objects created from the same class share the same structure but hold independent data.',
            'This pattern — grouping related data and behavior — is the foundation of Object-Oriented Programming (OOP).'
        ],
        hasEditor: true,
        starterCode: 'class BankAccount:\n    def __init__(self, owner, balance=0):\n        self.owner = owner\n        self.balance = balance\n\n    def deposit(self, amount):\n        self.balance += amount\n        print(f"Deposited {amount}")\n\n    def get_balance(self):\n        return self.balance\n\nacc = BankAccount("Alice", 100)\nacc.deposit(50)\nprint(acc.get_balance())',
        expectedOutput: 'Deposited 50\n150',
        animationType: 'class-full-example-animation'
    }
];
const PYTHON_MODULE9 = {
    id: 'py-m9',
    title: MODULE_TITLE,
    priority: 9,
    topics: module9Lessons
};
PYTHON_MODULE9.topics = PYTHON_MODULE9.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module9Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/python/sidebarMeta.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PYTHON_SIDEBAR_MODULES",
    ()=>PYTHON_SIDEBAR_MODULES
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module1.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module2.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module3.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module4.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module5.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module6.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module7.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module8.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/data/data_module9.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
const toSidebarTopic = (topic)=>({
        id: topic.id,
        title: topic.title,
        slug: topic.slug
    });
const PYTHON_SIDEBAR_MODULES = [
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE1"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE1"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE1"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE1"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE2"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE2"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE2"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE2"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE3"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE3"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE3"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE3"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE4"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE4"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE4"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE4"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE5"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE5"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE5"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE5"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE6"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE6"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE6"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE6"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE7"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE7"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE7"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE7"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE8"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE8"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE8"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE8"].topics.map(toSidebarTopic)
    },
    {
        id: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE9"].id,
        title: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE9"].title,
        priority: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE9"].priority,
        topics: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_MODULE9"].topics.map(toSidebarTopic)
    }
];
}),
"[project]/studytheskill-next/src/courses/python/config.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "pythonCourse",
    ()=>pythonCourse
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/sidebarMeta.ts [app-ssr] (ecmascript)");
;
const pythonCourse = {
    id: 'python',
    name: 'Python Visual Series',
    basePath: '/python-visual-series',
    color: '#3776AB',
    sidebarTitle: 'PYTHON VISUAL SERIES',
    modules: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$sidebarMeta$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PYTHON_SIDEBAR_MODULES"]
};
}),
"[project]/studytheskill-next/src/courses/registry.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COURSES",
    ()=>COURSES
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/config.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dsa/config.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/python/config.tsx [app-ssr] (ecmascript)");
;
;
;
const COURSES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dbmsCourse"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dsa$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["dsaCourse"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$python$2f$config$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["pythonCourse"]
];
}),
"[project]/studytheskill-next/src/page-components/LandingPage.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "default",
    ()=>LandingPage
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/dist/client/app-dir/link.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/next/navigation.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/registry.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/code.js [app-ssr] (ecmascript) <export default as Code>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/search.js [app-ssr] (ecmascript) <export default as Search>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/chevron-right.js [app-ssr] (ecmascript) <export default as ChevronRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/book-open.js [app-ssr] (ecmascript) <export default as BookOpen>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$languages$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Languages$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/languages.js [app-ssr] (ecmascript) <export default as Languages>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/zap.js [app-ssr] (ecmascript) <export default as Zap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2d$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MonitorPlay$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/monitor-play.js [app-ssr] (ecmascript) <export default as MonitorPlay>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/database.js [app-ssr] (ecmascript) <export default as Database>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$binary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Binary$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/binary.js [app-ssr] (ecmascript) <export default as Binary>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/arrow-right.js [app-ssr] (ecmascript) <export default as ArrowRight>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/graduation-cap.js [app-ssr] (ecmascript) <export default as GraduationCap>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/layers.js [app-ssr] (ecmascript) <export default as Layers>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/brain-circuit.js [app-ssr] (ecmascript) <export default as BrainCircuit>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/trophy.js [app-ssr] (ecmascript) <export default as Trophy>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/file-text.js [app-ssr] (ecmascript) <export default as FileText>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/cpu.js [app-ssr] (ecmascript) <export default as Cpu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/clock.js [app-ssr] (ecmascript) <export default as Clock>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/menu.js [app-ssr] (ecmascript) <export default as Menu>");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__ = __turbopack_context__.i("[project]/studytheskill-next/node_modules/lucide-react/dist/esm/icons/x.js [app-ssr] (ecmascript) <export default as X>");
'use client';
;
;
;
;
;
;
const MODULE_COLORS = [
    'bg-emerald-100',
    'bg-sky-100',
    'bg-amber-100',
    'bg-rose-100',
    'bg-violet-100',
    'bg-teal-100',
    'bg-orange-100',
    'bg-cyan-100',
    'bg-lime-100',
    'bg-pink-100'
];
function LandingPage() {
    const router = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRouter"])();
    const pathname = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$navigation$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["usePathname"])() ?? '/';
    const [searchQuery, setSearchQuery] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('');
    const [searchFocused, setSearchFocused] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [activeCourseTab, setActiveCourseTab] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])('dbms');
    const [menuOpen, setMenuOpen] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const allTopics = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        const topics = [];
        __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COURSES"].forEach((course)=>{
            course.modules.forEach((mod)=>{
                mod.topics.forEach((topic)=>{
                    topics.push({
                        title: topic.title,
                        slug: topic.slug || '',
                        courseName: course.name,
                        basePath: course.basePath,
                        moduleName: mod.title
                    });
                });
            });
        });
        return topics;
    }, []);
    const searchResults = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>{
        if (searchQuery.length < 2) return [];
        const q = searchQuery.toLowerCase();
        return allTopics.filter((t)=>t.title.toLowerCase().includes(q) || t.moduleName.toLowerCase().includes(q)).slice(0, 8);
    }, [
        searchQuery,
        allTopics
    ]);
    const activeCourse = __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COURSES"].find((c)=>c.id === activeCourseTab) || __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COURSES"][0];
    const [showBelowFold, setShowBelowFold] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const id = requestAnimationFrame(()=>setShowBelowFold(true));
        return ()=>cancelAnimationFrame(id);
    }, []);
    const handleSearch = (e)=>{
        e.preventDefault();
        if (searchResults.length > 0) {
            router.push(`${searchResults[0].basePath}/${searchResults[0].slug}`);
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-[#f8f9fa]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "sticky top-0 z-50",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
                        className: "bg-[#0b1a2b] backdrop-blur-md border-b border-white/15 text-white",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between h-[60px] max-w-5xl mx-auto px-6 sm:px-8",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/",
                                        className: "flex items-center gap-2 group",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-2 rounded-lg shadow-md group-hover:scale-110 transition-transform duration-300",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                                                    size: 28,
                                                    className: "text-white"
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 78,
                                                    columnNumber: 33
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 77,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-extrabold text-2xl tracking-wide hidden sm:block bg-gradient-to-r from-[#04AA6D] via-[#2ecc71] to-[#04AA6D] bg-clip-text text-transparent group-hover:from-[#00cba9] group-hover:to-[#5ce69a] transition-all duration-300 font-sans",
                                                children: "Study The Skill"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 80,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "font-extrabold text-2xl tracking-wide sm:hidden bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent font-sans",
                                                children: "STS"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 83,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 76,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>setMenuOpen(!menuOpen),
                                        className: "p-2 hover:bg-white/10 rounded-lg transition-colors",
                                        "aria-label": "Toggle menu",
                                        children: menuOpen ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$x$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__X$3e$__["X"], {
                                            size: 24
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 92,
                                            columnNumber: 41
                                        }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$menu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Menu$3e$__["Menu"], {
                                            size: 24
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 92,
                                            columnNumber: 59
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 87,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 75,
                                columnNumber: 21
                            }, this),
                            menuOpen && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute top-[60px] left-0 right-0 bg-[#0b1a2b] border-t border-white/5 shadow-2xl z-40",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "max-w-5xl mx-auto px-6 py-4 space-y-1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs font-bold uppercase tracking-wider text-slate-400 mb-3",
                                            children: "Available Courses"
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 100,
                                            columnNumber: 33
                                        }, this),
                                        __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COURSES"].map((course)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                href: course.basePath,
                                                onClick: ()=>setMenuOpen(false),
                                                className: "flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-white/5 transition-colors group",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "w-3 h-3 rounded-full shrink-0",
                                                        style: {
                                                            backgroundColor: course.color
                                                        }
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 108,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-sm font-bold text-white group-hover:text-[#2ecc71] transition-colors",
                                                        children: course.name
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 112,
                                                        columnNumber: 41
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                        size: 14,
                                                        className: "text-slate-500 ml-auto group-hover:translate-x-1 transition-transform"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 115,
                                                        columnNumber: 41
                                                    }, this)
                                                ]
                                            }, course.id, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 102,
                                                columnNumber: 37
                                            }, this))
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 99,
                                    columnNumber: 29
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 98,
                                columnNumber: 25
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 74,
                        columnNumber: 17
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "bg-[#0b1a2b] text-white overflow-x-auto whitespace-nowrap scrollbar-hide border-b border-white/15",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex px-2 max-w-5xl mx-auto",
                            children: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$registry$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["COURSES"].map((course)=>{
                                const isActive = pathname.startsWith(course.basePath);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                    href: course.basePath,
                                    className: "px-4 py-3 text-sm transition-colors font-bold block !text-white",
                                    style: {
                                        backgroundColor: isActive ? course.color : 'transparent'
                                    },
                                    onMouseEnter: (e)=>{
                                        if (!isActive) e.currentTarget.style.backgroundColor = course.color + '80';
                                    },
                                    onMouseLeave: (e)=>{
                                        if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                                    },
                                    children: course.name
                                }, course.id, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 129,
                                    columnNumber: 33
                                }, this);
                            })
                        }, void 0, false, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 125,
                            columnNumber: 21
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 124,
                        columnNumber: 17
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                lineNumber: 72,
                columnNumber: 13
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("main", {
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "bg-[#0b1a2b] text-white",
                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "relative overflow-hidden",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 opacity-[0.04]",
                                style: {
                                    backgroundImage: 'radial-gradient(#fff 1px, transparent 1px)',
                                    backgroundSize: '24px 24px'
                                }
                            }, void 0, false, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 155,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative max-w-4xl mx-auto text-center px-4 pt-16 pb-24 md:pt-24 md:pb-32",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                        className: "text-4xl sm:text-5xl md:text-7xl font-black tracking-tight mb-4",
                                        children: [
                                            "Learn ",
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "bg-gradient-to-r from-[#04AA6D] to-[#2ecc71] bg-clip-text text-transparent",
                                                children: "CS"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 158,
                                                columnNumber: 35
                                            }, this),
                                            " Visually"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 157,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-lg sm:text-xl text-green-300 font-semibold mb-8 max-w-2xl mx-auto",
                                        children: "Free interactive DBMS & DSA tutorials with hand-drawn visuals, step-by-step animations, and quizzes."
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 160,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                        onSubmit: handleSearch,
                                        className: "relative max-w-xl mx-auto mb-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                type: "text",
                                                value: searchQuery,
                                                onChange: (e)=>setSearchQuery(e.target.value),
                                                onFocus: ()=>setSearchFocused(true),
                                                onBlur: ()=>setTimeout(()=>setSearchFocused(false), 200),
                                                placeholder: "Search topics... e.g. Normalization, Linked Lists",
                                                className: "w-full px-5 py-3.5 pr-14 rounded-full bg-white text-slate-800 text-base outline-none shadow-lg border-2 border-transparent focus:border-[#04AA6D] transition-colors"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 166,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                type: "submit",
                                                "aria-label": "Search",
                                                className: "absolute right-1.5 top-1/2 -translate-y-1/2 bg-[#047857] hover:bg-[#065f46] text-white p-2.5 rounded-full transition-colors",
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$search$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Search$3e$__["Search"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 176,
                                                    columnNumber: 33
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 175,
                                                columnNumber: 29
                                            }, this),
                                            searchFocused && searchResults.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute top-full left-0 right-0 mt-2 bg-white rounded-xl shadow-2xl border border-slate-200 overflow-hidden z-50",
                                                children: searchResults.map((r, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: `${r.basePath}/${r.slug}`,
                                                        className: "flex items-center gap-3 px-4 py-3 hover:bg-slate-50 text-left transition-colors border-b border-slate-100 last:border-0",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: `text-[10px] font-bold px-2 py-0.5 rounded text-white ${r.courseName === 'DBMS' ? 'bg-[#047857]' : 'bg-[#c2410c]'}`,
                                                                children: r.courseName
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 187,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "min-w-0",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-sm font-semibold text-slate-800 truncate",
                                                                        children: r.title
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                        lineNumber: 191,
                                                                        columnNumber: 49
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "text-xs text-slate-400 truncate",
                                                                        children: r.moduleName
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                        lineNumber: 192,
                                                                        columnNumber: 49
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 190,
                                                                columnNumber: 45
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                                size: 14,
                                                                className: "text-slate-300 ml-auto shrink-0"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 194,
                                                                columnNumber: 45
                                                            }, this)
                                                        ]
                                                    }, i, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 182,
                                                        columnNumber: 41
                                                    }, this))
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 180,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 165,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                        href: "/dbms/what-is-dbms",
                                        className: "text-green-300 hover:text-white underline underline-offset-4 text-sm font-medium transition-colors",
                                        children: "Not sure where to begin? Start with DBMS Basics →"
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 201,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 156,
                                columnNumber: 21
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute bottom-0 left-0 right-0",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                                    viewBox: "0 0 1440 60",
                                    fill: "none",
                                    xmlns: "http://www.w3.org/2000/svg",
                                    className: "w-full",
                                    preserveAspectRatio: "none",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                        d: "M0 60L48 53.3C96 46.7 192 33.3 288 28.3C384 23.3 480 26.7 576 33.3C672 40 768 50 864 50C960 50 1056 40 1152 33.3C1248 26.7 1344 23.3 1392 21.7L1440 20V60H1392C1344 60 1248 60 1152 60C1056 60 960 60 864 60C768 60 672 60 576 60C480 60 384 60 288 60C192 60 96 60 48 60H0Z",
                                        fill: "#f0fdf9"
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 209,
                                        columnNumber: 29
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 208,
                                    columnNumber: 25
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 207,
                                columnNumber: 21
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 154,
                        columnNumber: 17
                    }, this)
                }, void 0, false, {
                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                    lineNumber: 153,
                    columnNumber: 13
                }, this)
            }, void 0, false, {
                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                lineNumber: 151,
                columnNumber: 13
            }, this),
            showBelowFold && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#f0fdf9] py-16 md:py-24",
                        style: {
                            contentVisibility: 'auto',
                            containIntrinsicSize: 'auto 700px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-7xl mx-auto px-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col lg:flex-row items-center gap-10 lg:gap-16",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 text-center lg:text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-block bg-[#047857] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider",
                                                children: "Course 1"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 222,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-3",
                                                children: "DBMS"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 225,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl text-slate-600 font-medium mb-2",
                                                children: "Database Management Systems"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 226,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-slate-500 mb-6 max-w-md mx-auto lg:mx-0",
                                                children: "Master ER diagrams, normalization (1NF–5NF), SQL, ACID properties, indexing, and more through interactive whiteboard animations."
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 227,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 text-sm text-slate-500 mb-8 justify-center lg:justify-start",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 231,
                                                                columnNumber: 75
                                                            }, this),
                                                            " 10 Modules"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 231,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-300",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 232,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 233,
                                                                columnNumber: 75
                                                            }, this),
                                                            " 26 Topics"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 233,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-300",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 234,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2d$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MonitorPlay$3e$__["MonitorPlay"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 235,
                                                                columnNumber: 75
                                                            }, this),
                                                            " Animations"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 235,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 230,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-3 justify-center lg:justify-start",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/dbms/what-is-dbms",
                                                        className: "px-6 py-3 bg-[#047857] hover:bg-[#065f46] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2",
                                                        children: [
                                                            "Start Learning ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 239,
                                                                columnNumber: 52
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 238,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/dbms/dbms-learning-roadmap",
                                                        className: "px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all",
                                                        children: "View Roadmap"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 241,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/dbms/revision",
                                                        className: "px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all",
                                                        children: "Flashcards"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 244,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 237,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 221,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 max-w-lg w-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-slate-800 px-4 py-2.5 flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-red-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 255,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-yellow-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 256,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-green-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 257,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 254,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-slate-400 ml-2 font-mono",
                                                            children: "Interactive Whiteboard"
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 259,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 253,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-center mb-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-sm font-bold text-slate-500 mb-1",
                                                                    children: "Legacy: File System Mode"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 263,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "text-xs text-slate-600",
                                                                    children: "Goal: Find 'Student: John' in the pile."
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 264,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 262,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-center justify-between gap-4",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex-1 bg-slate-50 rounded-xl p-4 border border-slate-200",
                                                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "grid grid-cols-4 gap-2",
                                                                        children: [
                                                                            ...Array(8)
                                                                        ].map((_, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                className: "flex flex-col items-center justify-center gap-0.5 w-10 h-12 bg-white rounded-md border border-slate-200 shadow-sm",
                                                                                children: [
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$file$2d$text$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__FileText$3e$__["FileText"], {
                                                                                        size: 18,
                                                                                        className: "text-slate-400",
                                                                                        strokeWidth: 2
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                        lineNumber: 271,
                                                                                        columnNumber: 57
                                                                                    }, this),
                                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                        className: "text-[9px] text-slate-400 font-medium",
                                                                                        children: i + 1
                                                                                    }, void 0, false, {
                                                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                        lineNumber: 272,
                                                                                        columnNumber: 57
                                                                                    }, this)
                                                                                ]
                                                                            }, i, true, {
                                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                lineNumber: 270,
                                                                                columnNumber: 53
                                                                            }, this))
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                        lineNumber: 268,
                                                                        columnNumber: 45
                                                                    }, this)
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 267,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "bg-emerald-50 border-2 border-emerald-200 rounded-lg overflow-hidden shadow-sm min-w-[100px]",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "bg-emerald-100/80 px-2 py-1.5 flex items-center justify-center gap-1.5",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$cpu$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Cpu$3e$__["Cpu"], {
                                                                                    size: 12,
                                                                                    className: "text-emerald-700"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                    lineNumber: 279,
                                                                                    columnNumber: 49
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                    className: "text-[10px] font-bold text-emerald-800 uppercase tracking-wide",
                                                                                    children: "System"
                                                                                }, void 0, false, {
                                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                    lineNumber: 280,
                                                                                    columnNumber: 49
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 278,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "p-2.5 space-y-2",
                                                                            children: [
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex items-center justify-between gap-2",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-[10px] text-emerald-700 font-medium",
                                                                                            children: "Status"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                            lineNumber: 284,
                                                                                            columnNumber: 53
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-[10px] font-bold text-amber-800 font-mono",
                                                                                            children: "IDLE"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                            lineNumber: 285,
                                                                                            columnNumber: 53
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                    lineNumber: 283,
                                                                                    columnNumber: 49
                                                                                }, this),
                                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                                    className: "flex items-center justify-between gap-2",
                                                                                    children: [
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$clock$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Clock$3e$__["Clock"], {
                                                                                            size: 10,
                                                                                            className: "text-emerald-600 shrink-0"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                            lineNumber: 288,
                                                                                            columnNumber: 53
                                                                                        }, this),
                                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                                            className: "text-[10px] font-mono text-emerald-700",
                                                                                            children: "0ms"
                                                                                        }, void 0, false, {
                                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                            lineNumber: 289,
                                                                                            columnNumber: 53
                                                                                        }, this)
                                                                                    ]
                                                                                }, void 0, true, {
                                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                                    lineNumber: 287,
                                                                                    columnNumber: 49
                                                                                }, this)
                                                                            ]
                                                                        }, void 0, true, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 282,
                                                                            columnNumber: 45
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 277,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 266,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-4 flex justify-center gap-3",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/dbms/what-is-dbms",
                                                                className: "px-4 py-2 bg-[#047857] text-white text-sm font-bold rounded-lg hover:bg-[#065f46] transition-colors",
                                                                children: "Try Interactive Demo →"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 295,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 294,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 261,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 252,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 251,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 220,
                                columnNumber: 21
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 219,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 218,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#fff7ed] py-16 md:py-24",
                        style: {
                            contentVisibility: 'auto',
                            containIntrinsicSize: 'auto 700px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-7xl mx-auto px-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex flex-col lg:flex-row-reverse items-center gap-10 lg:gap-16",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 text-center lg:text-left",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "inline-block bg-[#c2410c] text-white text-xs font-bold px-3 py-1 rounded-full mb-4 uppercase tracking-wider",
                                                children: "Course 2"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 311,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                                className: "text-5xl sm:text-6xl md:text-7xl font-black text-slate-900 mb-3",
                                                children: "DSA"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 314,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl text-slate-600 font-medium mb-2",
                                                children: "Data Structures & Algorithms"
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 315,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-slate-600 mb-6 max-w-md mx-auto lg:mx-0",
                                                children: "Visual guides to arrays, linked lists, stacks, queues, trees, hashing, and searching with interactive code visualizations and quizzes."
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 316,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 text-sm text-slate-600 mb-8 justify-center lg:justify-start",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 320,
                                                                columnNumber: 75
                                                            }, this),
                                                            " 9 Modules"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 320,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-300",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 321,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 322,
                                                                columnNumber: 75
                                                            }, this),
                                                            " 60 Topics"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 322,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-slate-300",
                                                        children: "•"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 323,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "flex items-center gap-1",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$binary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Binary$3e$__["Binary"], {
                                                                size: 14
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 324,
                                                                columnNumber: 75
                                                            }, this),
                                                            " Code Visuals"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 324,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 319,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex flex-wrap gap-3 justify-center lg:justify-start",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/dsa/module-1-time-space-complexity-1-time-complexity",
                                                        className: "px-6 py-3 bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold rounded-lg shadow-md hover:shadow-lg transition-all flex items-center gap-2",
                                                        children: [
                                                            "Start Learning ",
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$arrow$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ArrowRight$3e$__["ArrowRight"], {
                                                                size: 16
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 328,
                                                                columnNumber: 52
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 327,
                                                        columnNumber: 33
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                        href: "/dsa/roadmap-learning-path-learning-roadmap",
                                                        className: "px-6 py-3 bg-white hover:bg-slate-50 text-slate-700 font-bold rounded-lg border-2 border-slate-200 transition-all",
                                                        children: "View Roadmap"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 330,
                                                        columnNumber: 33
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 326,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 310,
                                        columnNumber: 25
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex-1 max-w-lg w-full",
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "bg-slate-800 px-4 py-2.5 flex items-center gap-2",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex gap-1.5",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-red-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 341,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-yellow-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 342,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "w-3 h-3 rounded-full bg-green-400"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 343,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 340,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-xs text-slate-400 ml-2 font-mono",
                                                            children: "Stack Visualization"
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 345,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 339,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "p-6",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-center font-bold text-lg text-slate-800 mb-4",
                                                            children: "Stack Data Structure"
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 348,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "flex items-end justify-center gap-8",
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-col items-center gap-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs font-bold text-green-800 mb-1",
                                                                            children: "PUSH(50)"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 352,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-24 h-9 bg-green-100 border-2 border-green-400 rounded flex items-center justify-center text-sm font-bold text-green-700",
                                                                            children: "50"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 353,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-green-500 text-lg",
                                                                            children: "↓"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 354,
                                                                            columnNumber: 45
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 351,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-col items-center gap-0.5",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white",
                                                                            children: "Element 40"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 357,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white",
                                                                            children: "Element 30"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 358,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-28 h-9 bg-teal-700 rounded flex items-center justify-center text-sm font-bold text-white",
                                                                            children: "Element 20"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 359,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-28 h-2 bg-slate-300 rounded-b mt-1"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 360,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-[10px] text-slate-600 mt-1",
                                                                            children: "LIFO: Last-In, First-Out"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 361,
                                                                            columnNumber: 45
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 356,
                                                                    columnNumber: 41
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                    className: "flex flex-col items-center gap-1",
                                                                    children: [
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-xs font-bold text-red-700 mb-1",
                                                                            children: "POP() → 40"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 364,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "w-24 h-9 bg-red-100 border-2 border-red-300 rounded flex items-center justify-center text-sm font-bold text-red-800",
                                                                            children: "40"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 365,
                                                                            columnNumber: 45
                                                                        }, this),
                                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                            className: "text-red-400 text-lg",
                                                                            children: "↑"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                            lineNumber: 366,
                                                                            columnNumber: 45
                                                                        }, this)
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                    lineNumber: 363,
                                                                    columnNumber: 41
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 349,
                                                            columnNumber: 37
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "mt-5 flex justify-center",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/dsa/module-5-stacks-1-intro-terms",
                                                                className: "px-4 py-2 bg-[#c2410c] text-white text-sm font-bold rounded-lg hover:bg-[#9a3412] transition-colors",
                                                                children: "Try Interactive Demo →"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 370,
                                                                columnNumber: 41
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 369,
                                                            columnNumber: 37
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 347,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 338,
                                            columnNumber: 29
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 337,
                                        columnNumber: 25
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 309,
                                columnNumber: 21
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 308,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 307,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-[#282A35] text-white py-16 md:py-20",
                        style: {
                            contentVisibility: 'auto',
                            containIntrinsicSize: 'auto 500px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-6xl mx-auto px-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-3xl md:text-4xl font-black text-center mb-3",
                                    children: "Why StudyTheSkill?"
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 384,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-slate-400 text-center mb-12 max-w-xl mx-auto",
                                    children: "Built for CS students who learn better with visuals, not just text."
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 385,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6",
                                    children: [
                                        {
                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$monitor$2d$play$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__MonitorPlay$3e$__["MonitorPlay"], {
                                                size: 28
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 389,
                                                columnNumber: 37
                                            }, this),
                                            color: 'from-emerald-500 to-teal-500',
                                            title: 'Interactive Whiteboard',
                                            desc: 'Step-by-step animations. Click "Next Action" to build concepts at your pace.'
                                        },
                                        {
                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$graduation$2d$cap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__GraduationCap$3e$__["GraduationCap"], {
                                                size: 28
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 390,
                                                columnNumber: 37
                                            }, this),
                                            color: 'from-amber-500 to-orange-500',
                                            title: 'Exam-Focused',
                                            desc: '"Critical Exam Angle" sections show exactly how topics appear in university exams.'
                                        },
                                        {
                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$languages$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Languages$3e$__["Languages"], {
                                                size: 28
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 391,
                                                columnNumber: 37
                                            }, this),
                                            color: 'from-blue-500 to-indigo-500',
                                            title: 'Telugu Support',
                                            desc: 'Romanized Telugu mode for understanding concepts in your native language.'
                                        },
                                        {
                                            icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$brain$2d$circuit$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BrainCircuit$3e$__["BrainCircuit"], {
                                                size: 28
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 392,
                                                columnNumber: 37
                                            }, this),
                                            color: 'from-pink-500 to-rose-500',
                                            title: 'Revision Hooks',
                                            desc: 'Memorable mnemonics like "DBMS = The Smart Librarian" for exam day recall.'
                                        }
                                    ].map((card, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 hover:border-white/20 hover:bg-white/10 transition-all group",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: `w-12 h-12 rounded-lg bg-gradient-to-br ${card.color} flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`,
                                                    children: card.icon
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 395,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-bold text-lg mb-2",
                                                    children: card.title
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 398,
                                                    columnNumber: 33
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-slate-400 leading-relaxed",
                                                    children: card.desc
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 399,
                                                    columnNumber: 33
                                                }, this)
                                            ]
                                        }, i, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 394,
                                            columnNumber: 29
                                        }, this))
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 387,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 383,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 382,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-16 md:py-20 bg-white",
                        style: {
                            contentVisibility: 'auto',
                            containIntrinsicSize: 'auto 800px'
                        },
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-6xl mx-auto px-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-3xl md:text-4xl font-black text-center text-slate-900 mb-3",
                                    children: "Explore All Topics"
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 409,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-slate-500 text-center mb-8",
                                    children: "Pick a module and start learning"
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 410,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex justify-center mb-10",
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "inline-flex bg-slate-100 rounded-lg p-1",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setActiveCourseTab('dbms'),
                                                className: `px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'dbms' ? 'bg-[#047857] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                                        size: 14,
                                                        className: "inline mr-1.5 -mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 419,
                                                        columnNumber: 33
                                                    }, this),
                                                    " DBMS"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 415,
                                                columnNumber: 29
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                onClick: ()=>setActiveCourseTab('dsa'),
                                                className: `px-6 py-2.5 rounded-md text-sm font-bold transition-all ${activeCourseTab === 'dsa' ? 'bg-[#c2410c] text-white shadow-md' : 'text-slate-600 hover:text-slate-900'}`,
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$binary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Binary$3e$__["Binary"], {
                                                        size: 14,
                                                        className: "inline mr-1.5 -mt-0.5"
                                                    }, void 0, false, {
                                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                        lineNumber: 425,
                                                        columnNumber: 33
                                                    }, this),
                                                    " DSA"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 421,
                                                columnNumber: 29
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 414,
                                        columnNumber: 25
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 413,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4",
                                    children: activeCourse.modules.filter((m)=>!m.title.toLowerCase().includes('roadmap')).map((mod, i)=>{
                                        const firstTopic = mod.topics[0];
                                        const colorClass = MODULE_COLORS[i % MODULE_COLORS.length];
                                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: `${activeCourse.basePath}/${firstTopic.slug}`,
                                            className: `${colorClass} rounded-xl p-5 border-2 border-transparent hover:border-slate-300 hover:shadow-lg transition-all group`,
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-start justify-between mb-3",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                            className: "font-black text-slate-800 text-lg leading-tight",
                                                            children: mod.title
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 444,
                                                            columnNumber: 45
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$chevron$2d$right$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__ChevronRight$3e$__["ChevronRight"], {
                                                            size: 18,
                                                            className: "text-slate-400 group-hover:translate-x-1 transition-transform mt-1 shrink-0"
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 445,
                                                            columnNumber: 45
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 443,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-xs text-slate-700 font-medium mb-3",
                                                    children: [
                                                        mod.topics.length,
                                                        " ",
                                                        mod.topics.length === 1 ? 'topic' : 'topics'
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 447,
                                                    columnNumber: 41
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap gap-1.5",
                                                    children: [
                                                        mod.topics.slice(0, 3).map((t)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-[11px] bg-white/70 text-slate-600 px-2 py-0.5 rounded-full",
                                                                children: t.title
                                                            }, t.id, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 452,
                                                                columnNumber: 49
                                                            }, this)),
                                                        mod.topics.length > 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "text-[11px] text-slate-600 px-2 py-0.5",
                                                            children: [
                                                                "+",
                                                                mod.topics.length - 3,
                                                                " more"
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 455,
                                                            columnNumber: 49
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 450,
                                                    columnNumber: 41
                                                }, this)
                                            ]
                                        }, mod.id, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 438,
                                            columnNumber: 37
                                        }, this);
                                    })
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 431,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 408,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 407,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "bg-slate-50 border-y border-slate-200 py-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-5xl mx-auto px-4",
                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 md:grid-cols-4 gap-6 text-center",
                                children: [
                                    {
                                        value: '87',
                                        label: 'Interactive Lessons',
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$book$2d$open$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__BookOpen$3e$__["BookOpen"], {
                                            size: 20,
                                            className: "text-emerald-500"
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 470,
                                            columnNumber: 80
                                        }, this)
                                    },
                                    {
                                        value: '19',
                                        label: 'Course Modules',
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$layers$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Layers$3e$__["Layers"], {
                                            size: 20,
                                            className: "text-blue-500"
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 471,
                                            columnNumber: 75
                                        }, this)
                                    },
                                    {
                                        value: '40+',
                                        label: 'Animations',
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$zap$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Zap$3e$__["Zap"], {
                                            size: 20,
                                            className: "text-amber-500"
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 472,
                                            columnNumber: 72
                                        }, this)
                                    },
                                    {
                                        value: '100%',
                                        label: 'Free Forever',
                                        icon: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$trophy$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Trophy$3e$__["Trophy"], {
                                            size: 20,
                                            className: "text-rose-500"
                                        }, void 0, false, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 473,
                                            columnNumber: 75
                                        }, this)
                                    }
                                ].map((stat, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col items-center",
                                        children: [
                                            stat.icon,
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-3xl md:text-4xl font-black text-slate-900 mt-2",
                                                children: stat.value
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 477,
                                                columnNumber: 33
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "text-sm text-slate-500 font-medium",
                                                children: stat.label
                                            }, void 0, false, {
                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                lineNumber: 478,
                                                columnNumber: 33
                                            }, this)
                                        ]
                                    }, i, true, {
                                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                        lineNumber: 475,
                                        columnNumber: 29
                                    }, this))
                            }, void 0, false, {
                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                lineNumber: 468,
                                columnNumber: 21
                            }, this)
                        }, void 0, false, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 467,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 466,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("section", {
                        className: "py-16 md:py-20 bg-white text-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-2xl mx-auto px-4",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                    className: "text-3xl md:text-4xl font-black text-slate-900 mb-4",
                                    children: "Ready to Start?"
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 488,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-slate-500 mb-8",
                                    children: "Pick a course and begin your journey. No sign-up required."
                                }, void 0, false, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 489,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col sm:flex-row gap-4 justify-center",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/dbms/what-is-dbms",
                                            className: "px-8 py-4 bg-[#047857] hover:bg-[#065f46] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$database$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Database$3e$__["Database"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 492,
                                                    columnNumber: 29
                                                }, this),
                                                " Start DBMS Course"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 491,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                            href: "/dsa/module-1-time-space-complexity-1-time-complexity",
                                            className: "px-8 py-4 bg-[#c2410c] hover:bg-[#9a3412] text-white font-bold rounded-xl shadow-lg hover:shadow-xl transition-all text-lg flex items-center justify-center gap-2",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$binary$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Binary$3e$__["Binary"], {
                                                    size: 20
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 495,
                                                    columnNumber: 29
                                                }, this),
                                                " Start DSA Course"
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 494,
                                            columnNumber: 25
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 490,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 487,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 486,
                        columnNumber: 13
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("footer", {
                        className: "bg-[#282A35] text-white",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "max-w-6xl mx-auto px-4 py-12",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mb-10",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex items-center gap-2 mb-4",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "bg-gradient-to-br from-[#04AA6D] to-[#028A58] p-1.5 rounded-lg",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$lucide$2d$react$2f$dist$2f$esm$2f$icons$2f$code$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__$3c$export__default__as__Code$3e$__["Code"], {
                                                                size: 18,
                                                                className: "text-white"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 508,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 507,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                            className: "font-bold text-lg",
                                                            children: "StudyTheSkill"
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 510,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 506,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                    className: "text-sm text-slate-400 leading-relaxed",
                                                    children: "Free, interactive CS learning platform. Master DBMS & DSA through visual animations and quizzes."
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 512,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 505,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-bold text-sm uppercase tracking-wider text-slate-300 mb-4",
                                                    children: "DBMS Topics"
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 515,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "space-y-2 text-sm text-slate-400",
                                                    children: [
                                                        {
                                                            t: 'What is DBMS?',
                                                            s: 'what-is-dbms'
                                                        },
                                                        {
                                                            t: 'Keys & ER Model',
                                                            s: 'primary-foreign-keys'
                                                        },
                                                        {
                                                            t: 'Normalization',
                                                            s: '1nf-atomicity'
                                                        },
                                                        {
                                                            t: 'ACID Properties',
                                                            s: 'acid-properties'
                                                        },
                                                        {
                                                            t: 'SQL Basics',
                                                            s: 'sql-select-where'
                                                        },
                                                        {
                                                            t: 'Joins',
                                                            s: 'joins-types'
                                                        }
                                                    ].map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/dbms/${link.s}`,
                                                                className: "hover:text-white transition-colors",
                                                                children: link.t
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 525,
                                                                columnNumber: 54
                                                            }, this)
                                                        }, link.s, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 525,
                                                            columnNumber: 37
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 516,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 514,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-bold text-sm uppercase tracking-wider text-slate-300 mb-4",
                                                    children: "DSA Topics"
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 530,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "space-y-2 text-sm text-slate-400",
                                                    children: [
                                                        {
                                                            t: 'Time Complexity',
                                                            s: 'module-1-time-space-complexity-1-time-complexity'
                                                        },
                                                        {
                                                            t: 'Arrays',
                                                            s: 'module-2-arrays-1-what-is-an-array'
                                                        },
                                                        {
                                                            t: 'Linked Lists',
                                                            s: 'module-4-linked-lists-1-introduction-node-structure'
                                                        },
                                                        {
                                                            t: 'Stacks',
                                                            s: 'module-5-stacks-1-intro-terms'
                                                        },
                                                        {
                                                            t: 'Trees & BST',
                                                            s: 'module-7-trees-1-intro-definition'
                                                        },
                                                        {
                                                            t: 'Hashing',
                                                            s: 'module-8-hashing-1-introduction'
                                                        }
                                                    ].map((link)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: `/dsa/${link.s}`,
                                                                className: "hover:text-white transition-colors",
                                                                children: link.t
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 540,
                                                                columnNumber: 54
                                                            }, this)
                                                        }, link.s, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 540,
                                                            columnNumber: 37
                                                        }, this))
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 531,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 529,
                                            columnNumber: 25
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                    className: "font-bold text-sm uppercase tracking-wider text-slate-300 mb-4",
                                                    children: "Resources"
                                                }, void 0, false, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 545,
                                                    columnNumber: 29
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ul", {
                                                    className: "space-y-2 text-sm text-slate-400",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/dbms/dbms-learning-roadmap",
                                                                className: "hover:text-white transition-colors",
                                                                children: "DBMS Roadmap"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 547,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 547,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/dsa/roadmap-learning-path-learning-roadmap",
                                                                className: "hover:text-white transition-colors",
                                                                children: "DSA Roadmap"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 548,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 548,
                                                            columnNumber: 33
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("li", {
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$client$2f$app$2d$dir$2f$link$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                                                                href: "/dbms/revision",
                                                                className: "hover:text-white transition-colors",
                                                                children: "Revision Flashcards"
                                                            }, void 0, false, {
                                                                fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                                lineNumber: 549,
                                                                columnNumber: 37
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                            lineNumber: 549,
                                                            columnNumber: 33
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                                    lineNumber: 546,
                                                    columnNumber: 29
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                            lineNumber: 544,
                                            columnNumber: 25
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 504,
                                    columnNumber: 21
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "border-t border-white/10 pt-6 text-center text-xs text-slate-400",
                                    children: [
                                        "© ",
                                        new Date().getFullYear(),
                                        " StudyTheSkill — Free CS Learning Platform. All rights reserved."
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                                    lineNumber: 553,
                                    columnNumber: 21
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                            lineNumber: 503,
                            columnNumber: 17
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
                        lineNumber: 502,
                        columnNumber: 13
                    }, this)
                ]
            }, void 0, true)
        ]
    }, void 0, true, {
        fileName: "[project]/studytheskill-next/src/page-components/LandingPage.tsx",
        lineNumber: 70,
        columnNumber: 9
    }, this);
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__86f20563._.js.map