import { Module } from '../../../types';
import { module3Telugu } from './data_module3_telugu';

export const module3: Module = {
    id: 'm3',
    title: 'Module 3: ER Model (Detailed)',
    priority: 1,
    topics: [
        {
            id: 't3-1',
            title: 'ER Symbols & Attributes',
            definition: 'ER (Entity-Relationship) Diagrams are like the architectural blueprints for a database. We draw Rectangles for things (Entities), Ovals for details (Attributes), and Diamonds for actions (Relationships).',
            why: 'You wouldn\'t build a house without a drawing first, right? Same for databases. We map it out visually before writing a single line of code.',
            example: 'A Rectangle labeled "Student" has Ovals connected to it like "Name", "Age", and "Marks".',
            belAngle: {
                questionStyle: 'In an ER diagram, an attribute that can be divided into sub-parts is called?',
                answer: 'Composite Attribute.',
                confusion: 'Don\'t confuse Composite (parts of one thing) with Multivalued (many different things like numbers).',
            },
            revisionHook: 'Rect=Thing | Oval=Detail | Diamond=Action',
            animationType: 'er',
            slug: 'er-symbols-attributes',
            story: `Imagine an Architect's Blueprint.
            
            **Entities (Rectangles):** These are the "Main Things". E.g., Student, Teacher, Course.
            
            **Attributes (Ovals):** These are the "Details". Student has Name, Age, Roll No. Teacher has Salary, Subject.
            
            **Relationships (Diamonds):** These are the "Actions". Student 'Learns' Course. Teacher 'Teaches' Student.
            
            Before you create a database, if you draw an ER diagram, you get a clear idea. Otherwise, it's like building a house and realizing, "Oops! I forgot the kitchen!"`,
            mcqs: [
                {
                    id: 22,
                    question: "In an ER Diagram, a rectangle represents...?",
                    options: ["Attribute", "Entity Set", "Relationship"],
                    correctIndex: 1,
                    explanation: "Rectangles are used for Entity Sets."
                },
                {
                    id: 23,
                    question: "Ellipses (Ovals) are used to represent...?",
                    options: ["Entities", "Attributes", "Relationships"],
                    correctIndex: 1,
                    explanation: "Ellipses represent attributes (properties) of an entity."
                },
                {
                    id: 24,
                    question: "A Diamond shape represents...?",
                    options: ["Relationship", "Weak Entity", "Multivalued Attribute"],
                    correctIndex: 0,
                    explanation: "Diamonds represent the relationship between entities."
                },
                {
                    id: 25,
                    question: "A Primary Key attribute is usually represented by...?",
                    options: ["Dashed Ellipse", "Underlined Ellipse", "Double Ellipse"],
                    correctIndex: 1,
                    explanation: "Underlining the text inside the oval denotes a primary key."
                },
                {
                    id: 26,
                    question: "Which symbol represents a Weak Entity?",
                    options: ["Double Rectangle", "Dashed Rectangle", "Double Diamond"],
                    correctIndex: 0,
                    explanation: "A double-bordered rectangle indicates a Weak Entity Set."
                }
            ]
        },
        {
            id: 't3-2',
            title: 'Advanced Attributes',
            definition: 'Sometimes data is special. A Derived Attribute (Dashed Oval) is calculated math (like Age). A Multi-valued Attribute (Double Oval) is a list (like Phone Numbers).',
            why: 'Real life is complex! People have multiple phone numbers, and everyone gets older every year. Our diagram needs special symbols to handle these changing facts.',
            example: 'We don\'t store "Age" because it changes. We store "Birth Date" and calculate Age (Derived). For phones, we might have Home, Mobile, and Work (Multi-valued).',
            belAngle: {
                questionStyle: 'A dashed ellipse represents which type of attribute?',
                answer: 'Derived Attribute.',
                confusion: 'Double Oval = Multi-valued (Many items). Dashed Oval = Derived (Calculated item).',
            },
            revisionHook: 'Dashed = Calculated | Double = List',
            animationType: 'er',
            slug: 'advanced-attributes',
            story: `Imagine filling out a Government Form.
            
            **Derived Attribute (Dashed Oval):** If the form asks for "Age", you might write 20 today. Next year, that's wrong. That's why they ask for "Date of Birth". The system auto-calculates Age. This calculation is a Derived Attribute.
            
            **Multi-valued Attribute (Double Oval):** If they ask for "Phone Number", what if you have 2? You need 2 lines. In a database, this needs special treatment (Double Oval), otherwise only the first number gets saved.
            
            **Composite Attribute:** "Address" isn't just one line. It has H.No, Street, City, Zip... parts. This is a Composite Attribute.`,
            mcqs: [
                {
                    id: 27,
                    question: "An attribute that can have multiple values is shown by...?",
                    options: ["Double Oval", "Dashed Oval", "Rectangle"],
                    correctIndex: 0,
                    explanation: "Double Oval = Multi-valued (like Phone numbers: [123, 456])."
                },
                {
                    id: 28,
                    question: "Attributes that are calculated from others are called...?",
                    options: ["Derived Attributes", "Composite Attributes", "Simple Attributes"],
                    correctIndex: 0,
                    explanation: "Age is derived from DateOfBirth."
                },
                {
                    id: 29,
                    question: "Address (Street, City, Zip) is an example of...?",
                    options: ["Composite Attribute", "Derived Attribute", "Multivalued Attribute"],
                    correctIndex: 0,
                    explanation: "Composite attributes can be divided into smaller sub-parts."
                }
            ]
        },
        {
            id: 't3-3',
            title: 'Relationships & Weak Entities',
            definition: 'A Weak Entity (Double Rectangle) is like a dependent child—it cannot exist efficiently without a parent (Strong Entity). It needs the parent\'s key to be identified.',
            why: 'Imagine a "Transaction" record. It makes no sense without the "Bank Account" it belongs to. If the Account is deleted, the Transaction loses its meaning.',
            example: 'An "Employee" is a Strong Entity. Their "Dependent" (family member for insurance) is a Weak Entity—they are only in the system because of the Employee.',
            belAngle: {
                questionStyle: 'The relationship between a strong and a weak entity is denoted by?',
                answer: 'Double Diamond (Identifying Relationship).',
                confusion: 'Weak entities don\'t have a Primary Key. They only have a "Partial Key" (dashed underline) and rely on the Strong entity.',
            },
            revisionHook: 'Double Rect = Weak (Needs Parent)',
            animationType: 'er',
            slug: 'relationships-weak-entities',
            story: `Let's look at a Bank Transaction.
            
            **Strong Entity:** "Bank Account". It has an Account Number (PK). It can exist independently.
            
            **Weak Entity:** "Transaction" (Deposit/Withdrawal). It doesn't have its own key. It has a Transaction ID, but if you don't know *which account* it belongs to, it's useless.
            
            If you close your Account (Delete Strong Entity), your transaction history (Weak Entity) should also be deleted. Otherwise, you have 'ghost transactions'. This dependency is the **Double Diamond** relationship.`,
            mcqs: [
                {
                    id: 30,
                    question: "A Weak Entity depends on...?",
                    options: ["Its own Primary Key", "A Strong (Identifying) Entity", "A Foreign Key in another database"],
                    correctIndex: 1,
                    explanation: "It cannot exist without being linked to a Strong Entity."
                },
                {
                    id: 31,
                    question: "Does a Weak Entity have a Primary Key?",
                    options: ["Yes", "No, it has a Partial Key", "No, it has no keys at all"],
                    correctIndex: 1,
                    explanation: "It has a discriminator (partial key) that works only in combination with the Strong Entity's key."
                },
                {
                    id: 32,
                    question: "The discriminator of a weak entity is represented by?",
                    options: ["Solid Underline", "Dashed Underline", "No Underline"],
                    correctIndex: 1,
                    explanation: "Dashed underline indicates the partial key."
                },
                {
                    id: 33,
                    question: "The relationship linking a weak entity to its owner is called?",
                    options: ["Identifying Relationship", "Weak Relationship", "Recursive Relationship"],
                    correctIndex: 0,
                    explanation: "It's often shown as a Double Diamond."
                },
                {
                    id: 34,
                    question: "If the Strong Entity is deleted, what happens to the Weak Entity?",
                    options: ["It remains as orphan", "It is also deleted", "It becomes strong"],
                    correctIndex: 1,
                    explanation: "Since it existence-dependent, it usually gets deleted (Cascade Delete)."
                }
            ]
        }
    ]
};

// Merge Telugu content
module3.topics = module3.topics.map(topic => ({
    ...topic,
    telugu: module3Telugu[topic.id]
}));
