import { Module } from '../../../types';
import { module7Telugu } from './data_module7_telugu';

export const module7: Module = {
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
                confusion: 'Left Join keeps ALL Left rows. Right Join keeps ALL Right rows. Full Join keeps BOTH.',
            },
            revisionHook: 'Inner=Match | Left=All Left | Full=Everyone',
            animationType: 'joins',
            slug: 'joins-types',
            mcqs: [
                {
                    id: 77,
                    question: "Which join returns only matching rows?",
                    options: ["Inner Join", "Left Join", "Right Join"],
                    correctIndex: 0,
                    explanation: "Inner Join returns records that have matching values in both tables."
                },
                {
                    id: 78,
                    question: "Left Join returns...?",
                    options: ["All left rows + matched right rows", "All right rows + matched left rows", "Only matched rows"],
                    correctIndex: 0,
                    explanation: "It keeps everything from the 'Left' table regardless of matches."
                },
                {
                    id: 79,
                    question: "A cross join (Cartesian product) of two tables with 10 rows each produces...?",
                    options: ["100 rows", "20 rows", "10 rows"],
                    correctIndex: 0,
                    explanation: "10 * 10 = 100 rows."
                },
                {
                    id: 80,
                    question: "Which join returns all rows from both tables?",
                    options: ["Full Outer Join", "Inner Join", "Left Join"],
                    correctIndex: 0,
                    explanation: "Full Outer Join combines the results of both Left and Right joins."
                },
                {
                    id: 81,
                    question: "If there is no match in a Left Join, the result for the right table is...?",
                    options: ["NULL", "Zero", "Error"],
                    correctIndex: 0,
                    explanation: "Unmatched columns are filled with NULL."
                }
            ]
        }
    ]
};

// Merge Telugu content
module7.topics = module7.topics.map(topic => ({
    ...topic,
    telugu: module7Telugu[topic.id]
}));
