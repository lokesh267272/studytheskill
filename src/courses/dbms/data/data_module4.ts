import { Module } from '../../../types';
import { module4Telugu } from './data_module4_telugu';

export const module4: Module = {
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
                confusion: '1NF is purely about structure/atomicity. If you see commas in a cell, it\'s NOT 1NF.',
            },
            revisionHook: '1NF = One Value Only',
            animationType: 'norm_1nf',
            slug: '1nf-atomicity',
            mcqs: [
                {
                    id: 35,
                    question: "1NF requires that all attributes must contain...?",
                    options: ["Atomic Values", "Lists of Values", "Composite Values"],
                    correctIndex: 0,
                    explanation: "Atomicity mean cannot be further divided."
                },
                {
                    id: 36,
                    question: "Which of these violations prevents a table from being in 1NF?",
                    options: ["Repeating Groups/Arrays", "Partial Dependency", "Transitive Dependency"],
                    correctIndex: 0,
                    explanation: "Storing multiple values in a single cell (like 'Red, Blue') violates 1NF."
                },
                {
                    id: 37,
                    question: "To convert a table to 1NF, you should...?",
                    options: ["Create a separate row for each value", "Delete the column", "Merge columns"],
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
                confusion: 'This ONLY happens if you have a Composite Key (key made of 2+ cols). If your key is just ID, you are automatically in 2NF.',
            },
            revisionHook: '2NF = whole Key, Not Just a Piece',
            animationType: 'norm_2nf',
            slug: '2nf-partial-dependency',
            mcqs: [
                {
                    id: 38,
                    question: "A table is in 2NF if it is in 1NF and...?",
                    options: ["No Partial Dependencies exist", "No Transitive Dependencies exist", "No Multi-valued Dependencies exist"],
                    correctIndex: 0,
                    explanation: "All non-key attributes must depend on the FULL Primary Key."
                },
                {
                    id: 39,
                    question: "Partial Dependency occurs when...?",
                    options: ["A non-key attribute depends on part of a composite key", "A key depends on another key", "An attribute depends on a non-key"],
                    correctIndex: 0,
                    explanation: "It only happens with Composite Keys (Key made of A + B)."
                },
                {
                    id: 40,
                    question: "If a table has a single-column Primary Key, is it automatically in 2NF?",
                    options: ["Yes", "No", "Depends on data"],
                    correctIndex: 0,
                    explanation: "You can't have a 'partial' dependency if the key has only one part!"
                },
                {
                    id: 41,
                    question: "Which anomaly is reduced by 2NF?",
                    options: ["Update Anomaly", "Read Anomaly", "Deadlock"],
                    correctIndex: 0,
                    explanation: "By moving partial dependencies to their own table, you update data in one place only."
                },
                {
                    id: 42,
                    question: "To fix a 2NF violation, we usually...?",
                    options: ["Decompose the table into two", "Add more columns", "Delete rows"],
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
                confusion: '2NF removes Partial (Key->Attr chains). 3NF removes Transitive (Attr->Attr chains).',
            },
            revisionHook: '3NF = No A->B->C Chains',
            animationType: 'norm_3nf',
            slug: '3nf-transitive-dependency',
            mcqs: [
                {
                    id: 43,
                    question: "3NF deals with removing...?",
                    options: ["Transitive Dependencies", "Partial Dependencies", "Cyclic Dependencies"],
                    correctIndex: 0,
                    explanation: "If A -> B and B -> C, then A -> C is a transitive dependency."
                },
                {
                    id: 44,
                    question: "A table is in 3NF if it is in 2NF and...?",
                    options: ["No non-prime attribute determines another non-prime attribute", "All attributes are atomic", "It has no composite keys"],
                    correctIndex: 0,
                    explanation: "Non-keys should not depend on other non-keys."
                },
                {
                    id: 45,
                    question: "Which of these is a Transitive Dependency (if Key is A)?",
                    options: ["A -> B, B -> C", "A -> B, A -> C", "A -> B, C -> D"],
                    correctIndex: 0,
                    explanation: "C depends on B, which depends on Key A. C is transitively dependent on A."
                },
                {
                    id: 46,
                    question: "Who said 'The Key, the Whole Key, and Nothing but the Key'?",
                    options: ["Bill Kent (about 3NF)", "Codd", "Date"],
                    correctIndex: 0,
                    explanation: "It's a famous mnemonic for 3NF."
                },
                {
                    id: 47,
                    question: "If ZipCode defines City, and Student defines ZipCode, where should City be stored?",
                    options: ["In a separate ZipCodes table", "In the Student table", "In a new City table linked to Student"],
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
                confusion: 'Every table in BCNF is in 3NF. But a table in 3NF might NOT be in BCNF.',
            },
            revisionHook: 'BCNF = Boss Must Be A Key',
            animationType: 'norm_bcnf',
            slug: 'bcnf-strong-3nf',
            mcqs: [
                {
                    id: 48,
                    question: "BCNF is a stronger version of...?",
                    options: ["3NF", "2NF", "1NF"],
                    correctIndex: 0,
                    explanation: "It covers edge cases that 3NF misses."
                },
                {
                    id: 49,
                    question: "For BCNF, if A -> B, then A must be...?",
                    options: ["A Super Key", "A Primary Key", "A Foreign Key"],
                    correctIndex: 0,
                    explanation: "The determinant (LHS) must ALWAYS be a super key."
                },
                {
                    id: 50,
                    question: "Which of the following creates a BCNF violation?",
                    options: ["A non-key attribute determining a part of a composite key", "A key determining a non-key", "A key determining another key"],
                    correctIndex: 0,
                    explanation: "If a regular column determines part of the Primary Key, it's 3NF but not BCNF."
                },
                {
                    id: 51,
                    question: "Is every BCNF table also in 3NF?",
                    options: ["Yes", "No", "Sometimes"],
                    correctIndex: 0,
                    explanation: "Since BCNF is stricter, it automatically satisfies 3NF rules."
                },
                {
                    id: 52,
                    question: "BCNF mainly deals with anomalies in tables that have...?",
                    options: ["Multiple overlapping candidate keys", "Single Primary Key", "No Keys"],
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
                confusion: 'MVD is when A ->> B and A ->> C, but B and C have nothing to do with each other.',
            },
            revisionHook: '4NF = Separate Your Lists',
            animationType: 'norm_4nf',
            slug: '4nf-multi-valued-dependency',
            mcqs: [
                {
                    id: 53,
                    question: "4NF eliminates...?",
                    options: ["Multi-valued Dependencies", "Join Dependencies", "Functional Dependencies"],
                    correctIndex: 0,
                    explanation: "Independent one-to-many relationships shouldn't be mixed."
                },
                {
                    id: 54,
                    question: "Which represents a Multi-valued Dependency?",
                    options: ["A ->> B", "A -> B", "A <-> B"],
                    correctIndex: 0,
                    explanation: "The double arrow (->>) signifies multi-valued dependency."
                },
                {
                    id: 55,
                    question: "If a user has 3 phones and 3 emails, storing them in one table causes?",
                    options: ["Cartesian Product (Data Explosion)", "Loss of data", "Faster retrieval"],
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
                confusion: 'It ensures lossless decomposition of complex relationships.',
            },
            revisionHook: '5NF = Perfect 3-Way Fit',
            animationType: 'norm_5nf',
            slug: '5nf-project-join',
            mcqs: [
                {
                    id: 56,
                    question: "5NF deals with...?",
                    options: ["Join Dependency", "Multi-valued Dependency", "Partial Dependency"],
                    correctIndex: 0,
                    explanation: "It ensures a table can be reconstructed from its smaller pieces without error."
                },
                {
                    id: 57,
                    question: "A table is in 5NF if...?",
                    options: ["Every Join Dependency is implied by the Candidate Keys", "It is in 4NF", "It has no keys"],
                    correctIndex: 0,
                    explanation: "This basically means the decomposition is lossless and valid."
                },
                {
                    id: 58,
                    question: "5NF is also known as...?",
                    options: ["Project-Join Normal Form (PJNF)", "Domain-Key Normal Form", "Elementary Normal Form"],
                    correctIndex: 0,
                    explanation: "Because it focuses on Projections and Joins."
                }
            ]
        }
    ]
};

// Merge Telugu content
module4.topics = module4.topics.map(topic => ({
    ...topic,
    telugu: module4Telugu[topic.id]
}));
