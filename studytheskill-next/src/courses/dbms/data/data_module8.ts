import { Module } from '../../../types';
import { module8Telugu } from './data_module8_telugu';

export const module8: Module = {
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
                confusion: 'A table can have many non-clustered indexes.',
            },
            revisionHook: 'Clustered = 1 (Physical) | Non-Clustered = Many (Logical)',
            animationType: 'indexing',
            slug: 'indexing-clustered-non-clustered',
            mcqs: [
                {
                    id: 82,
                    question: "A Clustered Index determines the...?",
                    options: ["Physical order of data", "Logical order of data", "Backup schedule"],
                    correctIndex: 0,
                    explanation: "It sorts the actual data rows on the disk."
                },
                {
                    id: 83,
                    question: "How many Clustered Indexes can a table have?",
                    options: ["One", "Many", "None"],
                    correctIndex: 0,
                    explanation: "Since data can be physically sorted in only one way, there is only one clustered index."
                },
                {
                    id: 84,
                    question: "A Non-Clustered Index is like...?",
                    options: ["The index at the back of a book", "The table of contents", "The cover of the book"],
                    correctIndex: 0,
                    explanation: "It points to the location of the data, but doesn't rearrange the data itself."
                }
            ]
        }
    ]
};

// Merge Telugu content
module8.topics = module8.topics.map(topic => ({
    ...topic,
    telugu: module8Telugu[topic.id]
}));
