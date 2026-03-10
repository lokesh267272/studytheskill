import { Module } from '../../../types';

export const roadmapModule: Module = {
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
                confusion: 'A roadmap is a guide, not a replacement for practice and revision.',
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
            animationType: 'dbms_roadmap',
        },
    ],
};
