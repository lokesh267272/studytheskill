import { Module } from '../../../types';
import { module6Telugu } from './data_module6_telugu';

export const module6: Module = {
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
                confusion: 'WHERE is for filtering (removing rows). ORDER BY is for arranging (sorting rows).',
            },
            revisionHook: 'SELECT cols FROM table WHERE criteria',
            animationType: 'sql',
            slug: 'sql-select-where',
            mcqs: [
                {
                    id: 67,
                    question: "Which keyword is used to retrieve data?",
                    options: ["SELECT", "GET", "FETCH"],
                    correctIndex: 0,
                    explanation: "SELECT is the standard SQL command to query data."
                },
                {
                    id: 68,
                    question: "To filter rows, we use...?",
                    options: ["WHERE", "FILTER", "HAVING"],
                    correctIndex: 0,
                    explanation: "WHERE clause filters records before any grouping."
                },
                {
                    id: 69,
                    question: "To sort the result set, we use...?",
                    options: ["ORDER BY", "SORT BY", "ALIGN"],
                    correctIndex: 0,
                    explanation: "ORDER BY is used for sorting in Ascending or Descending order."
                },
                {
                    id: 70,
                    question: "Which wildcard selects ALL columns?",
                    options: ["*", "%", "ALL"],
                    correctIndex: 0,
                    explanation: "SELECT * means select all columns."
                },
                {
                    id: 71,
                    question: "What does DISTINCT do?",
                    options: ["Removes duplicate rows", "Deletes the table", "Sorts the data"],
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
                confusion: 'WHERE filters individual students. HAVING filters whole classes.',
            },
            revisionHook: 'WHERE = Rows | HAVING = Groups',
            animationType: 'sql',
            slug: 'group-by-having',
            mcqs: [
                {
                    id: 72,
                    question: "GROUP BY is used to...?",
                    options: ["Group rows with same values", "Sort rows", "Filter rows"],
                    correctIndex: 0,
                    explanation: "It groups rows that have the same values into summary rows."
                },
                {
                    id: 73,
                    question: "Which clause filters grouped data?",
                    options: ["HAVING", "WHERE", "FILTER"],
                    correctIndex: 0,
                    explanation: "HAVING is like WHERE but for groups/aggregates."
                },
                {
                    id: 74,
                    question: "Can WHERE be used with GROUP BY?",
                    options: ["Yes, before GROUP BY", "Yes, after GROUP BY", "No"],
                    correctIndex: 0,
                    explanation: "WHERE filters rows first, then GROUP BY creates groups, then HAVING filters groups."
                },
                {
                    id: 75,
                    question: "Which function is an Aggregate Function?",
                    options: ["SUM()", "UPPER()", "LEN()"],
                    correctIndex: 0,
                    explanation: "SUM, AVG, COUNT, MIN, MAX are aggregate functions."
                },
                {
                    id: 76,
                    question: "If you group by 'Department', the result will have...?",
                    options: ["One row per department", "One row per employee", "No rows"],
                    correctIndex: 0,
                    explanation: "It collapses multiple rows into unique group representatives."
                }
            ]
        }
    ]
};

// Merge Telugu content
module6.topics = module6.topics.map(topic => ({
    ...topic,
    telugu: module6Telugu[topic.id]
}));
