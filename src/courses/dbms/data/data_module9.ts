import { Module } from '../../../types';
import { module9Telugu } from './data_module9_telugu';

export const module9: Module = {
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
                confusion: 'TRUNCATE looks like a delete, but it resets the table structure internally, so it is DDL. DELETE is DML.',
            },
            revisionHook: 'DDL=Structure | DML=Data | DCL=Permissions | TCL=Savepoints',
            animationType: 'languages',
            slug: 'db-languages-ddl-dml',
            mcqs: [
                {
                    id: 85,
                    question: "Which of the following is a DDL command?",
                    options: ["CREATE", "INSERT", "SELECT"],
                    correctIndex: 0,
                    explanation: "CREATE defines the structure (schema) of the database."
                },
                {
                    id: 86,
                    question: "DELETE is a ... command?",
                    options: ["DML", "DDL", "DCL"],
                    correctIndex: 0,
                    explanation: "DELETE manipulates the data within the table."
                },
                {
                    id: 87,
                    question: "GRANT and REVOKE are examples of...?",
                    options: ["DCL", "TCL", "DML"],
                    correctIndex: 0,
                    explanation: "Data Control Language (DCL) manages permissions."
                }
            ]
        }
    ]
};

// Merge Telugu content
module9.topics = module9.topics.map(topic => ({
    ...topic,
    telugu: module9Telugu[topic.id]
}));
