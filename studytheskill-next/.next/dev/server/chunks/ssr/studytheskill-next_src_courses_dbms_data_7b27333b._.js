module.exports = [
"[project]/studytheskill-next/src/courses/dbms/data/data_module_roadmap.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "roadmapModule",
    ()=>roadmapModule
]);
const roadmapModule = {
    id: 'm0',
    title: 'Roadmap: Learning Path',
    priority: 1,
    topics: [
        {
            id: 't0-roadmap',
            title: 'DBMS Learning Roadmap',
            slug: 'dbms-learning-roadmap',
            definition: 'A visual roadmap of the complete DBMS (Database Management System) learning path. It shows how topics connect—from basics like data abstraction and SQL to advanced areas like normalization, indexing, and transactions.',
            why: 'Seeing the full path helps you plan your study order, spot dependencies, and understand how concepts build on each other.',
            example: 'Like a map of a city, this roadmap shows you where you are, what to learn next, and how DBMS basics lead to advanced topics.',
            belAngle: {
                questionStyle: 'What is the benefit of following a learning roadmap?',
                answer: 'It helps you see dependencies and learn topics in a logical order.',
                confusion: 'A roadmap is a guide, not a replacement for practice and revision.'
            },
            story: `**Your DBMS Journey Visualized**

This roadmap shows the complete path through Database Management Systems. Each node is a concept; the connections show how topics depend on and build upon each other.

**How to use it:**
- **Start at the centre:** Begin with core ideas (DBMS basics, data abstraction).
- **Follow the branches:** Left and right paths show different streams (e.g. SQL, normalization, transactions).
- **Track progress:** As you finish topics, you’ll see how they link to the next ones.
- **Plan ahead:** Use it to see what you need before tackling advanced material.

**Main paths:**
- **Fundamentals → Data models → SQL → Advanced SQL**
- **Normalization (1NF → 2NF → 3NF → BCNF → 4NF → 5NF)**
- **Transactions, ACID, indexing, and more**

Use this roadmap to navigate the DBMS course in a clear, structured way.`,
            revisionHook: 'A roadmap shows the path—you still have to walk it.',
            animationType: 'dbms_roadmap'
        }
    ]
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module1_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module1Telugu",
    ()=>module1Telugu
]);
const module1Telugu = {
    't1-0': {
        title: 'DBMS ante entante?',
        definition: 'Think cheyandi: DBMS ante mee data ki oka "Smart Librarian" lanti vadu. Files ni oka pedda kuppa laaga padeyakunda, ee software vati ni neat ga organize chesi, protect chesi, meeku kavalasinappudu correct ga istundi.',
        why: 'Idi lekunda, manam data ni simple text files lo save chese vallam. Problem enti ante? Adi oka pedda confusion! Data duplicate ayyedi, miss ayyedi, leda tappu ga save ayyedi. DBMS ee chaos ni strict rules tho fix chestundi.',
        example: 'Oka School Registry ni oohinchukondi. Adi just files ayite, iddaru teachers oke sari oka student marks update chestunte, okari data inkokaru overwrite chese pramadam undi. DBMS a conflict ni aputhundi.',
        story: `Deep ga veldam.
            
        DBMS kante mundu, computers **File Systems** (mee laptop lo folders laaga) vadevi. Oka bank File System vadithe, meeru money withdraw chesina prathi sari, oka program manual ga text file open chesi, mee balance chadivi, change chesi, save cheyalsi vachedi.
        
        Kani save chestunna *correct exact time* ki power pothe? File corrupt ayipovachu, mee money gayab ayipovachu!
        
        **DBMS** user ki mariyu data ki madhya untundi. Idi *motham* transaction jarigithe ne save chestundi, lekapothe *asalu* emi jaraganattu cancel chestundi (Deenine Atomicity antaru). Idi vandala mandini oke sari system crash avvakunda access cheyanistundi. Idi kevalam storage box kaadu; idi oka highly intelligent guard.`,
        revisionHook: 'DBMS = The Smart Librarian'
    },
    't1-1': {
        title: 'Data Abstraction & Independence',
        definition: 'Idi complex vishayalanu dachipette kala. System meeku simple interface (car dashboard laaga) chupistundi, kani lopala unna messy wires mariyu gears (engine) ni dachipettestundi.',
        why: 'Idi manaki freedom istundi! Manam lopala hard drives marchachu leda data ela store avtundo marchachu, kani bayata vadu apps ki emi ibbandi undadu.',
        example: 'Meeru car nadipetappudu, steering wheel (View Level) matrame vadutaru. Fuel injection (Physical Level) ela pani chestundo meeku teliyalsina avasaram ledu.',
        story: `Oka car drive chestunnatlu oohinchukondi.
        
        **View Level (Meeru):** Meeru steering wheel, pedals, mariyu speedometer chustaru. Engine ela pani chestundo meeku anavasaram; meeku just drive cheyadam kaval, anthe.
        
        **Logical Level (Mechanic):** Mechanic ki parts ela connect ayyayo telusu—engine transmission ki, adi wheels ki. Variki car yokka *structure* ardam avtundi.
        
        **Physical Level (Engineer):** Engineer ki metal yokka quality, fuel combustion temperature, mariyu hard drive lo bits ela store avtayo telusu.
        
        **Data Independence** ante meeru engine (Physical) ni marchina, steering wheel (View) ni marchalsina avasaram ledu. Meeru mobile app code ni rewrite cheyakunda database hard drive ni upgrade cheyachu!`,
        revisionHook: 'Physical = Hard Disk | Logical = Structure | View = User Access'
    },
    't1-2': {
        title: 'Schema vs Instance',
        definition: 'Schema ante Blueprint leda Plan—idi chala arudu ga marutundi. Instance ante aa particular time lo unna data snapshot—idi eppudu marutu untundi.',
        why: 'Illu kata mundu meeku oka solid plan (Schema) kavali, kani lopala unna vasthuvulu (Instance) roju marachu.',
        example: 'Oka classroom oohinchukondi. Khali benches mariyu "30 students max" ane rule Schema. Ippudu akkada kurchunna pillalu Instance.',
        story: `Illu kata mundu meeku oka solid plan (Schema) kavali, kani lopala unna vasthuvulu (Instance) roju marachu.
        
        **Schema** ante Blueprint. "Kitchen ikkada undali, bedroom akkada undali" ani cheptundi. Okasari illu kattaka, meeru roju kitchen ni marcharu kada. Schema anedi **static** (arudu ga marutundi).
        
        **Instance** ante lopala unna furniture mariyu manushulu. Ee roju sofa undachu; next week danini marchachu. Oka nimisham kitchen lo 5 members undachu; next nimisham khali ga undachu. Instance anedi **dynamic** (eppudu marutu untundi).
        
        Database lo, \`CREATE TABLE Student...\` anedi Schema. Ippudu unna student names list (rows) anedi Instance.`,
        revisionHook: 'Schema = Blueprint (Fixed) | Instance = Snapshot (Changing)'
    },
    't1-3': {
        title: 'Types of Databases',
        definition: 'Anni databases okela undavu. Konni strict ga mariyu organized ga untayi (Relational), inkonni flexible ga untayi (NoSQL).',
        why: 'Different jobs ki different tools kavali. Paper cut cheyadaniki hammer vadaru kada. Alage, manaki unna data ni batti database ni select chesukovali.',
        example: 'Relational: Phone book laantidi (Name, Number). NoSQL: Scrapbook laantidi (Photos, notes, stickers combined).',
        story: `Manaki inni rakalu enduku unnayi?
        
        **Relational (SQL)** databases oka Excel sheet leda filing cabinet laantivi. Pratidaniki oka place undali. Meeru student ki "Phone Number" add cheyali ante, *prathi* student row ki "Phone Number" column vastundi, vallaki phone lekapoyina sare. Banks ki idi chala manchidi endukante accuracy mukhyam.
        
        **NoSQL** databases oka scrapbook laantivi. Oka student ki photo pettachu. Inkokariki note rayachu. Inkoka student ki ticket stub antinchachu. Andariki oke structure undalsina avasaram ledu. Social media ki idi chala baguntundi, endukante akkada oka post lo text, inkokati lo video, inkoti lo location tag untayi.
        
        **Distributed** databases a scrapbook ni mukkalu chesi vere vere illallo (servers) dachipettadam laantidi. Oka illu kalipoyina, meeku vere daggara copies untayi!`,
        revisionHook: 'SQL = Tables/Rules | NoSQL = Flexible/Documents'
    },
    't1-4': {
        title: 'DBMS Architecture',
        definition: 'User database ki ela connect avtaro idi vivaristundi. Idi direct ga na? Leda madhyalo evaraina unnara?',
        why: 'Pedda systems ni organize cheyadaniki idi help avtundi. Simple app ki, meeru direct ga connect avvochu. Banking app ki, meeku security layers (middlemen) kavali.',
        example: '1-Tier: Intlo Vanta (Meeru + Kitchen). 2-Tier: Buffet (Meeru direct ga food tesukuntaru). 3-Tier: Restaurant (Meeru -> Waiter -> Kitchen).',
        story: `Manam **Restaurant Model** ni detail ga chuddam:
        
        **1-Tier (Cooking at Home):** Meeru user, mariyu kitchen (database) akkade undi. Meere vegetables cut chesukuntaru. Idi fast, kani meeru tappu chesthe, kitchen kalipotundi. (Example: MS Access mee PC lo vadadam).
        
        **2-Tier (Buffet):** Data ready ga untundi (server lo), kani meeru (client) velli direct ga tesukuntaru. Order cheyadam kante idi fast, kani restaurant ki portions meeda control takkuva untundi. Client daggara chala logic untundi. (Example: Old banking apps).
        
        **3-Tier (Fine Dining):** Meeru (Client) table daggara kurchuntaru. Meeru **Waiter (Application Server)** ki em kavalo cheptaru. Waiter **Kitchen (Database)** ki velli, ingredients unnayo ledo check chesi, vandi, techi istaru. Meeru stove ni asalu touch cheyaru. Security ki idi chala mukhyam—waiter meeru katti (knives) dongilinchakunda chustaru!`,
        revisionHook: '1-Tier = Local | 2-Tier = Direct | 3-Tier = Web/Secure'
    },
    't1-5': {
        title: 'Database Users',
        definition: 'Database tho vere vere manushulu vere vere vidhaluga pani chestaru. Kondaru danini kadataru, kondaru manage chestaru, chala mandi just vadutaru.',
        why: 'Roles telisthe permissions ivvadam easy avtundi. Regular user tables ni delete cheyakunda chudali kada!',
        example: 'DBA: Landlord (Keys anni valla daggare untayi). Programmer: Builder (Doors tayaru chestaru). Naive User: Tenant (Doors vadutaru).',
        story: `Database lo evaru em chestaru?
        
        **DBA (Database Administrator)** andariki boss laantivaru. Vallu **Building Manager** laaga. Evariki keys ivvalo vallu decide chestaru, plumbing (performance) fix chestaru, mariyu building kulipokunda (backups) chustaru.
        
        **Application Programmer** vacchesi **Architect/Builder**. Vallu rooms ela undalo design chestaru mariyu doors (forms/interfaces) kadataru. App vade SQL queries vallu rastaru, kani hard drives ni vallu manage cheyaru.
        
        **Naive User** vacchesi **Tenant (Addedar)**. Vallu just lopala vachi, sofa lo kurchoni, TV chustaru. Building ela kattaro leda plumbing ela pani chestundo vallaki anavasaram. Vallu just "Buy Now" click chestaru, adi pani cheyali ani expect chestaru.`,
        revisionHook: 'DBA = Boss | Programmer = Builder | User = User'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module1.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module1",
    ()=>module1
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module1_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module1_telugu.ts [app-ssr] (ecmascript)");
;
const module1 = {
    id: 'm1',
    title: 'Module 1: DBMS Basics',
    priority: 1,
    topics: [
        {
            id: 't1-0',
            title: 'What is DBMS?',
            definition: 'Think of a DBMS (Database Management System) as a smart librarian for your data. Instead of just throwing files into a messy pile, this software neatly organizes, protects, and retrieves your information whenever you need it.',
            why: 'Without it, we used to save everything in simple text files. The problem? It was a mess! Data got duplicated, lost, or mismatched. DBMS fixes all that chaos by enforcing strict rules.',
            example: 'Imagine a school registry. If it were just files, two teachers might update a student\'s grade at the same time and overwrite each other. A DBMS prevents that conflict.',
            belAngle: {
                questionStyle: 'Which of the following is NOT a function of DBMS?',
                answer: 'Designing the operating system (It manages data, not the OS).',
                confusion: 'Remember: It manages the DATA, not the computer hardware or the OS itself.'
            },
            story: `Let's dig deeper.
            
            Before DBMS, computers used **File Systems** (like the folders on your laptop). If a bank used a File System, every time you withdrew money, a program would manually open a text file, read your balance, change it, and save it. 
            
            But what if the power goes out *exactly* while saving? The file could get corrupted, and your money would vanish! 
            
            A **DBMS** sits between the user and the data. It ensures that either the *entire* transaction happens, or *none* of it does (this is called Atomicity). It also allows hundreds of people to access the same data at once without crashing the system. It's not just a storage box; it's a highly intelligent guard.`,
            revisionHook: 'DBMS = The Smart Librarian',
            animationType: 'dbms_vs_files',
            slug: 'what-is-dbms',
            mcqs: [
                {
                    id: 1,
                    question: "What is the primary function of a DBMS?",
                    options: [
                        "To design operating systems",
                        "To manage, store, and retrieve data efficiently",
                        "To create graphical user interfaces"
                    ],
                    correctIndex: 1,
                    explanation: "DBMS is essentially a software that acts as an interface between the database and end users or application programs."
                },
                {
                    id: 2,
                    question: "Which of the following is NOT a DBMS example?",
                    options: [
                        "MySQL",
                        "Oracle",
                        "Microsoft Excel"
                    ],
                    correctIndex: 2,
                    explanation: "Excel is a spreadsheet software, not a full-fledged Database Management System."
                },
                {
                    id: 3,
                    question: "Why is DBMS preferred over File Systems?",
                    options: [
                        "It prevents data redundancy",
                        "It is cheaper",
                        "It is easier to install"
                    ],
                    correctIndex: 0,
                    explanation: "DBMS enforces rules to minimize duplicate data (redundancy) and inconsistency."
                }
            ]
        },
        {
            id: 't1-1',
            title: 'Data Abstraction & Independence',
            definition: 'This is the art of hiding the complicated stuff. The system shows you a simple interface (like a car dashboard) while hiding the messy wires and gears (the engine) underneath.',
            why: 'It gives us freedom! We can upgrade the hard drives or change how data is stored behind the scenes without breaking the apps that people use every day.',
            example: 'When you drive a car, you use the steering wheel (View Level). You don\'t need to know how the fuel injection works (Physical Level) to get to work.',
            belAngle: {
                questionStyle: 'Which level of abstraction describes HOW data is stored?',
                answer: 'Physical Level (Lowest Level).',
                confusion: 'Logical is WHAT data we store. Physical is HOW we store it (bytes/magnetic spots).'
            },
            story: `Imagine you're driving a car. 
            
            **View Level (You):** You see the steering wheel, pedals, and speedometer. You don't care how the engine works; you just want to drive.
            
            **Logical Level (Mechanic):** The mechanic knows how the parts connect—the engine connects to the transmission, which connects to the wheels. They understand the *structure* of the car.
            
            **Physical Level (Engineer):** The engineer knows the exact alloy of the metal, the combustion temperature of the fuel, and how the bits are stored on the hard drive.
            
            **Data Independence** means you can change the engine (Physical) without changing the steering wheel (View). You can upgrade the database hard drive without rewriting the mobile app code!`,
            revisionHook: 'Physical = Hard Disk | Logical = Structure | View = User Access',
            animationType: 'abstraction',
            slug: 'data-abstraction-independence',
            mcqs: [
                {
                    id: 4,
                    question: "Which level of abstraction describes 'what' data is stored?",
                    options: [
                        "Physical Level",
                        "Logical Level",
                        "View Level"
                    ],
                    correctIndex: 1,
                    explanation: "Logical level defines the structure and constraints of data."
                },
                {
                    id: 5,
                    question: "Physical Data Independence means...",
                    options: [
                        "Changing the conceptual schema without changing the external schema",
                        "Changing the physical storage without affecting the conceptual schema",
                        "Changing the view level without changing the physical level"
                    ],
                    correctIndex: 1,
                    explanation: "You can change hard drives or file organizations without breaking the logical structure."
                },
                {
                    id: 6,
                    question: "The user interacts primarily with which level?",
                    options: [
                        "Physical Level",
                        "Conceptual Level",
                        "View Level"
                    ],
                    correctIndex: 2,
                    explanation: "The View Level is the external level tailored for end users."
                },
                {
                    id: 7,
                    question: "Hiding the complexity of implementation is called?",
                    options: [
                        "Data Abstraction",
                        "Data Mining",
                        "Data Science"
                    ],
                    correctIndex: 0,
                    explanation: "Abstraction hides the complex details of how data is stored."
                },
                {
                    id: 8,
                    question: "Logical Data Independence is generally...?",
                    options: [
                        "Easier to achieve than Physical",
                        "Harder to achieve than Physical",
                        "Impossible to achieve"
                    ],
                    correctIndex: 1,
                    explanation: "It is harder because changing the logical structure (tables/columns) usually requires application code changes."
                }
            ]
        },
        {
            id: 't1-2',
            title: 'Schema vs Instance',
            definition: 'A Schema is the blueprint or the plan—it rarely changes. An Instance is the actual snapshot of data at this very moment—it changes all the time.',
            why: 'You need a solid plan (Schema) before you build, but the contents (Instance) will grow and shrink every day.',
            example: 'Think of a classroom. The empty seats and the rule "30 students max" is the Schema. The actual kids sitting there right now is the Instance.',
            belAngle: {
                questionStyle: 'The collection of information stored in a database at a particular moment is called?',
                answer: 'Instance.',
                confusion: 'Schema = The Skeleton (Static). Instance = The Flesh/Data (Dynamic).'
            },
            story: `Think of building a house.
            
            **The Schema** is the Blueprint. It says "The kitchen will be here, the bedroom will be there." Once you build the house, you don't move the kitchen every day. The Schema is **static** (it rarely changes).
            
            **The Instance** is the furniture and people inside. One day you have a sofa; next week you replace it. One moment 5 people are in the kitchen; the next moment it's empty. The Instance is **dynamic** (it changes constantly).
            
            In a database, \`CREATE TABLE Student...\` is the Schema. The actual list of student names (rows) right now is the Instance.`,
            revisionHook: 'Schema = Blueprint (Fixed) | Instance = Snapshot (Changing)',
            animationType: 'schema_instance',
            slug: 'schema-vs-instance',
            mcqs: [
                {
                    id: 9,
                    question: "Which of the following rarely changes?",
                    options: [
                        "Database Instance",
                        "Database Schema",
                        "Data Values"
                    ],
                    correctIndex: 1,
                    explanation: "Schema is the structural design (blueprint) which is static."
                },
                {
                    id: 10,
                    question: "The data in the database at a specific moment in time is called...?",
                    options: [
                        "Schema",
                        "Instance",
                        "Independence"
                    ],
                    correctIndex: 1,
                    explanation: "Instance is the snapshot of data at a particular instant."
                },
                {
                    id: 11,
                    question: "Variable declaration in programming is analogous to?",
                    options: [
                        "Instance",
                        "Schema",
                        "Query"
                    ],
                    correctIndex: 1,
                    explanation: "Defining 'int x' is the schema; 'x = 5' is the instance."
                }
            ]
        },
        {
            id: 't1-3',
            title: 'Types of Databases',
            definition: 'Not all databases are the same. Some are strict and organized (Relational), while others are flexible and free-flowing (NoSQL).',
            why: 'Different jobs need different tools. You wouldn\'t use a hammer to cut paper. Similarly, we choose the database type based on the data we have.',
            example: 'Relational: Like a phone book (Name, Number). NoSQL: Like a scrapbook (Photos, notes, stickers combined).',
            belAngle: {
                questionStyle: 'Which database type is best for unstructured data like social media posts?',
                answer: 'NoSQL (Non-Relational).',
                confusion: 'SQL is for strict tables. NoSQL is for flexible data (like JSON, documents, graphs).'
            },
            story: `Why do we have different types?
            
            **Relational (SQL)** databases are like an Excel sheet or a filing cabinet. Everything must have a place. If you want to add a "Phone Number" to a student, *every* student row gets a "Phone Number" column, even if it's empty. This is great for banks where accuracy is key.
            
            **NoSQL** databases are like a scrapbook. For one student, you might paste a photo. For another, you might write a note. For a third, you might stick a ticket stub. You don't need the same structure for everyone. This is perfect for social media, where one post has text, another has a video, and a third has a location tag.
            
            **Distributed** databases cut the scrapbook into pieces and store them in different houses (servers). If one house burns down, you have copies elsewhere!`,
            revisionHook: 'SQL = Tables/Rules | NoSQL = Flexible/Documents',
            animationType: 'types_of_db',
            slug: 'types-of-databases',
            mcqs: [
                {
                    id: 22,
                    question: "Which database type uses tables with fixed rows and columns?",
                    options: [
                        "Relational Database (SQL)",
                        "NoSQL Database",
                        "Distributed Database"
                    ],
                    correctIndex: 0,
                    explanation: "Relational databases (like MySQL) use a strict table structure."
                },
                {
                    id: 23,
                    question: "NoSQL databases are best suited for...?",
                    options: [
                        "Structured banking data",
                        "Unstructured or changing data (like social media)",
                        "Complex mathematical calculations"
                    ],
                    correctIndex: 1,
                    explanation: "NoSQL deals well with messy, unstructured data like posts, comments, and images."
                },
                {
                    id: 24,
                    question: "What is a Distributed Database?",
                    options: [
                        "A database on a single computer",
                        "A database spread across multiple computers/locations",
                        "A database that is distributed for free"
                    ],
                    correctIndex: 1,
                    explanation: "Distributed means the data is split and stored in different places but acts like one."
                }
            ]
        },
        {
            id: 't1-4',
            title: 'DBMS Architecture',
            definition: 'This explains how the user connects to the database. Is it direct? Or is there a middleman?',
            why: 'It helps us organize large systems. For a simple app, you can connect directly. For a banking app, you need security layers (middlemen).',
            example: '1-Tier: Cooking at home (You + Kitchen). 2-Tier: Buffet (You take food directly). 3-Tier: Restaurant (You -> Waiter -> Kitchen).',
            belAngle: {
                questionStyle: 'Which architecture is used in modern web applications?',
                answer: '3-Tier Architecture.',
                confusion: '2-Tier is direct access (faster but less secure). 3-Tier has a server in the middle (slower but safer).'
            },
            story: `Let's break down the **Restaurant Model**:
            
            **1-Tier (Cooking at Home):** You are the user, and the kitchen (database) is right there. You chop the vegetables yourself. It's fast, but if you mess up, the kitchen burns down. (Example: Using MS Access on your PC).
            
            **2-Tier (Buffet):** The data is prepared (on a server), but you (the client) walk up and take it directly. It's faster than ordering, but the restaurant has less control over portions. The client holds a lot of the logic. (Example: Old banking apps).
            
            **3-Tier (Fine Dining):** You (Client) sit at a table. You tell the **Waiter (Application Server)** what you want. The Waiter goes to the **Kitchen (Database)**, checks if ingredients are available, cooks it, and brings it back. You never touch the stove. This is huge for security—the waiter ensures you don't steal the knives!`,
            animationType: 'dbms_architecture',
            slug: 'dbms-architecture',
            mcqs: [
                {
                    id: 25,
                    question: "In 3-Tier architecture, who stands between the User and the Database?",
                    options: [
                        "Nobody",
                        "Application Server",
                        "Operating System"
                    ],
                    correctIndex: 1,
                    explanation: "The Application Layer (Server) processes requests before touching the data."
                },
                {
                    id: 26,
                    question: "Which architecture is most secure for the internet?",
                    options: [
                        "1-Tier",
                        "2-Tier",
                        "3-Tier"
                    ],
                    correctIndex: 2,
                    explanation: "3-Tier is safest because users cannot touch the database directly."
                },
                {
                    id: 27,
                    question: "What is an example of 1-Tier architecture?",
                    options: [
                        "Facebook",
                        "ATM Machine",
                        "An Excel file on your laptop"
                    ],
                    correctIndex: 2,
                    explanation: "1-Tier means the user and the data are on the same machine."
                }
            ]
        },
        {
            id: 't1-5',
            title: 'Database Users',
            definition: 'Different people interact with the database in different ways. Some build it, some manage it, and most just use it.',
            why: 'Knowing roles helps in assigning permissions. You don\'t want a regular user deleting tables!',
            example: 'DBA: The Landlord (Has all keys). Programmer: The Builder (Makes doors). Naive User: The Tenant (Uses doors).',
            belAngle: {
                questionStyle: 'Who is responsible for authorizing access to the database?',
                answer: 'Database Administrator (DBA).',
                confusion: 'Programmers build the app. The DBA manages the database itself (security, backups).'
            },
            story: `Who does what in a database?
            
            **The DBA (Database Administrator)** is the most powerful person. They are like the **Building Manager**. They decide who gets keys, they fix the plumbing (performance tuning), and they make sure the building doesn't collapse (backups).
            
            **The Application Programmer** is the **Architect/Builder**. They design how the rooms look and build the doors (forms/interfaces). They write the SQL queries that the app uses, but they don't manage the hard drives.
            
            **The Naive User** is the **Tenant**. They just walk in, sit on the sofa, and watch TV. They don't know (or care) how the building was built or how the plumbing works. They just click "Buy Now" and expect it to work.`,
            animationType: 'database_users',
            slug: 'database-users',
            mcqs: [
                {
                    id: 28,
                    question: "Who has the highest control over the database?",
                    options: [
                        "Naive User",
                        "Application Programmer",
                        "Database Administrator (DBA)"
                    ],
                    correctIndex: 2,
                    explanation: "The DBA controls access, security, and maintenance."
                },
                {
                    id: 29,
                    question: "A 'Naive User' is someone who...?",
                    options: [
                        "Writes SQL queries",
                        "Uses the application without knowing SQL",
                        "Designs the database"
                    ],
                    correctIndex: 1,
                    explanation: "Naive users (like you browsing Amazon) just click buttons; they don't code."
                },
                {
                    id: 30,
                    question: "Who writes the code that connects the app to the database?",
                    options: [
                        "Application Programmer",
                        "DBA",
                        "End User"
                    ],
                    correctIndex: 0,
                    explanation: "Programmers write the software that interacts with the database."
                }
            ]
        }
    ]
};
// Merge Telugu content
module1.topics = module1.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module1_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module1Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module2_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module2Telugu",
    ()=>module2Telugu
]);
const module2Telugu = {
    't2-1': {
        title: 'Primary mariyu Foreign Keys',
        definition: 'Primary Key (PK) ante okka row ni unique ga identify chesedhi, idhi eppudu empty (NULL) ga undadhu. Foreign Key (FK) ante oka table lo unna column vere table lo unna PK ni match chestundhi.',
        why: 'Data repeat avvakunda undataniki PK, rendu tables madhya sambhandam (relationship) correct ga undataniki FK vadathamu.',
        example: 'College lo Student ID PK avthundhi, Class table lo unna Student ID FK avthundhi.',
        story: `Oka College admissions process ni chuddam.
        
        **Primary Key (PK):** Prathi student ki oka **ID Card** untundi (e.g., 101). Iddaru students ki same number undadu. Idi vallani unique ga chestundi. Evvaru ID lekunda college lo undaleru (Not Null).
        
        **Foreign Key (FK):** Meeru "CSE Class" lo join ayyaru anukondi. Class Register lo mee peru pakkana, mee **ID Card Number (101)** rastaru. Enduku? Repu mee details kavalante, aa number tho main office lo check cheyochu.
        
        Aa Class Register lo unna number eh **Foreign Key**. Adi mee ID Card (PK) ki link ayi untundi. Meeru college lo lekapothe (PK lekapothe), class register lo mee peru undakudadhu (Referential Integrity).`,
        revisionHook: 'PK = Unique + Not Null | FK = Vere table tho link'
    },
    't2-2': {
        title: 'Super Key vs Candidate Key',
        definition: 'Super Key ante row ni identify chese eh group of columns ayina. Candidate Key ante anitikante chinna Super Key (Minimal set).',
        why: 'Database fast ga pani cheyali ante manaki chinna ID kavali, anduke Candidate keys vetukuthamu.',
        example: '{ID, Name} Super Key avvochu, kani {ID} matrame Candidate Key avthundhi endukante idhi anitikante chinnadhi.',
        story: `Manam oka election lo win avvadam gurichi matladukundam.
        
        **Super Key:** Idi oka pedda group. Example ki, {Aadhar Card, Pan Card, Phone Number}. Ee moodu kalipi mimmalni identify cheyagalava? Yes. Kani idi avasarama? Anni cards enduku?
        
        **Candidate Key:** Idi "Minimal Super Key". Kevalam {Aadhar Card} chalu mimmalni identify cheyadaniki. Leda kevalam {Pan Card} chalu. Evi extra baggage leni "perfect" keys.
        
        **Primary Key:** Candidate keys lo nundi okkadanini manam "Leader" ga select chestamu. {Aadhar, Pan} rendu candidates ye, kani manam Aadhar ni Primary Key ga select chesukuntam.`,
        revisionHook: 'Candidate = Chinna/Minimal Super Key'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module2.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module2",
    ()=>module2
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module2_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module2_telugu.ts [app-ssr] (ecmascript)");
;
const module2 = {
    id: 'm2',
    title: 'Module 2: Keys',
    priority: 1,
    topics: [
        {
            id: 't2-1',
            title: 'Primary & Foreign Keys',
            definition: 'A Primary Key (PK) is your unique ID card—it identifies YOU specifically and can never be blank. A Foreign Key (FK) is a reference to someone else\'s ID card to create a relationship.',
            why: 'Without keys, data is just a messy pile of text. PKs stop duplicates (so we don\'t have two "John Smiths"), and FKs link tables together (so we know which student belongs to which class).',
            example: 'Your Student ID (PK) identifies you. When you enroll in a course, the Course List writes down your Student ID (FK) to link you to that class.',
            belAngle: {
                questionStyle: 'A key that creates a relationship between two tables is called?',
                answer: 'Foreign Key.',
                confusion: 'A Primary Key identifies a row in ITS OWN table. A Foreign Key points to ANOTHER table.'
            },
            revisionHook: 'PK = Unique ID | FK = The Link',
            animationType: 'keys',
            slug: 'primary-foreign-keys',
            story: `Let's look at a College Admissions process.
            
            **Primary Key (PK):** Every student gets a unique **ID Card** (e.g., 101). No two students have the same number. This makes them unique. No one can exist in the college without an ID (Not Null).
            
            **Foreign Key (FK):** When you join the "CSE Class", your name is written in the Class Register next to your **ID Card Number (101)**. Why? If details are needed tomorrow, they check that number in the main office.
            
            The number in the Class Register is the **Foreign Key**. It links back to your ID Card (PK). If you leave college (PK is gone), your name shouldn't be in the class register (Referential Integrity).`,
            mcqs: [
                {
                    id: 12,
                    question: "A Primary Key must be...?",
                    options: [
                        "Unique and Not Null",
                        "Unique and Nullable",
                        "Duplicate and Not Null"
                    ],
                    correctIndex: 0,
                    explanation: "Primary Key uniquely identifies a record, so it cannot be duplicate or empty."
                },
                {
                    id: 13,
                    question: "A Foreign Key is used to...?",
                    options: [
                        "Identify a record uniquely",
                        "Establish a relationship between two tables",
                        "Perform mathematical calculations"
                    ],
                    correctIndex: 1,
                    explanation: "Foreign Keys link data in one table to the data in another table."
                },
                {
                    id: 14,
                    question: "Can a Foreign Key contain NULL values?",
                    options: [
                        "Yes, always",
                        "No, never",
                        "Yes, unless it is part of a Primary Key"
                    ],
                    correctIndex: 2,
                    explanation: "Standard Foreign Keys can be NULL, meaning no relationship exists for that row."
                },
                {
                    id: 15,
                    question: "Which key acts as a reference in another table?",
                    options: [
                        "Primary Key",
                        "Candidate Key",
                        "Foreign Key"
                    ],
                    correctIndex: 2,
                    explanation: "It 'references' the Primary Key of another table."
                },
                {
                    id: 16,
                    question: "How many Primary Keys can a table have?",
                    options: [
                        "Only one",
                        "As many as needed",
                        "Two"
                    ],
                    correctIndex: 0,
                    explanation: "A table can have only one Primary Key (though it can be composite)."
                }
            ]
        },
        {
            id: 't2-2',
            title: 'Super Key vs Candidate Key',
            definition: 'A Super Key is ANY combination that makes a row unique (even if it has extra, useless columns). A Candidate Key is the "Perfect Minimal" set—it has no extra fat.',
            why: 'Efficiency! We want to identify records using the least amount of data possible. Why use "ID + Phone + Shoe Size" when just "ID" works?',
            example: 'If "ID" is unique, then {ID, Name, Email} is a Super Key (it works, but "Name" is extra). {ID} is the Candidate Key (it\'s perfect and minimal).',
            belAngle: {
                questionStyle: 'A minimal super key is known as?',
                answer: 'Candidate Key.',
                confusion: 'Every Candidate Key is a Super Key. But not every Super Key is a Candidate Key (because Super Keys can have junk/extra columns).'
            },
            revisionHook: 'Candidate = Minimal Super Key',
            animationType: 'super_candidate_keys',
            slug: 'super-key-candidate-key',
            story: `Let's talk about winning an election.
            
            **Super Key:** This is a big group. For example, {Aadhar Card, Pan Card, Phone Number}. Can these three together identify you? Yes. But is it necessary? Why carry all cards?
            
            **Candidate Key:** This is the "Minimal Super Key". Just {Aadhar Card} is enough to identify you. or just {Pan Card} is enough. These are "perfect" keys with no extra baggage.
            
            **Primary Key:** From the candidate keys, we select ONE to be the "Leader". {Aadhar, Pan} are both candidates, but we choose Aadhar as the Primary Key.`,
            mcqs: [
                {
                    id: 17,
                    question: "A Candidate Key is...?",
                    options: [
                        "Any Super Key",
                        "A Minimal Super Key",
                        "A Maximal Super Key"
                    ],
                    correctIndex: 1,
                    explanation: "It is the smallest subset of a super key that can uniquely identify a tuple."
                },
                {
                    id: 18,
                    question: "Which statement is TRUE?",
                    options: [
                        "Every Super Key is a Candidate Key",
                        "Every Candidate Key is a Super Key",
                        "Every Primary Key is a Super Key but not a Candidate Key"
                    ],
                    correctIndex: 1,
                    explanation: "Candidate keys are special Super Keys (minimal ones). So all Candidate Keys are Super Keys."
                },
                {
                    id: 19,
                    question: "If {ID, Email} is a Super Key, and {ID} is also a Super Key, then...?",
                    options: [
                        "{ID, Email} is a Candidate Key",
                        "{ID} is a Candidate Key",
                        "Both are Candidate Keys"
                    ],
                    correctIndex: 1,
                    explanation: "{ID, Email} is not minimal because we can remove 'Email' and still identify the row."
                },
                {
                    id: 20,
                    question: "Can a table have multiple Candidate Keys?",
                    options: [
                        "Yes",
                        "No",
                        "Only if there is no Primary Key"
                    ],
                    correctIndex: 0,
                    explanation: "Yes, you can have multiple candidates (e.g., ID, Email, Phone), but you pick one as Primary."
                },
                {
                    id: 21,
                    question: "Are NULL values allowed in a Candidate Key?",
                    options: [
                        "Yes, depending on DBMS rules",
                        "No, never",
                        "Only one NULL allowed"
                    ],
                    correctIndex: 0,
                    explanation: "Generally, candidate keys should not be null, but standard definition is about uniqueness. PK is strictly Not Null."
                }
            ]
        }
    ]
};
// Merge Telugu content
module2.topics = module2.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module2_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module2Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module3_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module3Telugu",
    ()=>module3Telugu
]);
const module3Telugu = {
    't3-1': {
        title: 'ER Symbols & Attributes',
        definition: 'ER (Entity-Relationship) Diagram anedi database yokka architectural blueprint. Manam Vasthuvulaku (Entities) Rectangles, Details ki (Attributes) Ovals, mariyu Actions ki (Relationships) Diamonds geestamu.',
        why: 'Illu kట్టే mundu drawing lekunda kattaru kada? Database kuda anthe. Code rayadaniki munde manam visual ga map chestamu.',
        example: '"Student" ane Rectangle ki "Name", "Age", "Marks" ane Ovals connect ayi untayi.',
        story: `Oka Architect Blueprint ni oohinchukondi.
        
        **Entities (Rectangles):** Ivi "Main Things". E.g., Student, Teacher, Course.
        
        **Attributes (Ovals):** Ivi "Details". Student ki Name, Age, Roll No untayi. Teacher ki Salary, Subject untayi.
        
        **Relationships (Diamonds):** Ivi "Actions". Student 'Learns' Course. Teacher 'Teaches' Student.
        
        Meeru database create chese mundu, paper meeda ER diagram geeste, meeku clear idea vastundi. Lekapothe illu kట్టesaka "Arey! Kitchen marchipoya!" anukunnattu untundi.`,
        revisionHook: 'Rectangle = Thing | Oval = Detail | Diamond = Action'
    },
    't3-2': {
        title: 'Advanced Attributes',
        definition: 'Konni sarlu data special ga untundi. Derived Attribute (Dashed Oval) anedi calculation dwara vastundi (Age laaga). Multi-valued Attribute (Double Oval) anedi oka list (Phone Numbers laaga).',
        why: 'Real life complex ga untundi! Janalaki multiple phone numbers untayi, andaru prathi samvatsaram peddavaallu avtaru. Ee marupualanu handle cheyadaniki manaki special symbols kavali.',
        example: 'Manam "Age" ni store cheyamu, endukante adi marutundi. "Birth Date" ni store chesi Age ni calculate chestamu (Derived). Phones kosam, manam Home, Mobile, Work (Multi-valued) pettukovachu.',
        story: `Meeru oka Government Form fill chestunnaru anukondi.
        
        **Derived Attribute (Dashed Oval):** Form lo "Age" adigite, meeru eeroju 20 rayachu. Next year adi tappu avtundi. Anduke Vallu "Date of Birth" adugutaru. System auto-calculate chestundi. Idi Derived.
        
        **Multi-valued Attribute (Double Oval):** "Phone Number" adiginappudu, meeku 2 numbers unte? Meeku 2 lines kavali. Database lo deeniki special treatment kavali (Double Oval), lekapothe first number matrame save avtundi.
        
        **Composite Attribute:** "Address" anedi okka line kaadu. H.No, Street, City, Zip... ila parts untayi. Deennine Composite Attribute antaru.`,
        revisionHook: 'Dashed = Calculated | Double = List'
    },
    't3-3': {
        title: 'Relationships & Weak Entities',
        definition: 'Weak Entity (Double Rectangle) oka dependent child laantidi—parent (Strong Entity) lekunda adi undaledu. Daanini gurthinchadaniki parent yokka key kavali.',
        why: 'Oka "Transaction" record ni oohinchukondi. "Bank Account" lekunda Transaction ki viluva ledu. Account delete chesthe, Transaction kuda delete avvali.',
        example: '"Employee" oka Strong Entity. Valla "Dependent" (insurance kosam family member) oka Weak Entity—vallu Employee valla matrame system lo unnaru.',
        story: `Oka Bank Account Transaction chuddam.
        
        **Strong Entity:** "Bank Account". Deeniki Account Number (PK) untundi. Idi independent ga undagaladu.
        
        **Weak Entity:** "Transaction" (Deposit/Withdrawal). Deeniki sontha key undadu. Transaction ID untundi kani, adi 'eh account' lo jarigindo teliyakapothe waste.
        
        Meeru Account close chesthe (Strong Entity delete), mee transaction history (Weak Entity) kuda automatic ga delete avvali. Lekapothe 'gali lo transactions' migilipotayi. Deenike **Double Diamond** relationship vadatharu.`,
        revisionHook: 'Double Rect = Weak (Needs Parent)'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module3.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module3",
    ()=>module3
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module3_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module3_telugu.ts [app-ssr] (ecmascript)");
;
const module3 = {
    id: 'm3',
    title: 'Module 3: ER Model (Detailed)',
    priority: 1,
    topics: [
        {
            id: 't3-1',
            title: 'ER Symbols & Attributes',
            definition: 'ER (Entity-Relationship) Diagrams are like the architectural blueprints for a database. We draw Rectangles for things (Entities), Ovals for details (Attributes), and Diamonds for actions (Relationships).',
            why: 'You wouldn\'t build a house without a drawing first, right? Same for databases. We map it out visually before writing a single line of code.',
            example: 'A Rectangle labeled "Student" has Ovals connected to it like "Name", "Age", and "Marks".',
            belAngle: {
                questionStyle: 'In an ER diagram, an attribute that can be divided into sub-parts is called?',
                answer: 'Composite Attribute.',
                confusion: 'Don\'t confuse Composite (parts of one thing) with Multivalued (many different things like numbers).'
            },
            revisionHook: 'Rect=Thing | Oval=Detail | Diamond=Action',
            animationType: 'er',
            slug: 'er-symbols-attributes',
            story: `Imagine an Architect's Blueprint.
            
            **Entities (Rectangles):** These are the "Main Things". E.g., Student, Teacher, Course.
            
            **Attributes (Ovals):** These are the "Details". Student has Name, Age, Roll No. Teacher has Salary, Subject.
            
            **Relationships (Diamonds):** These are the "Actions". Student 'Learns' Course. Teacher 'Teaches' Student.
            
            Before you create a database, if you draw an ER diagram, you get a clear idea. Otherwise, it's like building a house and realizing, "Oops! I forgot the kitchen!"`,
            mcqs: [
                {
                    id: 22,
                    question: "In an ER Diagram, a rectangle represents...?",
                    options: [
                        "Attribute",
                        "Entity Set",
                        "Relationship"
                    ],
                    correctIndex: 1,
                    explanation: "Rectangles are used for Entity Sets."
                },
                {
                    id: 23,
                    question: "Ellipses (Ovals) are used to represent...?",
                    options: [
                        "Entities",
                        "Attributes",
                        "Relationships"
                    ],
                    correctIndex: 1,
                    explanation: "Ellipses represent attributes (properties) of an entity."
                },
                {
                    id: 24,
                    question: "A Diamond shape represents...?",
                    options: [
                        "Relationship",
                        "Weak Entity",
                        "Multivalued Attribute"
                    ],
                    correctIndex: 0,
                    explanation: "Diamonds represent the relationship between entities."
                },
                {
                    id: 25,
                    question: "A Primary Key attribute is usually represented by...?",
                    options: [
                        "Dashed Ellipse",
                        "Underlined Ellipse",
                        "Double Ellipse"
                    ],
                    correctIndex: 1,
                    explanation: "Underlining the text inside the oval denotes a primary key."
                },
                {
                    id: 26,
                    question: "Which symbol represents a Weak Entity?",
                    options: [
                        "Double Rectangle",
                        "Dashed Rectangle",
                        "Double Diamond"
                    ],
                    correctIndex: 0,
                    explanation: "A double-bordered rectangle indicates a Weak Entity Set."
                }
            ]
        },
        {
            id: 't3-2',
            title: 'Advanced Attributes',
            definition: 'Sometimes data is special. A Derived Attribute (Dashed Oval) is calculated math (like Age). A Multi-valued Attribute (Double Oval) is a list (like Phone Numbers).',
            why: 'Real life is complex! People have multiple phone numbers, and everyone gets older every year. Our diagram needs special symbols to handle these changing facts.',
            example: 'We don\'t store "Age" because it changes. We store "Birth Date" and calculate Age (Derived). For phones, we might have Home, Mobile, and Work (Multi-valued).',
            belAngle: {
                questionStyle: 'A dashed ellipse represents which type of attribute?',
                answer: 'Derived Attribute.',
                confusion: 'Double Oval = Multi-valued (Many items). Dashed Oval = Derived (Calculated item).'
            },
            revisionHook: 'Dashed = Calculated | Double = List',
            animationType: 'er',
            slug: 'advanced-attributes',
            story: `Imagine filling out a Government Form.
            
            **Derived Attribute (Dashed Oval):** If the form asks for "Age", you might write 20 today. Next year, that's wrong. That's why they ask for "Date of Birth". The system auto-calculates Age. This calculation is a Derived Attribute.
            
            **Multi-valued Attribute (Double Oval):** If they ask for "Phone Number", what if you have 2? You need 2 lines. In a database, this needs special treatment (Double Oval), otherwise only the first number gets saved.
            
            **Composite Attribute:** "Address" isn't just one line. It has H.No, Street, City, Zip... parts. This is a Composite Attribute.`,
            mcqs: [
                {
                    id: 27,
                    question: "An attribute that can have multiple values is shown by...?",
                    options: [
                        "Double Oval",
                        "Dashed Oval",
                        "Rectangle"
                    ],
                    correctIndex: 0,
                    explanation: "Double Oval = Multi-valued (like Phone numbers: [123, 456])."
                },
                {
                    id: 28,
                    question: "Attributes that are calculated from others are called...?",
                    options: [
                        "Derived Attributes",
                        "Composite Attributes",
                        "Simple Attributes"
                    ],
                    correctIndex: 0,
                    explanation: "Age is derived from DateOfBirth."
                },
                {
                    id: 29,
                    question: "Address (Street, City, Zip) is an example of...?",
                    options: [
                        "Composite Attribute",
                        "Derived Attribute",
                        "Multivalued Attribute"
                    ],
                    correctIndex: 0,
                    explanation: "Composite attributes can be divided into smaller sub-parts."
                }
            ]
        },
        {
            id: 't3-3',
            title: 'Relationships & Weak Entities',
            definition: 'A Weak Entity (Double Rectangle) is like a dependent child—it cannot exist efficiently without a parent (Strong Entity). It needs the parent\'s key to be identified.',
            why: 'Imagine a "Transaction" record. It makes no sense without the "Bank Account" it belongs to. If the Account is deleted, the Transaction loses its meaning.',
            example: 'An "Employee" is a Strong Entity. Their "Dependent" (family member for insurance) is a Weak Entity—they are only in the system because of the Employee.',
            belAngle: {
                questionStyle: 'The relationship between a strong and a weak entity is denoted by?',
                answer: 'Double Diamond (Identifying Relationship).',
                confusion: 'Weak entities don\'t have a Primary Key. They only have a "Partial Key" (dashed underline) and rely on the Strong entity.'
            },
            revisionHook: 'Double Rect = Weak (Needs Parent)',
            animationType: 'er',
            slug: 'relationships-weak-entities',
            story: `Let's look at a Bank Transaction.
            
            **Strong Entity:** "Bank Account". It has an Account Number (PK). It can exist independently.
            
            **Weak Entity:** "Transaction" (Deposit/Withdrawal). It doesn't have its own key. It has a Transaction ID, but if you don't know *which account* it belongs to, it's useless.
            
            If you close your Account (Delete Strong Entity), your transaction history (Weak Entity) should also be deleted. Otherwise, you have 'ghost transactions'. This dependency is the **Double Diamond** relationship.`,
            mcqs: [
                {
                    id: 30,
                    question: "A Weak Entity depends on...?",
                    options: [
                        "Its own Primary Key",
                        "A Strong (Identifying) Entity",
                        "A Foreign Key in another database"
                    ],
                    correctIndex: 1,
                    explanation: "It cannot exist without being linked to a Strong Entity."
                },
                {
                    id: 31,
                    question: "Does a Weak Entity have a Primary Key?",
                    options: [
                        "Yes",
                        "No, it has a Partial Key",
                        "No, it has no keys at all"
                    ],
                    correctIndex: 1,
                    explanation: "It has a discriminator (partial key) that works only in combination with the Strong Entity's key."
                },
                {
                    id: 32,
                    question: "The discriminator of a weak entity is represented by?",
                    options: [
                        "Solid Underline",
                        "Dashed Underline",
                        "No Underline"
                    ],
                    correctIndex: 1,
                    explanation: "Dashed underline indicates the partial key."
                },
                {
                    id: 33,
                    question: "The relationship linking a weak entity to its owner is called?",
                    options: [
                        "Identifying Relationship",
                        "Weak Relationship",
                        "Recursive Relationship"
                    ],
                    correctIndex: 0,
                    explanation: "It's often shown as a Double Diamond."
                },
                {
                    id: 34,
                    question: "If the Strong Entity is deleted, what happens to the Weak Entity?",
                    options: [
                        "It remains as orphan",
                        "It is also deleted",
                        "It becomes strong"
                    ],
                    correctIndex: 1,
                    explanation: "Since it existence-dependent, it usually gets deleted (Cascade Delete)."
                }
            ]
        }
    ]
};
// Merge Telugu content
module3.topics = module3.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module3_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module3Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module4_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module4Telugu",
    ()=>module4Telugu
]);
const module4Telugu = {
    't4-1': {
        title: '1NF (Atomicity)',
        definition: '1NF Rule: "Oka Gadilo Okkate Value Undali." Comma-lu petti list lu rayakudadu.',
        why: 'Meeru oka cell lo "Math, Science" ani raseste, computer vatini count cheyaledu, sort cheyaledu. Idi rendu pages ni athikinchadam laantidi.',
        example: 'Box lo "Pen, Pencil" ani rayakunda, rendu boxes create chesi okko daantlo okkati rayali.',
        story: `Oka classroom bench ni oohinchukondi.
        
        **Rule:** Oka chair lo okkaru matrame kurchovali.
        
        **Tappu:** Iddaru Students oke chair lo iriki kurchovadam ("Math, Science").
        
        **Solution:** Inko Chair teandi. Ippudu "Student A Chair 1 lo", "Student A Chair 2 lo" kurchunnaru. Student peru rendu sarlu ravachu, kani chair ki okkare unnaru. Ide 1NF.`,
        revisionHook: '1NF = One Value Per Box'
    },
    't4-2': {
        title: '2NF (No Half-Key Dependency)',
        definition: '2NF entante: "Sagam Key meeda aadharapadaddu." Mee Key (ID + Course) ayite, migilina details aa rendintiki sambandhinchi undali, edoka daaniki kaadu.',
        why: 'Teacher peru prathi student ki repeat cheyadam waste kada? Teacher course ki sambandinchina varu, student ki kaadu.',
        example: 'Key = (Student, Course). "Mark" okay (rendintiki sambandam). "Teacher Name" tappu (Course ki matrame sambandam).',
        story: `Oka Locker ki **Rendu Taalam Chevilu** (Keys) kavalani oohinchukondi: Student Key mariyu Course Key.
        
        **Rule:** Locker lo unna vasthuvu aa Rendu Keys vadithe ne bayataki ravali.
        
        **Tappu:** Meeru locker tericharu, lopala "Teacher Name" undi. Arey! Teacher name telusukovadaniki Student Key enduku? Course Key unte chalu kada!
        
        **Solution:** Teacher Name ni vere locker lo pettandi (Only Course Key). Ee 2-Key locker lo kevalam "Marks" lantivi pettandi (Marks ravalante Student + Course rendu kavali).`,
        revisionHook: '2NF = Whole Key Needed'
    },
    't4-3': {
        title: '3NF (No Chain Reactions)',
        definition: '3NF ante "Direct Connection Matrame". A -> B, mariyu B -> C ayite, A -> C anedi direct ga connect avvakudadu.',
        why: 'Idi data chain reaction ni aaputundi. Zip code mariste, vandala student records update cheyalsina pani undakudadu.',
        example: 'Student -> Zip Code -> City. Idi chain. Deenni cut cheyandi! Table 1: (Student, Zip). Table 2: (Zip, City).',
        story: `Primary Key (Leader) anni columns ni decide cheyali. A -> B.
        
        **Tappu:** Chain Reaction. "Student ID" -> "Zip Code" -> "City".
        Indulo Student ID direct ga City ni decide cheyatledu. Zip Code madhyalo undi.
        Prathi Student pakkana "Paris" ani rayadam waste.
        
        **Solution:** Chain ni cut cheyandi.
        Table 1: Student daggara Zip matrame undali.
        Table 2: Zip daggara City undali.
        Ippudu "Paris" ani okka sari raste chalu.`,
        revisionHook: '3NF = No A->B->C Chains'
    },
    't4-4': {
        title: 'BCNF (Strong 3NF)',
        definition: 'BCNF ante "Super 3NF". Rule: "Nuvvu edaina decide chestunte, nuvvu kachitamga BOSS (Key) ayi undali."',
        why: 'Konni sarlu regular column Key ni control chestadi. Adi tappu. BCNF danni fix chestundi.',
        example: '"Professor" -> "Subject". Professor Key kakapothe, ayana Subject ni ela decide chestaru? Ayanani Key cheyandi!',
        story: `BCNF anedi "Boss Rule".
        
        **Rule:** Vere column value ni nuvvu decide chestunte, nuvvu kachitamga Key (Boss) ayi undali.
        
        **Tappu:** (Student, Course) Key anukondi.
        Sudden ga telisindi: "Professor Snape only Potions matrame cheptaru".
        Ante Professor -> Course.
        Professor ikkada Key kadu, kani Course ni control chestunnaru. Adi tappu!
        
        **Solution:** Professor ni valla sontha Table lo Key ga pettandi.`,
        revisionHook: 'BCNF = Boss Must Be Key'
    },
    't4-5': {
        title: '4NF (No Multi-Valued Facts)',
        definition: 'Rendu unrelated lists ni oke daggara pettaddu. Hobbies veru, Children veru. Renditini kalipite confusion.',
        why: 'Meeku 3 hobbies, 3 children unte, database 9 rows create chestundi. Adi waste.',
        example: 'Jon plays Cricket & Chess. Jon has kids Tom & Jerry. Ivi veru veru tables lo undali.',
        story: `Meeru oka profile page create chestunnaru anukondi. Hobbies (Chess, Cycling) mariyu Ista Maina Food (Pizza, Burger).
        
        **Tappu:** Renditini oke table lo pedithe...
        Row 1: Jon, Chess, Pizza
        Row 2: Jon, Cycling, Burger
        
        Jon ki Chess adinappudu Pizza matrame istama? Kaadu! Avi rendu separate vishayalu.
        Correct ga rayalante prathi combination rayali (Cartesian Product), adi chala pedda waste.
        
        **Solution:** Rendu separate tables pettandi. Hobbies ki okati, Food ki okati.`,
        revisionHook: '4NF = Separate Lists'
    },
    't4-6': {
        title: '5NF (Project-Join)',
        definition: '5NF anedi "Humpty Dumpty" rule. Table ni mukkalu chesinappudu, malli atikiste same table ravali. Tappu data rakudadu.',
        why: 'Complex 3-way relationships ni handle cheyadaniki idi vadataru.',
        example: 'Dealer -> Product -> Company. Ee moodintini separate cheyadam kastam.',
        story: `Deenine 'Humpty Dumpty' problem antaru.
        
        Okko sari manam table ni mukkalu chestam (Decomposition). Kani malli atikichinappudu (Join), leni poni data (Phantom Rows) vastundi!
        
        5NF em cheptundi ante: Meeru mukkalu chesina table ni malli perfect ga join cheyagalagali. Em data miss avvakudadu, kotha data add avvakudadu.`,
        revisionHook: '5NF = Perfect Re-Join'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module4.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module4",
    ()=>module4
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module4_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module4_telugu.ts [app-ssr] (ecmascript)");
;
const module4 = {
    id: 'm4',
    title: 'Module 4: Normalization (Simplified)',
    priority: 1,
    topics: [
        {
            id: 't4-1',
            title: '1NF (Atomicity)',
            definition: 'The Golden Rule of 1NF: "One Single Value Per Cell." No comma-separated lists, no arrays, no stuffing multiple things into one box.',
            why: 'If you store "Math, Science" in one cell, the computer can\'t count them, sort them, or filter them easily. It\'s like glueing two pages of a book together.',
            example: 'Bad: [Name: Jon, Subjects: "Math, Science"]. Good: Split it into two rows -> [Jon, Math] and [Jon, Science].',
            story: `Imagine a strict classroom seating chart.
            
            **The Rule:** Only ONE student per chair.
            
            **The Violation:** Two students trying to squeeze into a single chair because they are best friends ("Math, Science").
            
            **The Fix:** You must bring an extra chair. Now, "Student A sits in Chair 1" and "Student A sits in Chair 2". Yes, the student appears twice in the room list, but every chair has exactly one person. This is 1NF.`,
            belAngle: {
                questionStyle: 'If an attribute contains multiple values (comma separated), which normal form is violated?',
                answer: '1NF.',
                confusion: '1NF is purely about structure/atomicity. If you see commas in a cell, it\'s NOT 1NF.'
            },
            revisionHook: '1NF = One Value Only',
            animationType: 'norm_1nf',
            slug: '1nf-atomicity',
            mcqs: [
                {
                    id: 35,
                    question: "1NF requires that all attributes must contain...?",
                    options: [
                        "Atomic Values",
                        "Lists of Values",
                        "Composite Values"
                    ],
                    correctIndex: 0,
                    explanation: "Atomicity mean cannot be further divided."
                },
                {
                    id: 36,
                    question: "Which of these violations prevents a table from being in 1NF?",
                    options: [
                        "Repeating Groups/Arrays",
                        "Partial Dependency",
                        "Transitive Dependency"
                    ],
                    correctIndex: 0,
                    explanation: "Storing multiple values in a single cell (like 'Red, Blue') violates 1NF."
                },
                {
                    id: 37,
                    question: "To convert a table to 1NF, you should...?",
                    options: [
                        "Create a separate row for each value",
                        "Delete the column",
                        "Merge columns"
                    ],
                    correctIndex: 0,
                    explanation: "Flatten the data so every cell has strictly one value."
                }
            ]
        },
        {
            id: 't4-2',
            title: '2NF (No Half-Key Dependency)',
            definition: '2NF says: "Don\'t rely on just HALF of the key." If your ID is a combo (like StudentID + CourseID), then every other column must relate to BOTH parts, not just one.',
            why: 'It prevents weird redundancies. Why repeat the Teacher\'s Name for every single student? The Teacher belongs to the Course, not the Student-Course pair.',
            example: 'If Key = (Student, Course). "Grade" is okay (depends on both). "Teacher Name" is bad (depends only on Course). Move Teacher to a separate Course table.',
            story: `Imagine a locker that requires **Two Keys** to open: a Student Key and a Course Key.
            
            **The Rule:** Anything inside the locker must belong to the *combination* of the Student and the Course.
            
            **The Violation:** You open the locker and find the "Teacher's Name". Wait! The teacher doesn't depend on the specific student. The teacher depends *only* on the Course Key. Why is it locked behind the Student Key too?
            
            **The Fix:** Move the Teacher's Name to a different locker that only requires the Course Key. Now, the 2-Key locker only contains things like "Grade" (which needs both Student + Course).`,
            belAngle: {
                questionStyle: '2NF removes which type of dependency?',
                answer: 'Partial Dependency.',
                confusion: 'This ONLY happens if you have a Composite Key (key made of 2+ cols). If your key is just ID, you are automatically in 2NF.'
            },
            revisionHook: '2NF = whole Key, Not Just a Piece',
            animationType: 'norm_2nf',
            slug: '2nf-partial-dependency',
            mcqs: [
                {
                    id: 38,
                    question: "A table is in 2NF if it is in 1NF and...?",
                    options: [
                        "No Partial Dependencies exist",
                        "No Transitive Dependencies exist",
                        "No Multi-valued Dependencies exist"
                    ],
                    correctIndex: 0,
                    explanation: "All non-key attributes must depend on the FULL Primary Key."
                },
                {
                    id: 39,
                    question: "Partial Dependency occurs when...?",
                    options: [
                        "A non-key attribute depends on part of a composite key",
                        "A key depends on another key",
                        "An attribute depends on a non-key"
                    ],
                    correctIndex: 0,
                    explanation: "It only happens with Composite Keys (Key made of A + B)."
                },
                {
                    id: 40,
                    question: "If a table has a single-column Primary Key, is it automatically in 2NF?",
                    options: [
                        "Yes",
                        "No",
                        "Depends on data"
                    ],
                    correctIndex: 0,
                    explanation: "You can't have a 'partial' dependency if the key has only one part!"
                },
                {
                    id: 41,
                    question: "Which anomaly is reduced by 2NF?",
                    options: [
                        "Update Anomaly",
                        "Read Anomaly",
                        "Deadlock"
                    ],
                    correctIndex: 0,
                    explanation: "By moving partial dependencies to their own table, you update data in one place only."
                },
                {
                    id: 42,
                    question: "To fix a 2NF violation, we usually...?",
                    options: [
                        "Decompose the table into two",
                        "Add more columns",
                        "Delete rows"
                    ],
                    correctIndex: 0,
                    explanation: "Split the table so the partial dependency gets its own full key in a new table."
                }
            ]
        },
        {
            id: 't4-3',
            title: '3NF (No Chain Reactions)',
            definition: '3NF is the "No Messenger" rules. Direct relationships only! If A determines B, and B determines C, then A should not be talking to C directly via B.',
            why: 'This stops daisy-chains of data. If you change a generic Zip Code\'s city, you shouldn\'t have to update it in 5,000 student records.',
            example: 'Student -> Zip Code -> City. This is a chain. Break it! Table 1: (Student, Zip). Table 2: (Zip, City). Now, City is stored only once per Zip.',
            story: `Ideally, the Primary Key implies every column. A -> B.
            
            **The Violation:** You have a chain reaction. "Student ID" implies "Zip Code". And "Zip Code" implies "City".
            
            Effectively: Student -> Zip -> City.
            
            The Student doesn't *directly* determine the City; the Zip Code does. Including "City" in the Student table is like writing "Paris" next to every single person who lives in "75001".
            
            **The Fix:** Cut the chain.
            Table 1: Student -> Zip.
            Table 2: Zip -> City.
            Now "Paris" is written only once in Table 2.`,
            belAngle: {
                questionStyle: 'Transitive dependency must be eliminated for which Normal Form?',
                answer: '3NF.',
                confusion: '2NF removes Partial (Key->Attr chains). 3NF removes Transitive (Attr->Attr chains).'
            },
            revisionHook: '3NF = No A->B->C Chains',
            animationType: 'norm_3nf',
            slug: '3nf-transitive-dependency',
            mcqs: [
                {
                    id: 43,
                    question: "3NF deals with removing...?",
                    options: [
                        "Transitive Dependencies",
                        "Partial Dependencies",
                        "Cyclic Dependencies"
                    ],
                    correctIndex: 0,
                    explanation: "If A -> B and B -> C, then A -> C is a transitive dependency."
                },
                {
                    id: 44,
                    question: "A table is in 3NF if it is in 2NF and...?",
                    options: [
                        "No non-prime attribute determines another non-prime attribute",
                        "All attributes are atomic",
                        "It has no composite keys"
                    ],
                    correctIndex: 0,
                    explanation: "Non-keys should not depend on other non-keys."
                },
                {
                    id: 45,
                    question: "Which of these is a Transitive Dependency (if Key is A)?",
                    options: [
                        "A -> B, B -> C",
                        "A -> B, A -> C",
                        "A -> B, C -> D"
                    ],
                    correctIndex: 0,
                    explanation: "C depends on B, which depends on Key A. C is transitively dependent on A."
                },
                {
                    id: 46,
                    question: "Who said 'The Key, the Whole Key, and Nothing but the Key'?",
                    options: [
                        "Bill Kent (about 3NF)",
                        "Codd",
                        "Date"
                    ],
                    correctIndex: 0,
                    explanation: "It's a famous mnemonic for 3NF."
                },
                {
                    id: 47,
                    question: "If ZipCode defines City, and Student defines ZipCode, where should City be stored?",
                    options: [
                        "In a separate ZipCodes table",
                        "In the Student table",
                        "In a new City table linked to Student"
                    ],
                    correctIndex: 0,
                    explanation: "Store City once per ZipCode, not once per Student."
                }
            ]
        },
        {
            id: 't4-4',
            title: 'BCNF (Strong 3NF)',
            definition: 'BCNF is just a stricter, bossier version of 3NF. It says: "If you want to determine anything, you MUST be a candidate key." No ordinary column gets to dictate values.',
            why: 'Sometimes 3NF misses rare edge cases where a regular column controls a prime key. BCNF cleans up those last few anomalies.',
            example: 'Imagine a "Professor" column determining the "Subject". If Professor isn\'t a unique Key, this table violates BCNF. Make Professor a key in their own table!',
            story: `BCNF is the "Boss" rule.
            
            **The Rule:** If you are powerful enough to determine another column's value, you MUST be a Key (a Boss).
            
            **The Violation:** In a table of (Student, Course, Professor), where Student+Course is the key.
            Suddenly, we realize: "Professor Snape ONLY teaches Potions".
            So, knowing the Professor implies the Course.
            (Professor -> Course).
            
            But wait! Professor is not a Key. He's just a regular column. He shouldn't be bossing the Course around!
            
            **The Fix:** Promote the Professor to his own table where he IS the key. (Professor -> Course).`,
            belAngle: {
                questionStyle: 'BCNF is strictly stronger than?',
                answer: '3NF.',
                confusion: 'Every table in BCNF is in 3NF. But a table in 3NF might NOT be in BCNF.'
            },
            revisionHook: 'BCNF = Boss Must Be A Key',
            animationType: 'norm_bcnf',
            slug: 'bcnf-strong-3nf',
            mcqs: [
                {
                    id: 48,
                    question: "BCNF is a stronger version of...?",
                    options: [
                        "3NF",
                        "2NF",
                        "1NF"
                    ],
                    correctIndex: 0,
                    explanation: "It covers edge cases that 3NF misses."
                },
                {
                    id: 49,
                    question: "For BCNF, if A -> B, then A must be...?",
                    options: [
                        "A Super Key",
                        "A Primary Key",
                        "A Foreign Key"
                    ],
                    correctIndex: 0,
                    explanation: "The determinant (LHS) must ALWAYS be a super key."
                },
                {
                    id: 50,
                    question: "Which of the following creates a BCNF violation?",
                    options: [
                        "A non-key attribute determining a part of a composite key",
                        "A key determining a non-key",
                        "A key determining another key"
                    ],
                    correctIndex: 0,
                    explanation: "If a regular column determines part of the Primary Key, it's 3NF but not BCNF."
                },
                {
                    id: 51,
                    question: "Is every BCNF table also in 3NF?",
                    options: [
                        "Yes",
                        "No",
                        "Sometimes"
                    ],
                    correctIndex: 0,
                    explanation: "Since BCNF is stricter, it automatically satisfies 3NF rules."
                },
                {
                    id: 52,
                    question: "BCNF mainly deals with anomalies in tables that have...?",
                    options: [
                        "Multiple overlapping candidate keys",
                        "Single Primary Key",
                        "No Keys"
                    ],
                    correctIndex: 0,
                    explanation: "It fixes issues where keys share columns (overlap)."
                }
            ]
        },
        {
            id: 't4-5',
            title: '4NF (No Multi-Valued Facts)',
            definition: '4NF handles the problem of "Independent Lists". You cannot store two unrelated lists (like your Hobbies and your Children) in the same table row.',
            why: 'It creates a huge multiplication mess. If you have 3 hobbies and 3 children, the database has to create 9 rows just to list them all. It\'s wasteful.',
            example: 'Jon plays Cricket & Chess. Jon has kids Tom & Jerry. Don\'t mix them. Create a "Hobbies Table" and a "Children Table".',
            story: `Imagine a profile page. You want to list your Hobbies (Chess, Cycling) and your Favorite Foods (Pizza, Burger).
            
            **The Violation:** You try to put them in one table.
            Row 1: Jon, Chess, Pizza
            Row 2: Jon, Cycling, Burger
            
            Wait... does Jon ONLY eat Pizza when playing Chess? No! They are unrelated.
            To be accurate, you'd need:
            Row 1: Jon, Chess, Pizza
            Row 2: Jon, Chess, Burger
            Row 3: Jon, Cycling, Pizza
            Row 4: Jon, Cycling, Burger
            
            You have 4 rows for 2 items each! This is the Cartesian Product explosion.
            
            **The Fix:** Separate tables. One for Hobbies, one for Foods.`,
            belAngle: {
                questionStyle: '4NF deals with which type of dependency?',
                answer: 'Multi-valued Dependency (MVD).',
                confusion: 'MVD is when A ->> B and A ->> C, but B and C have nothing to do with each other.'
            },
            revisionHook: '4NF = Separate Your Lists',
            animationType: 'norm_4nf',
            slug: '4nf-multi-valued-dependency',
            mcqs: [
                {
                    id: 53,
                    question: "4NF eliminates...?",
                    options: [
                        "Multi-valued Dependencies",
                        "Join Dependencies",
                        "Functional Dependencies"
                    ],
                    correctIndex: 0,
                    explanation: "Independent one-to-many relationships shouldn't be mixed."
                },
                {
                    id: 54,
                    question: "Which represents a Multi-valued Dependency?",
                    options: [
                        "A ->> B",
                        "A -> B",
                        "A <-> B"
                    ],
                    correctIndex: 0,
                    explanation: "The double arrow (->>) signifies multi-valued dependency."
                },
                {
                    id: 55,
                    question: "If a user has 3 phones and 3 emails, storing them in one table causes?",
                    options: [
                        "Cartesian Product (Data Explosion)",
                        "Loss of data",
                        "Faster retrieval"
                    ],
                    correctIndex: 0,
                    explanation: "You get 3x3=9 rows to represent simple data."
                }
            ]
        },
        {
            id: 't4-6',
            title: '5NF (Project-Join)',
            definition: '5NF is the "Humpty Dumpty" rule. Sometimes, if you break a table into 2 pieces, you can\'t put it back together perfectly. You might need to break it into 3 pieces to make it work.',
            why: 'It handles very complex 3-way relationships that can\'t be simplified into pairs without losing critical connection info.',
            example: 'A Dealer sells a Product for a specific Company. You cannot just say "Dealer sells Product" and "Dealer works for Company" without losing the specific 3-way deal.',
            story: `This is the 'Humpty Dumpty' problem.
            
            Sometimes, you smash a table into pieces (Decomposition) to fix anomalies. But when you try to glue them back together (Join), you get phantom rows—data that wasn't there before!
            
            5NF ensures that when you break a table, you can reconstruct it *exactly* without losing information or creating fake information. It usually involves complex 3-way relationships (like Agent, Product, Company) that cannot be split into just pairs.`,
            belAngle: {
                questionStyle: '5NF is concerned with?',
                answer: 'Join Dependency (JD).',
                confusion: 'It ensures lossless decomposition of complex relationships.'
            },
            revisionHook: '5NF = Perfect 3-Way Fit',
            animationType: 'norm_5nf',
            slug: '5nf-project-join',
            mcqs: [
                {
                    id: 56,
                    question: "5NF deals with...?",
                    options: [
                        "Join Dependency",
                        "Multi-valued Dependency",
                        "Partial Dependency"
                    ],
                    correctIndex: 0,
                    explanation: "It ensures a table can be reconstructed from its smaller pieces without error."
                },
                {
                    id: 57,
                    question: "A table is in 5NF if...?",
                    options: [
                        "Every Join Dependency is implied by the Candidate Keys",
                        "It is in 4NF",
                        "It has no keys"
                    ],
                    correctIndex: 0,
                    explanation: "This basically means the decomposition is lossless and valid."
                },
                {
                    id: 58,
                    question: "5NF is also known as...?",
                    options: [
                        "Project-Join Normal Form (PJNF)",
                        "Domain-Key Normal Form",
                        "Elementary Normal Form"
                    ],
                    correctIndex: 0,
                    explanation: "Because it focuses on Projections and Joins."
                }
            ]
        }
    ]
};
// Merge Telugu content
module4.topics = module4.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module4_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module4Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module5_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module5Telugu",
    ()=>module5Telugu
]);
const module5Telugu = {
    't5-1': {
        title: 'ACID Properties',
        definition: 'ACID anedi database yokka safety contract. Atomicity, Consistency, Isolation, Durability. Power poyina mee data safe ga undatani idi guarantee istundi.',
        why: 'Money send chesinappudu, mee account nundi cut ayyi, avtali valaki cheru. Madhyalo control pothe, money gayab avvakudadu.',
        example: 'Bank Transfer: "Debit A, Credit B". Atomicity rule: Rendu jaragali, leda emi jaragakudadu. Sagam pani jaragakudadu.',
        story: `Bank Transfer ni "Teleportation" la oohinchukondi.
        
        **Atomicity (All or Nothing):** Money A nundi gayab ayyi B lo prathyaksham avvali. Madhyalo 'hyperspace' lo money miss avvakudadu. Teleport pani cheyakapothe, money malli A daggare undali.
        
        **Consistency (Rules):** Meeku unna balance kante ekkuva pampaleru. Database rules (Laws) ni follow avvalsinde.
        
        **Isolation (Privacy):** Iddaru oke sari oke note ni lagithe, adi chinigipokudadu. Okari tarvata okaru (Queue) ravali.
        
        **Durability (Saved Forever):** Okasari transfer confirm ayite, bank meeda asteroid padina sare, aa record safe ga (hard disk lo) undali.`,
        revisionHook: 'ACID = Safe Transactions'
    },
    't5-2': {
        title: 'Transaction States',
        definition: 'Transaction lifecycle: Active (Working) -> Partially Committed (Done but not saved) -> Committed (Saved Forever). Leda Fails -> Aborted (Undo).',
        why: 'Manam "Rollback" (undo) cheyala leda "Commit" (save) cheyala ani telusukovadaniki ee states vadataru.',
        example: 'Shopping: Cart (Active) -> Checkout (Partial) -> Success (Committed). Payment Fail -> Cancel (Aborted).',
        story: `Online Shopping ni teesukundam.
        
        **Active:** Meeru inka items select chestunnaru. Connection open ga undi.
        
        **Partially Committed:** Meeru "Pay Now" kottaru. Money cut ayindi, kani inka bill raledu. Process inka 'limbo' lo undi.
        
        **Committed:** Order Confirmed. Email vachesindi. Ippudu phone switch off chesina parledu.
        
        **Failed:** Meeru "Pay" kottaru kani internet poyindi.
        
        **Aborted:** System fail ayinattu gurthinchi, money ni malli account lo vesestundi (Rollback).`,
        revisionHook: 'Active -> Partial -> Committed'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module5.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module5",
    ()=>module5
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module5_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module5_telugu.ts [app-ssr] (ecmascript)");
;
const module5 = {
    id: 'm5',
    title: 'Module 5: Transactions',
    priority: 2,
    topics: [
        {
            id: 't5-1',
            title: 'ACID Properties',
            definition: 'ACID is the safety contract of databases. Atomicity, Consistency, Isolation, Durability. It guarantees that your data doesn\'t get corrupted, even if the power fails.',
            why: 'Imagine sending money. You want the money to leave your account AND arrive at the other side. You don\'t want it to vanish in mid-air if the server crashes.',
            example: 'Bank Transfer: "Debit A, Credit B". Atomicity says: Do BOTH, or do NEITHER. No halfway states allowed.',
            story: `Think of a Bank Transfer like teleporting money.
            
            **Atomicity (All or Nothing):** The money disappears from A and appears in B. It shouldn't get lost in hyperspace. If the teleport fails halfway, the money should reappear in A.
            
            **Consistency (Rules):** You can't transfer more money than you have. The laws of physics (Database Constraints) still apply.
            
            **Isolation (Privacy):** If two people try to grab the same dollar bill at the exact same microsecond, they shouldn't tear it in half. They wait in line.
            
            **Durability (Saved Forever):** Once the teleport is confirmed, even if an asteroid hits the bank, the record of the new balance must survive (on a hard drive).`,
            belAngle: {
                questionStyle: 'Which property ensures "all or nothing"?',
                answer: 'Atomicity.',
                confusion: 'Durability saves it forever. Atomicity ensures the steps are treated as one unit.'
            },
            revisionHook: 'A=All/Nothing | C=Rules | I=Privacy | D=Permanent',
            animationType: 'acid',
            breakdown: [
                {
                    label: 'Atomicity',
                    text: 'All or Nothing. Either the entire transaction happens, or none of it does. No halfway states.'
                },
                {
                    label: 'Consistency',
                    text: 'Rules are Law. The database must move from one valid state to another, obeying all constraints.'
                },
                {
                    label: 'Isolation',
                    text: 'Privacy Mode. Transactions happening at the same time shouldn’t peek at or mess with each other.'
                },
                {
                    label: 'Durability',
                    text: 'Written in Stone. Once a transaction is committed, it stays saved even if the power goes out.'
                }
            ],
            slug: 'acid-properties',
            mcqs: [
                {
                    id: 59,
                    question: "Atomicity guarantees that...?",
                    options: [
                        "The transaction is fully completed or not at all",
                        "The database remains consistent",
                        "The data is permanently saved"
                    ],
                    correctIndex: 0,
                    explanation: "Atomicity is the 'All or Nothing' property."
                },
                {
                    id: 60,
                    question: "Which property ensures that a committed transaction is never lost?",
                    options: [
                        "Durability",
                        "Atomicity",
                        "Isolation"
                    ],
                    correctIndex: 0,
                    explanation: "Durability means changes are permanent (written to disk) even if the system crashes."
                },
                {
                    id: 61,
                    question: "Isolation ensures that...?",
                    options: [
                        "Concurrent transactions do not interfere with each other",
                        "Transactions are atomic",
                        "Constraints are enforced"
                    ],
                    correctIndex: 0,
                    explanation: "It treats every transaction as if it's the only one running in the system."
                },
                {
                    id: 62,
                    question: "Consistency in ACID means...?",
                    options: [
                        "Data satisfies all integrity constraints",
                        "Data is always available",
                        "Data is distributed"
                    ],
                    correctIndex: 0,
                    explanation: "The database moves from one valid state to another valid state."
                },
                {
                    id: 63,
                    question: "Who is responsible for Atomicity?",
                    options: [
                        "Transaction Manager",
                        "Recovery Manager",
                        "Query Optimizer"
                    ],
                    correctIndex: 0,
                    explanation: "The Transaction Manager ensures that the transaction is treated as a single unit."
                }
            ]
        },
        {
            id: 't5-2',
            title: 'Transaction States',
            definition: 'A transaction goes through a lifecycle: Active (Working) -> Partially Committed (Done but not saved) -> Committed (Saved Forever). Or it Fails -> Aborts (Undoes everything).',
            why: 'We need to track exactly where we are so we know whether to "Rollback" (undo) or "Commit" (save) if something goes wrong.',
            example: 'It\'s like online shopping. Adding to cart (Active) -> Checkout (Partial) -> Payment Success (Committed). If card declines -> Cancel Order (Aborted).',
            story: `Let's use an **Online Shopping** analogy strictly.
            
            **Active:** You are browsing, adding items to the cart. The connection is open.
            
            **Partially Committed:** You clicked "Pay Now". The money left your bank, but the store hasn't generated the invoice yet. It's in limbo.
            
            **Committed:** The order is Confirmed. You got the email. Even if you turn off your phone now, the order is safe.
            
            **Failed:** You clicked "Pay", but the internet cut out.
            
            **Aborted:** The system sees the failure and auto-refunds your money to the cart. It "rolls back" to before you clicked Pay.`,
            belAngle: {
                questionStyle: 'A transaction reaches which state after the final statement has been executed?',
                answer: 'Partially Committed.',
                confusion: 'It is ONLY "Committed" after the data is physically written to the hard disk safely.'
            },
            revisionHook: 'Active -> Partial -> Committed',
            animationType: 'acid',
            slug: 'transaction-states',
            mcqs: [
                {
                    id: 64,
                    question: "The initial state of a transaction is...?",
                    options: [
                        "Active",
                        "Partially Committed",
                        "Committed"
                    ],
                    correctIndex: 0,
                    explanation: "A transaction starts in the Active state."
                },
                {
                    id: 65,
                    question: "If a transaction fails, it moves to which state?",
                    options: [
                        "Aborted (Failed)",
                        "Committed",
                        "Terminated"
                    ],
                    correctIndex: 0,
                    explanation: "Failure leads to abort/rollback."
                },
                {
                    id: 66,
                    question: "A transaction is 'Committed' when...?",
                    options: [
                        "All changes are permanently saved",
                        "The last statement executes",
                        "The user logs out"
                    ],
                    correctIndex: 0,
                    explanation: "Commit means the changes are durable."
                }
            ]
        }
    ]
};
// Merge Telugu content
module5.topics = module5.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module5_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module5Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module6_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module6Telugu",
    ()=>module6Telugu
]);
const module6Telugu = {
    't6-1': {
        title: 'Select, Where, Order By',
        definition: 'Ivi SQL lo basic tools. SELECT columns ni tistundi, WHERE rows ni filter chestundi, ORDER BY datani sort chestundi.',
        why: 'Data ni vetakadaniki ivi avasaram. "Naaku 90 marks kante ekkuva vachina students kaval, adi kuda rank wise ga" ani adagadaniki ivi vadataru.',
        example: 'SELECT Name FROM Students WHERE Age > 18 ORDER BY Grade;',
        story: `Meeru Pizza order chestunnaru anukondi.
        
        **SELECT (Columns):** Meeku motham box, bill, cover vadd. Meeku kevalam "Pizza mukka (Slice)" mariyu "Toppings" kavali.
        
        **FROM (Table):** Meeru Waiter ki cheppali 'eh kitchen' nundi tevalo (Italian Kitchen nundi, Sushi Bar nundi kaadu).
        
        **WHERE (Rows):** Meeku *anni* pizzas vaddu. Kevalam "Topping = Pepperoni" unna pizzas matrame kavali.
        
        **ORDER BY (Sort):** Waiter pizzas testunnaru. Meeku peddavi mundu kaval? Leda vedi vi munda? Leda cheap vi munda?`,
        revisionHook: 'SELECT cols FROM table WHERE criteria'
    },
    't6-2': {
        title: 'Group By vs Having',
        definition: 'GROUP BY anedi rows ni buckets (Groups) laaga chestundi. HAVING anedi aa buckets ni filter chestundi.',
        why: 'Meeru Average calculate cheyakamunde daanini check cheyaleru. Anduke HAVING avasaram—idi results (summary) meeda pani chestundi, WHERE emo raw data meeda pani chestundi.',
        example: '`GROUP BY Department` chesi average salary kanukkondi. Tarvata `HAVING AVG > 5000` petti rich departments ni select cheyandi.',
        story: `Battalu utiki, arabettaka madata pedtunnaru anukondi.
        
        **WHERE (Filter):** Mundu, chala maisina socks ni padeseyandi. Asalu vatini group kuda cheyoddu. Ikkade filter chesesyandi.
        
        **GROUP BY (Buckets):** Ippudu manchi battalanu kuppalu (piles) ga cheyandi: "Shirts", "Pants", "Socks".
        
        **HAVING (Filter Groups):** Ippudu kuppalanu chudandi. "Naaku 5 items kante takkuva unna kuppalu vaddu" ani meeru anachu. Ikkada meeru okko shirt ni chudatledu, motham kuppani (group) chustunnaru.
        
        Summary: WHERE items ni filter chestundi. HAVING groups ni filter chestundi.`,
        revisionHook: 'WHERE = Items | HAVING = Groups'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module6.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module6",
    ()=>module6
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module6_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module6_telugu.ts [app-ssr] (ecmascript)");
;
const module6 = {
    id: 'm6',
    title: 'Module 6: SQL Basics',
    priority: 2,
    topics: [
        {
            id: 't6-1',
            title: 'Select, Where, Order By',
            definition: 'These are your bread-and-butter commands. SELECT picks columns, WHERE filters rows, and ORDER BY sorts the final list.',
            why: 'Data is useless if you can\'t find what you need. These commands let you ask smart questions like "Show me all high-scoring students, sorted by rank."',
            example: 'SELECT Name FROM Students WHERE Age > 18 ORDER BY Grade;',
            story: `Imagine you are ordering a Pizza.
            
            **SELECT (Columns):** You don't want the whole box, plastic, and receipt. You just want the "Slices" and "Toppings".
            
            **FROM (Table):** You have to tell the waiter *which* kitchen to look in (The Italian Kitchen, not the Sushi Bar).
            
            **WHERE (Rows):** You don't want *every* pizza. You only want the ones "Where Topping = Pepperoni".
            
            **ORDER BY (Sort):** The waiter brings them out. Do you want the biggest pizza first? Or the hottest? Or the cheapest?`,
            belAngle: {
                questionStyle: 'Which clause is used to sort the result?',
                answer: 'ORDER BY.',
                confusion: 'WHERE is for filtering (removing rows). ORDER BY is for arranging (sorting rows).'
            },
            revisionHook: 'SELECT cols FROM table WHERE criteria',
            animationType: 'sql',
            slug: 'sql-select-where',
            mcqs: [
                {
                    id: 67,
                    question: "Which keyword is used to retrieve data?",
                    options: [
                        "SELECT",
                        "GET",
                        "FETCH"
                    ],
                    correctIndex: 0,
                    explanation: "SELECT is the standard SQL command to query data."
                },
                {
                    id: 68,
                    question: "To filter rows, we use...?",
                    options: [
                        "WHERE",
                        "FILTER",
                        "HAVING"
                    ],
                    correctIndex: 0,
                    explanation: "WHERE clause filters records before any grouping."
                },
                {
                    id: 69,
                    question: "To sort the result set, we use...?",
                    options: [
                        "ORDER BY",
                        "SORT BY",
                        "ALIGN"
                    ],
                    correctIndex: 0,
                    explanation: "ORDER BY is used for sorting in Ascending or Descending order."
                },
                {
                    id: 70,
                    question: "Which wildcard selects ALL columns?",
                    options: [
                        "*",
                        "%",
                        "ALL"
                    ],
                    correctIndex: 0,
                    explanation: "SELECT * means select all columns."
                },
                {
                    id: 71,
                    question: "What does DISTINCT do?",
                    options: [
                        "Removes duplicate rows",
                        "Deletes the table",
                        "Sorts the data"
                    ],
                    correctIndex: 0,
                    explanation: "SELECT DISTINCT removes duplicate values from the result."
                }
            ]
        },
        {
            id: 't6-2',
            title: 'Group By vs Having',
            definition: 'GROUP BY mashes rows together into buckets (like "Department"). HAVING allows you to filter those buckets *after* they are formed.',
            why: 'You can\'t check an average before you calculate it! That\'s why we need HAVING—it works on the summary data, while WHERE works on raw data.',
            example: 'First `GROUP BY Department` to find average salary. Then `HAVING AVG(Salary) > 5000` to show only rich departments.',
            story: `Imagine sorting a huge pile of Laundry.
            
            **WHERE (Filter):** First, you throw away all the dirty socks. You don't even want to group them. You filter them OUT individually.
            
            **GROUP BY (Buckets):** Now you group the clean clothes into piles: "Shirts", "Pants", "Socks".
            
            **HAVING (Filter Groups):** Now you look at the piles. You say "I only want piles that have *more than 5 items*". You aren't checking individual shirts anymore; you are checking the size of the *pile*.
            You keep the big piles, and ignore the small ones.
            
            Summary: WHERE filters items. HAVING filters piles.`,
            belAngle: {
                questionStyle: 'Can we use WHERE with aggregate functions (like SUM, AVG)?',
                answer: 'No, use HAVING instead.',
                confusion: 'WHERE filters individual students. HAVING filters whole classes.'
            },
            revisionHook: 'WHERE = Rows | HAVING = Groups',
            animationType: 'sql',
            slug: 'group-by-having',
            mcqs: [
                {
                    id: 72,
                    question: "GROUP BY is used to...?",
                    options: [
                        "Group rows with same values",
                        "Sort rows",
                        "Filter rows"
                    ],
                    correctIndex: 0,
                    explanation: "It groups rows that have the same values into summary rows."
                },
                {
                    id: 73,
                    question: "Which clause filters grouped data?",
                    options: [
                        "HAVING",
                        "WHERE",
                        "FILTER"
                    ],
                    correctIndex: 0,
                    explanation: "HAVING is like WHERE but for groups/aggregates."
                },
                {
                    id: 74,
                    question: "Can WHERE be used with GROUP BY?",
                    options: [
                        "Yes, before GROUP BY",
                        "Yes, after GROUP BY",
                        "No"
                    ],
                    correctIndex: 0,
                    explanation: "WHERE filters rows first, then GROUP BY creates groups, then HAVING filters groups."
                },
                {
                    id: 75,
                    question: "Which function is an Aggregate Function?",
                    options: [
                        "SUM()",
                        "UPPER()",
                        "LEN()"
                    ],
                    correctIndex: 0,
                    explanation: "SUM, AVG, COUNT, MIN, MAX are aggregate functions."
                },
                {
                    id: 76,
                    question: "If you group by 'Department', the result will have...?",
                    options: [
                        "One row per department",
                        "One row per employee",
                        "No rows"
                    ],
                    correctIndex: 0,
                    explanation: "It collapses multiple rows into unique group representatives."
                }
            ]
        }
    ]
};
// Merge Telugu content
module6.topics = module6.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module6_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module6Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module7_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module7Telugu",
    ()=>module7Telugu
]);
const module7Telugu = {
    't7-1': {
        id: 't7-1',
        title: 'Inner, Left, Right, Full Joins (Tables Kalapadam)',
        slug: 'inner-left-right-full-joins-telugu',
        definition: 'Tables ni kalapadame Joins. Inner Join match ayinavi istundi. Left Join left lo unnanni istundi. Full Join annee istundi.',
        why: 'Data split ayyi untundi kabatti, manam kavalsinappudu kalipi chudali.',
        example: 'Inner: Library card unna students matrame. Left: Andaru students, card unna lekapoyina.',
        story: `Joins anevi **Puzzle Pieces** laantivi.
        
        Rendu tables unte (Students, Library Cards):
        
        1. **Inner Join (The Perfect Match):** Puzzle pieces correct ga set ayithe ne teeesukuntam. (Only Students WITH Cards).
        
        2. **Left Join (The "My Side" Bias):** Naa daggara unna pieces (Left Table) annee table meeda pedatha. Pakkana (Right Table) match ayithe ok, lekapothe kali (NULL) ga vadilestam. (All Students, even if they have NO card).
        
        3. **Right Join (The "Other Side" Bias):** Opposite to Left. Right side pieces annee pedatha.
        
        4. **Full Outer Join (The Hoarder):** Naa pieces, nee pieces, annee table meeda padesi kalipeddam. Match ayinavi kalustayi, lenivi vidiga untayi.`,
        revisionHook: 'Inner=Sets lo Common Area'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module7.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module7",
    ()=>module7
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module7_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module7_telugu.ts [app-ssr] (ecmascript)");
;
const module7 = {
    id: 'm7',
    title: 'Module 7: Joins',
    priority: 2,
    topics: [
        {
            id: 't7-1',
            title: 'Inner, Left, Right, Full Joins',
            definition: 'Joins are how we stitch tables back together. Inner Join finds matches. Left Join keeps everyone from the left (even without a match). Full Join keeps absolutely everyone.',
            why: 'Data is split into pieces to save space. Joins let us recombine them dynamically only when we need to see the full picture.',
            example: 'Inner Join: Show me students WITH a library card. Left Join: Show me ALL students, even those who haven\'t borrowed a book yet.',
            story: `Think of **Venn Diagrams** or Puzzle Pieces.
            
            **Inner Join:** The intersection. Only where the two circles overlap. (Only Students who *have* a Library Card).
            
            **Left Join:** The entire Left circle, plus any overlapping part of the Right circle. If there is no overlap, the Right side is blank (NULL). (All Students, whether they have a card or not).
            
            **Right Join:** The entire Right circle.
            
            **Full Outer Join:** Everything in both circles. If they match, great. If not, show them anyway with NULLs on the missing side.`,
            belAngle: {
                questionStyle: 'Which join returns all rows from both tables, filling NULLs where there is no match?',
                answer: 'Full Outer Join.',
                confusion: 'Left Join keeps ALL Left rows. Right Join keeps ALL Right rows. Full Join keeps BOTH.'
            },
            revisionHook: 'Inner=Match | Left=All Left | Full=Everyone',
            animationType: 'joins',
            slug: 'joins-types',
            mcqs: [
                {
                    id: 77,
                    question: "Which join returns only matching rows?",
                    options: [
                        "Inner Join",
                        "Left Join",
                        "Right Join"
                    ],
                    correctIndex: 0,
                    explanation: "Inner Join returns records that have matching values in both tables."
                },
                {
                    id: 78,
                    question: "Left Join returns...?",
                    options: [
                        "All left rows + matched right rows",
                        "All right rows + matched left rows",
                        "Only matched rows"
                    ],
                    correctIndex: 0,
                    explanation: "It keeps everything from the 'Left' table regardless of matches."
                },
                {
                    id: 79,
                    question: "A cross join (Cartesian product) of two tables with 10 rows each produces...?",
                    options: [
                        "100 rows",
                        "20 rows",
                        "10 rows"
                    ],
                    correctIndex: 0,
                    explanation: "10 * 10 = 100 rows."
                },
                {
                    id: 80,
                    question: "Which join returns all rows from both tables?",
                    options: [
                        "Full Outer Join",
                        "Inner Join",
                        "Left Join"
                    ],
                    correctIndex: 0,
                    explanation: "Full Outer Join combines the results of both Left and Right joins."
                },
                {
                    id: 81,
                    question: "If there is no match in a Left Join, the result for the right table is...?",
                    options: [
                        "NULL",
                        "Zero",
                        "Error"
                    ],
                    correctIndex: 0,
                    explanation: "Unmatched columns are filled with NULL."
                }
            ]
        }
    ]
};
// Merge Telugu content
module7.topics = module7.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module7_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module7Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module8_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module8Telugu",
    ()=>module8Telugu
]);
const module8Telugu = {
    't8-1': {
        id: 't8-1',
        title: 'Clustered vs Non-Clustered (Indexing)',
        slug: 'clustered-non-clustered-indexing',
        definition: 'Index anedi shortcut lantidi. Clustered Index ante pustakam lo page numbers order lo undadam. Non-Clustered ante venaka unna index page lantidi.',
        why: 'Prathi sari mottam vetikithe time waste. Index unte direct ga kavalsina chotiki vellochu.',
        example: 'Clustered = Dictionary (Words A-Z untayi). Non-Clustered = Text book index (Topic -> Page No).',
        story: `Indexing anedi **Textbook** laantidi.
        
        **Clustered Index:** Idi Book yokka *Physical Order*. Page 1 tarwatha Page 2 vastundi. 
        Oka book ni okela arrange cheyagalam (Page numberwise). Anduke table ki **Only One** Clustered Index untundi.
        
        **Non-Clustered Index:** Idi book venaka unna **Index Page**.
        "Database" ane word ekkada undi? Page 10, 45, 90 lo undi.
        Ikkada data (words) A-Z order lo untayi, kani actual book lo topics verela untayi.
        Indulo manam "Topic chusi -> Page Number telusukuni -> Actual Page ki vellali".`,
        revisionHook: 'Clustered=Original Book | Non-Clustered=Reference List'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module8.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module8",
    ()=>module8
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module8_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module8_telugu.ts [app-ssr] (ecmascript)");
;
const module8 = {
    id: 'm8',
    title: 'Module 8: Indexing',
    priority: 3,
    topics: [
        {
            id: 't8-1',
            title: 'Clustered vs Non-Clustered',
            definition: 'An Index is a shortcut for finding data. A Clustered Index rearranges the actual book (sorted pages). A Non-Clustered Index is just a reference list at the back of the book.',
            why: 'Without an index, the database has to scan every single row (Full Table Scan) to find "Alice." With an index, it jumps straight to "A".',
            example: 'Clustered = The dictionary itself (words are sorted A-Z). Non-Clustered = The index page in a Textbook (Topic Name -> Page 24).',
            story: `Think of a **Textbook**.
            
            **Clustered Index:** This IS the book. The pages are physically glued in order (Page 1, 2, 3...).
            Because you can only physically sort the pages in ONE way, you can have only **ONE** Clustered Index per table.
            
            **Non-Clustered Index:** This is the "Index" section at the very back of the book.
            It lists topics alphabetically: "Atom... Page 50".
            The topics are sorted A-Z, but the actual pages are not.
            It's a look-up list. You find the topic, get the pointer (Page 50), and then go to the actual page.`,
            belAngle: {
                questionStyle: 'How many clustered indexes can a table have?',
                answer: 'Only One (because data can be physically sorted in only one way).',
                confusion: 'A table can have many non-clustered indexes.'
            },
            revisionHook: 'Clustered = 1 (Physical) | Non-Clustered = Many (Logical)',
            animationType: 'indexing',
            slug: 'indexing-clustered-non-clustered',
            mcqs: [
                {
                    id: 82,
                    question: "A Clustered Index determines the...?",
                    options: [
                        "Physical order of data",
                        "Logical order of data",
                        "Backup schedule"
                    ],
                    correctIndex: 0,
                    explanation: "It sorts the actual data rows on the disk."
                },
                {
                    id: 83,
                    question: "How many Clustered Indexes can a table have?",
                    options: [
                        "One",
                        "Many",
                        "None"
                    ],
                    correctIndex: 0,
                    explanation: "Since data can be physically sorted in only one way, there is only one clustered index."
                },
                {
                    id: 84,
                    question: "A Non-Clustered Index is like...?",
                    options: [
                        "The index at the back of a book",
                        "The table of contents",
                        "The cover of the book"
                    ],
                    correctIndex: 0,
                    explanation: "It points to the location of the data, but doesn't rearrange the data itself."
                }
            ]
        }
    ]
};
// Merge Telugu content
module8.topics = module8.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module8_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module8Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module9_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module9Telugu",
    ()=>module9Telugu
]);
const module9Telugu = {
    't9-1': {
        id: 't9-1',
        title: 'DDL, DML, DCL, TCL (Commands)',
        slug: 'ddl-dml-dcl-tcl-commands',
        definition: 'SQL commands 4 types. DDL illu kattadam lanti structure (Create). DML intlo samanlu pettadam lanti data (Insert). DCL keys evariki ivvalo cheppedi (Grant). TCL lock cheyadam (Commit).',
        why: 'Manam chese pani batti command marutundi. Structure marustunnama? Data marustunnama?',
        example: 'DDL: CREATE Table. DML: INSERT Data. DCL: GRANT Access. TCL: COMMIT Save.',
        story: `Idi oka **House Construction** site anuko.
        
        **DDL (The Architect):** "Ikkada wall kattali, ikkada door pettali." (CREATE, ALTER, DROP). Veellu structure ni define chestaru.
        
        **DML (The Mover):** "Ee room lo sofa pettu, aa chair teesei." (INSERT, UPDATE, DELETE). Veellu lopala unna vasthuvulatho (Data) pani chestaru.
        
        **DCL (The Security Guard):** "Nuvvu lopaliki vellochu, nuvvu velladdu." (GRANT, REVOKE). Veellu permissions chuskuntaru.
        
        **TCL (The Manager):** "Pani aipoyindi, final sign cheyyi." (COMMIT, ROLLBACK). Work ni save chestaru ledha cancel chestaru.`,
        revisionHook: 'DDL=Construction | DML=Furniture'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module9.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module9",
    ()=>module9
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module9_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module9_telugu.ts [app-ssr] (ecmascript)");
;
const module9 = {
    id: 'm9',
    title: 'Module 9: DB Languages',
    priority: 3,
    topics: [
        {
            id: 't9-1',
            title: 'DDL, DML, DCL, TCL',
            definition: 'SQL commands come in flavors. DDL builds the structure (Tables). DML manages the content (Data). DCL handles security (Passwords). TCL manages safety (Commits).',
            why: 'It helps to know intent. If you use DDL, you are changing the ARCHITECTURE. If you use DML, you are changing the RECORDS.',
            example: 'DDL = "Build a Garage" (CREATE). DML = "Park the Car" (INSERT). DCL = "Give Keys" (GRANT). TCL = "Save Game" (COMMIT).',
            story: `Think of a **Construction Site**.
            
            **DDL (Data Definition - The Architect):** Builds the walls, floors, and rooms. (CREATE, ALTER, DROP, TRUNCATE).
            
            **DML (Data Manipulation - The Interior Designer):** Puts furniture inside the rooms. Doesn't touch the walls, just moves the stuff inside. (INSERT, UPDATE, DELETE).
            
            **DCL (Data Control - The Security):** Decides who gets the keys to enter the house. (GRANT, REVOKE).
            
            **TCL (Transaction Control - The Manager):** Signs off on the work. "Okay, this room is finished, Save it." (COMMIT, ROLLBACK).`,
            belAngle: {
                questionStyle: 'TRUNCATE is which type of command?',
                answer: 'DDL (Data Definition Language).',
                confusion: 'TRUNCATE looks like a delete, but it resets the table structure internally, so it is DDL. DELETE is DML.'
            },
            revisionHook: 'DDL=Structure | DML=Data | DCL=Permissions | TCL=Savepoints',
            animationType: 'languages',
            slug: 'db-languages-ddl-dml',
            mcqs: [
                {
                    id: 85,
                    question: "Which of the following is a DDL command?",
                    options: [
                        "CREATE",
                        "INSERT",
                        "SELECT"
                    ],
                    correctIndex: 0,
                    explanation: "CREATE defines the structure (schema) of the database."
                },
                {
                    id: 86,
                    question: "DELETE is a ... command?",
                    options: [
                        "DML",
                        "DDL",
                        "DCL"
                    ],
                    correctIndex: 0,
                    explanation: "DELETE manipulates the data within the table."
                },
                {
                    id: 87,
                    question: "GRANT and REVOKE are examples of...?",
                    options: [
                        "DCL",
                        "TCL",
                        "DML"
                    ],
                    correctIndex: 0,
                    explanation: "Data Control Language (DCL) manages permissions."
                }
            ]
        }
    ]
};
// Merge Telugu content
module9.topics = module9.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module9_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module9Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module10_telugu.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module10Telugu",
    ()=>module10Telugu
]);
const module10Telugu = {
    't10-1': {
        id: 't10-1',
        title: 'Triggers (Automatic Action)',
        slug: 'triggers-automatic-action',
        definition: 'Trigger anedi oka "Magic Trap". Epudaithe manam data ni Insert/Delete chestamo, idi automatic ga activate ayyi vere pani chestundi.',
        why: 'Prathi sari manual ga check cheyakunda, important panulu (like logging, backup) automatic ga jaragadaniki.',
        example: 'Delete Student -> Trigger copies student to "Deleted Bin" automatically.',
        story: `Idi oka **Motion Sensor Light** laantidi.
        
        Nuvvu switch on cheyyalsina avasaram ledu.
        Evaraina room loki enter ayithe (INSERT event), sensor gurthu patti light vestundi (Action).
        
        Alaage, Database lo evaraina "Salary Table" ni touch chesthe chalu, Trigger activate ayyi "Security Log" lo 'Evaro salary marcharu' ani rasestundi.
        Idi automatic guard laantidi.`,
        revisionHook: 'Trigger = Auto-Pilot Action'
    }
};
}),
"[project]/studytheskill-next/src/courses/dbms/data/data_module10.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "module10",
    ()=>module10
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module10_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module10_telugu.ts [app-ssr] (ecmascript)");
;
const module10 = {
    id: 'm10',
    title: 'Module 10: Triggers',
    priority: 3,
    topics: [
        {
            id: 't10-1',
            title: 'Triggers & Cursors',
            definition: 'A Trigger is a "magic trap" that waits for an event. When you Insert, Update, or Delete, it springs into action automatically without you asking.',
            why: 'Great for automation! You don\'t want to trust users to remember to log changes. The database does it for you in the background.',
            example: 'If someone deletes a "Student", the Trigger automatically copies their file to a "Deleted Students Archive" for safety.',
            story: `Think of a **Motion Sensor Light**.
            
            You don't have to flip the switch.
            The moment you walk into the room (**Event**: INSERT/UPDATE), the light turns on automatically (**Action**).
            
            In a database:
            The moment someone changes a Salary (**Event**), the Trigger wakes up and writes an entry in the Audit Log (**Action**). "Hey, User X changed the salary!".
            It happens behind the scenes, instantly.`,
            belAngle: {
                questionStyle: 'A special kind of stored procedure that executes automatically is?',
                answer: 'Trigger.',
                confusion: 'Procedures must be called explicitly (EXEC). Triggers fire implicitly (Auto).'
            },
            revisionHook: 'Trigger = Automatic Auto-Pilot',
            animationType: 'triggers',
            slug: 'triggers-cursors',
            mcqs: [
                {
                    id: 88,
                    question: "A Trigger executes when...?",
                    options: [
                        "An event (Insert/Update/Delete) occurs",
                        "The user calls it",
                        "The database starts"
                    ],
                    correctIndex: 0,
                    explanation: "It is event-driven and runs automatically."
                },
                {
                    id: 89,
                    question: "Triggers are often used for...?",
                    options: [
                        "Auditing and logging changes",
                        "Creating tables",
                        "Backup recovery"
                    ],
                    correctIndex: 0,
                    explanation: "They are great for tracking who changed what automatically."
                },
                {
                    id: 90,
                    question: "Can a Trigger return a value?",
                    options: [
                        "No",
                        "Yes",
                        "Only integers"
                    ],
                    correctIndex: 0,
                    explanation: "Triggers do not return values; they perform actions."
                }
            ]
        }
    ]
};
// Merge Telugu content
module10.topics = module10.topics.map((topic)=>({
        ...topic,
        telugu: __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module10_telugu$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module10Telugu"][topic.id]
    }));
}),
"[project]/studytheskill-next/src/courses/dbms/data/flashcards.ts [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "FLASHCARDS",
    ()=>FLASHCARDS
]);
const FLASHCARDS = [
    {
        category: 'Basics',
        front: 'Data Independence',
        back: 'Ability to modify schema at one level without changing the level above it.'
    },
    {
        category: 'ACID',
        front: 'Atomicity',
        back: 'All or Nothing. Transaction happens completely or not at all.'
    },
    {
        category: 'ACID',
        front: 'Durability',
        back: 'Committed data is saved permanently, even after power loss.'
    },
    {
        category: 'Keys',
        front: 'Candidate Key',
        back: 'Minimal super key. Can become Primary Key.'
    },
    {
        category: 'Keys',
        front: 'Foreign Key',
        back: 'Maintains referential integrity between two tables.'
    },
    {
        category: 'ER Model',
        front: 'Weak Entity',
        back: 'Entity with no PK. Represented by Double Rectangle.'
    },
    {
        category: 'ER Model',
        front: 'Derived Attribute',
        back: 'Calculated from another attribute. Dashed Oval.'
    },
    {
        category: 'Normal Forms',
        front: '1NF',
        back: 'Atomic Values only (No lists in cells).'
    },
    {
        category: 'Normal Forms',
        front: '2NF',
        back: '1NF + No Partial Dependency.'
    },
    {
        category: 'Normal Forms',
        front: '3NF',
        back: '2NF + No Transitive Dependency.'
    },
    {
        category: 'Normal Forms',
        front: 'BCNF',
        back: '3NF + LHS of every dependency is a Super Key.'
    },
    {
        category: 'Normal Forms',
        front: '4NF',
        back: 'BCNF + No Multi-valued Dependencies (Independent Lists).'
    },
    {
        category: 'Normal Forms',
        front: '5NF',
        back: '4NF + No Join Dependency (Lossless 3-way split).'
    },
    {
        category: 'Joins',
        front: 'Left Outer Join',
        back: 'Returns ALL rows from Left table + Matches from Right.'
    },
    {
        category: 'Languages',
        front: 'DDL',
        back: 'Create, Alter, Drop, Truncate (Structure).'
    },
    {
        category: 'Triggers',
        front: 'Trigger',
        back: 'Code that runs automatically on Insert/Update/Delete.'
    }
];
}),
"[project]/studytheskill-next/src/courses/dbms/data/index.ts [app-ssr] (ecmascript) <locals>", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "COURSE_MODULES",
    ()=>COURSE_MODULES
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module_roadmap$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module_roadmap.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module1.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module2.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module3.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module4.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module5.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module6.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module7.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module8.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module9.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module10$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/data_module10.ts [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$flashcards$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/studytheskill-next/src/courses/dbms/data/flashcards.ts [app-ssr] (ecmascript)");
;
;
;
;
;
;
;
;
;
;
;
const COURSE_MODULES = [
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module_roadmap$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["roadmapModule"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module1$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module1"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module2$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module2"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module3$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module3"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module4$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module4"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module5$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module5"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module6$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module6"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module7$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module7"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module8$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module8"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module9$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module9"],
    __TURBOPACK__imported__module__$5b$project$5d2f$studytheskill$2d$next$2f$src$2f$courses$2f$dbms$2f$data$2f$data_module10$2e$ts__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["module10"]
];
;
}),
];

//# sourceMappingURL=studytheskill-next_src_courses_dbms_data_7b27333b._.js.map