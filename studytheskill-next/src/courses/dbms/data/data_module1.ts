import { Module } from '../../../types';
import { module1Telugu } from './data_module1_telugu';

export const module1: Module = {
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
                confusion: 'Remember: It manages the DATA, not the computer hardware or the OS itself.',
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
                    options: ["To design operating systems", "To manage, store, and retrieve data efficiently", "To create graphical user interfaces"],
                    correctIndex: 1,
                    explanation: "DBMS is essentially a software that acts as an interface between the database and end users or application programs."
                },
                {
                    id: 2,
                    question: "Which of the following is NOT a DBMS example?",
                    options: ["MySQL", "Oracle", "Microsoft Excel"],
                    correctIndex: 2,
                    explanation: "Excel is a spreadsheet software, not a full-fledged Database Management System."
                },
                {
                    id: 3,
                    question: "Why is DBMS preferred over File Systems?",
                    options: ["It prevents data redundancy", "It is cheaper", "It is easier to install"],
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
                confusion: 'Logical is WHAT data we store. Physical is HOW we store it (bytes/magnetic spots).',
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
                    options: ["Physical Level", "Logical Level", "View Level"],
                    correctIndex: 1,
                    explanation: "Logical level defines the structure and constraints of data."
                },
                {
                    id: 5,
                    question: "Physical Data Independence means...",
                    options: ["Changing the conceptual schema without changing the external schema", "Changing the physical storage without affecting the conceptual schema", "Changing the view level without changing the physical level"],
                    correctIndex: 1,
                    explanation: "You can change hard drives or file organizations without breaking the logical structure."
                },
                {
                    id: 6,
                    question: "The user interacts primarily with which level?",
                    options: ["Physical Level", "Conceptual Level", "View Level"],
                    correctIndex: 2,
                    explanation: "The View Level is the external level tailored for end users."
                },
                {
                    id: 7,
                    question: "Hiding the complexity of implementation is called?",
                    options: ["Data Abstraction", "Data Mining", "Data Science"],
                    correctIndex: 0,
                    explanation: "Abstraction hides the complex details of how data is stored."
                },
                {
                    id: 8,
                    question: "Logical Data Independence is generally...?",
                    options: ["Easier to achieve than Physical", "Harder to achieve than Physical", "Impossible to achieve"],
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
                confusion: 'Schema = The Skeleton (Static). Instance = The Flesh/Data (Dynamic).',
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
                    options: ["Database Instance", "Database Schema", "Data Values"],
                    correctIndex: 1,
                    explanation: "Schema is the structural design (blueprint) which is static."
                },
                {
                    id: 10,
                    question: "The data in the database at a specific moment in time is called...?",
                    options: ["Schema", "Instance", "Independence"],
                    correctIndex: 1,
                    explanation: "Instance is the snapshot of data at a particular instant."
                },
                {
                    id: 11,
                    question: "Variable declaration in programming is analogous to?",
                    options: ["Instance", "Schema", "Query"],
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
                confusion: 'SQL is for strict tables. NoSQL is for flexible data (like JSON, documents, graphs).',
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
                    options: ["Relational Database (SQL)", "NoSQL Database", "Distributed Database"],
                    correctIndex: 0,
                    explanation: "Relational databases (like MySQL) use a strict table structure."
                },
                {
                    id: 23,
                    question: "NoSQL databases are best suited for...?",
                    options: ["Structured banking data", "Unstructured or changing data (like social media)", "Complex mathematical calculations"],
                    correctIndex: 1,
                    explanation: "NoSQL deals well with messy, unstructured data like posts, comments, and images."
                },
                {
                    id: 24,
                    question: "What is a Distributed Database?",
                    options: ["A database on a single computer", "A database spread across multiple computers/locations", "A database that is distributed for free"],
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
                confusion: '2-Tier is direct access (faster but less secure). 3-Tier has a server in the middle (slower but safer).',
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
                    options: ["Nobody", "Application Server", "Operating System"],
                    correctIndex: 1,
                    explanation: "The Application Layer (Server) processes requests before touching the data."
                },
                {
                    id: 26,
                    question: "Which architecture is most secure for the internet?",
                    options: ["1-Tier", "2-Tier", "3-Tier"],
                    correctIndex: 2,
                    explanation: "3-Tier is safest because users cannot touch the database directly."
                },
                {
                    id: 27,
                    question: "What is an example of 1-Tier architecture?",
                    options: ["Facebook", "ATM Machine", "An Excel file on your laptop"],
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
                confusion: 'Programmers build the app. The DBA manages the database itself (security, backups).',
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
                    options: ["Naive User", "Application Programmer", "Database Administrator (DBA)"],
                    correctIndex: 2,
                    explanation: "The DBA controls access, security, and maintenance."
                },
                {
                    id: 29,
                    question: "A 'Naive User' is someone who...?",
                    options: ["Writes SQL queries", "Uses the application without knowing SQL", "Designs the database"],
                    correctIndex: 1,
                    explanation: "Naive users (like you browsing Amazon) just click buttons; they don't code."
                },
                {
                    id: 30,
                    question: "Who writes the code that connects the app to the database?",
                    options: ["Application Programmer", "DBA", "End User"],
                    correctIndex: 0,
                    explanation: "Programmers write the software that interacts with the database."
                }
            ]
        }
    ]
};

// Merge Telugu content
module1.topics = module1.topics.map(topic => ({
    ...topic,
    telugu: module1Telugu[topic.id]
}));
