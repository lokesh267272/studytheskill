import { Module } from '../../../types';
import { module2Telugu } from './data_module2_telugu';

export const module2: Module = {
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
                confusion: 'A Primary Key identifies a row in ITS OWN table. A Foreign Key points to ANOTHER table.',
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
                    options: ["Unique and Not Null", "Unique and Nullable", "Duplicate and Not Null"],
                    correctIndex: 0,
                    explanation: "Primary Key uniquely identifies a record, so it cannot be duplicate or empty."
                },
                {
                    id: 13,
                    question: "A Foreign Key is used to...?",
                    options: ["Identify a record uniquely", "Establish a relationship between two tables", "Perform mathematical calculations"],
                    correctIndex: 1,
                    explanation: "Foreign Keys link data in one table to the data in another table."
                },
                {
                    id: 14,
                    question: "Can a Foreign Key contain NULL values?",
                    options: ["Yes, always", "No, never", "Yes, unless it is part of a Primary Key"],
                    correctIndex: 2,
                    explanation: "Standard Foreign Keys can be NULL, meaning no relationship exists for that row."
                },
                {
                    id: 15,
                    question: "Which key acts as a reference in another table?",
                    options: ["Primary Key", "Candidate Key", "Foreign Key"],
                    correctIndex: 2,
                    explanation: "It 'references' the Primary Key of another table."
                },
                {
                    id: 16,
                    question: "How many Primary Keys can a table have?",
                    options: ["Only one", "As many as needed", "Two"],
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
                confusion: 'Every Candidate Key is a Super Key. But not every Super Key is a Candidate Key (because Super Keys can have junk/extra columns).',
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
                    options: ["Any Super Key", "A Minimal Super Key", "A Maximal Super Key"],
                    correctIndex: 1,
                    explanation: "It is the smallest subset of a super key that can uniquely identify a tuple."
                },
                {
                    id: 18,
                    question: "Which statement is TRUE?",
                    options: ["Every Super Key is a Candidate Key", "Every Candidate Key is a Super Key", "Every Primary Key is a Super Key but not a Candidate Key"],
                    correctIndex: 1,
                    explanation: "Candidate keys are special Super Keys (minimal ones). So all Candidate Keys are Super Keys."
                },
                {
                    id: 19,
                    question: "If {ID, Email} is a Super Key, and {ID} is also a Super Key, then...?",
                    options: ["{ID, Email} is a Candidate Key", "{ID} is a Candidate Key", "Both are Candidate Keys"],
                    correctIndex: 1,
                    explanation: "{ID, Email} is not minimal because we can remove 'Email' and still identify the row."
                },
                {
                    id: 20,
                    question: "Can a table have multiple Candidate Keys?",
                    options: ["Yes", "No", "Only if there is no Primary Key"],
                    correctIndex: 0,
                    explanation: "Yes, you can have multiple candidates (e.g., ID, Email, Phone), but you pick one as Primary."
                },
                {
                    id: 21,
                    question: "Are NULL values allowed in a Candidate Key?",
                    options: ["Yes, depending on DBMS rules", "No, never", "Only one NULL allowed"],
                    correctIndex: 0,
                    explanation: "Generally, candidate keys should not be null, but standard definition is about uniqueness. PK is strictly Not Null."
                }
            ]
        }
    ]
};

// Merge Telugu content
module2.topics = module2.topics.map(topic => ({
    ...topic,
    telugu: module2Telugu[topic.id]
}));
