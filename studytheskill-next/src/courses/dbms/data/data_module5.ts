import { Module } from '../../../types';
import { module5Telugu } from './data_module5_telugu';

export const module5: Module = {
    id: 'm5',
    title: 'Module 5: Transactions',
    priority: 2,
    topics: [
        {
            id: 't5-1',
            title: 'ACID Properties',
            definition: 'ACID is the safety contract of databases. Atomicity, Consistency, Isolation, Durability. It guarantees that your data doesn\'t get corrupted, even if the power fails.',
            why: 'Imagine sending money. You want the money to leave your account AND arrive at the other side. You don\'t want it to vanish in mid-air if the server crashes.',
            example: 'Bank Transfer: "Debit A, Credit B". Atomicity says: Do BOTH, or do NEITHER. No halfway states allowed.',
            story: `Think of a Bank Transfer like teleporting money.
            
            **Atomicity (All or Nothing):** The money disappears from A and appears in B. It shouldn't get lost in hyperspace. If the teleport fails halfway, the money should reappear in A.
            
            **Consistency (Rules):** You can't transfer more money than you have. The laws of physics (Database Constraints) still apply.
            
            **Isolation (Privacy):** If two people try to grab the same dollar bill at the exact same microsecond, they shouldn't tear it in half. They wait in line.
            
            **Durability (Saved Forever):** Once the teleport is confirmed, even if an asteroid hits the bank, the record of the new balance must survive (on a hard drive).`,
            belAngle: {
                questionStyle: 'Which property ensures "all or nothing"?',
                answer: 'Atomicity.',
                confusion: 'Durability saves it forever. Atomicity ensures the steps are treated as one unit.',
            },
            revisionHook: 'A=All/Nothing | C=Rules | I=Privacy | D=Permanent',
            animationType: 'acid',
            breakdown: [
                { label: 'Atomicity', text: 'All or Nothing. Either the entire transaction happens, or none of it does. No halfway states.' },
                { label: 'Consistency', text: 'Rules are Law. The database must move from one valid state to another, obeying all constraints.' },
                { label: 'Isolation', text: 'Privacy Mode. Transactions happening at the same time shouldn’t peek at or mess with each other.' },
                { label: 'Durability', text: 'Written in Stone. Once a transaction is committed, it stays saved even if the power goes out.' }
            ],
            slug: 'acid-properties',
            mcqs: [
                {
                    id: 59,
                    question: "Atomicity guarantees that...?",
                    options: ["The transaction is fully completed or not at all", "The database remains consistent", "The data is permanently saved"],
                    correctIndex: 0,
                    explanation: "Atomicity is the 'All or Nothing' property."
                },
                {
                    id: 60,
                    question: "Which property ensures that a committed transaction is never lost?",
                    options: ["Durability", "Atomicity", "Isolation"],
                    correctIndex: 0,
                    explanation: "Durability means changes are permanent (written to disk) even if the system crashes."
                },
                {
                    id: 61,
                    question: "Isolation ensures that...?",
                    options: ["Concurrent transactions do not interfere with each other", "Transactions are atomic", "Constraints are enforced"],
                    correctIndex: 0,
                    explanation: "It treats every transaction as if it's the only one running in the system."
                },
                {
                    id: 62,
                    question: "Consistency in ACID means...?",
                    options: ["Data satisfies all integrity constraints", "Data is always available", "Data is distributed"],
                    correctIndex: 0,
                    explanation: "The database moves from one valid state to another valid state."
                },
                {
                    id: 63,
                    question: "Who is responsible for Atomicity?",
                    options: ["Transaction Manager", "Recovery Manager", "Query Optimizer"],
                    correctIndex: 0,
                    explanation: "The Transaction Manager ensures that the transaction is treated as a single unit."
                }
            ]
        },
        {
            id: 't5-2',
            title: 'Transaction States',
            definition: 'A transaction goes through a lifecycle: Active (Working) -> Partially Committed (Done but not saved) -> Committed (Saved Forever). Or it Fails -> Aborts (Undoes everything).',
            why: 'We need to track exactly where we are so we know whether to "Rollback" (undo) or "Commit" (save) if something goes wrong.',
            example: 'It\'s like online shopping. Adding to cart (Active) -> Checkout (Partial) -> Payment Success (Committed). If card declines -> Cancel Order (Aborted).',
            story: `Let's use an **Online Shopping** analogy strictly.
            
            **Active:** You are browsing, adding items to the cart. The connection is open.
            
            **Partially Committed:** You clicked "Pay Now". The money left your bank, but the store hasn't generated the invoice yet. It's in limbo.
            
            **Committed:** The order is Confirmed. You got the email. Even if you turn off your phone now, the order is safe.
            
            **Failed:** You clicked "Pay", but the internet cut out.
            
            **Aborted:** The system sees the failure and auto-refunds your money to the cart. It "rolls back" to before you clicked Pay.`,
            belAngle: {
                questionStyle: 'A transaction reaches which state after the final statement has been executed?',
                answer: 'Partially Committed.',
                confusion: 'It is ONLY "Committed" after the data is physically written to the hard disk safely.',
            },
            revisionHook: 'Active -> Partial -> Committed',
            animationType: 'acid',
            slug: 'transaction-states',
            mcqs: [
                {
                    id: 64,
                    question: "The initial state of a transaction is...?",
                    options: ["Active", "Partially Committed", "Committed"],
                    correctIndex: 0,
                    explanation: "A transaction starts in the Active state."
                },
                {
                    id: 65,
                    question: "If a transaction fails, it moves to which state?",
                    options: ["Aborted (Failed)", "Committed", "Terminated"],
                    correctIndex: 0,
                    explanation: "Failure leads to abort/rollback."
                },
                {
                    id: 66,
                    question: "A transaction is 'Committed' when...?",
                    options: ["All changes are permanently saved", "The last statement executes", "The user logs out"],
                    correctIndex: 0,
                    explanation: "Commit means the changes are durable."
                }
            ]
        }
    ]
};

// Merge Telugu content
module5.topics = module5.topics.map(topic => ({
    ...topic,
    telugu: module5Telugu[topic.id]
}));
