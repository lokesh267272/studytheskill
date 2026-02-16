import { Module } from '../../../types';

export const module10: Module = {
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
            belAngle: {
                questionStyle: 'A special kind of stored procedure that executes automatically is?',
                answer: 'Trigger.',
                confusion: 'Procedures must be called explicitly (EXEC). Triggers fire implicitly (Auto).',
            },
            revisionHook: 'Trigger = Automatic Auto-Pilot',
            animationType: 'triggers',
            slug: 'triggers-cursors',
            mcqs: [
                {
                    id: 88,
                    question: "A Trigger executes when...?",
                    options: ["An event (Insert/Update/Delete) occurs", "The user calls it", "The database starts"],
                    correctIndex: 0,
                    explanation: "It is event-driven and runs automatically."
                },
                {
                    id: 89,
                    question: "Triggers are often used for...?",
                    options: ["Auditing and logging changes", "Creating tables", "Backup recovery"],
                    correctIndex: 0,
                    explanation: "They are great for tracking who changed what automatically."
                },
                {
                    id: 90,
                    question: "Can a Trigger return a value?",
                    options: ["No", "Yes", "Only integers"],
                    correctIndex: 0,
                    explanation: "Triggers do not return values; they perform actions."
                }
            ]
        }
    ]
};
