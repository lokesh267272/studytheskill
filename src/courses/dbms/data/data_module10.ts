import { Module } from '../../../types';
import { module10Telugu } from './data_module10_telugu';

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
            story: `Think of a **Motion Sensor Light**.
            
            You don't have to flip the switch.
            The moment you walk into the room (**Event**: INSERT/UPDATE), the light turns on automatically (**Action**).
            
            In a database:
            The moment someone changes a Salary (**Event**), the Trigger wakes up and writes an entry in the Audit Log (**Action**). "Hey, User X changed the salary!".
            It happens behind the scenes, instantly.`,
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

// Merge Telugu content
module10.topics = module10.topics.map(topic => ({
    ...topic,
    telugu: module10Telugu[topic.id]
}));
