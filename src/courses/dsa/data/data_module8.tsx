import React from 'react';
import { motion } from 'framer-motion';
import { SectionType, ContentSection } from '../types';
import {
    HashFunctionDemo,
    CollisionDemo,
    ChainingDemo,
    LinearProbingDemo,
    HashingComparison
} from '../components/HashingVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CheckCircle } from 'lucide-react';

const staggerParent = { initial: {}, animate: { staggerChildren: 0.08, delayChildren: 0.05 } };
const itemUp = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };
const slotIn = { initial: { opacity: 0, scale: 0.92 }, animate: { opacity: 1, scale: 1 }, transition: { duration: 0.25 } };

const MODULE_NAME = "Module 8: Hashing";

export const module8Data: ContentSection[] = [
    {
        id: '801',
        module: MODULE_NAME,
        title: 'Introduction to Hashing (The Valet Parking)',
        shortTitle: '1. Introduction',
        type: SectionType.INTRO,
        slug: 'intro-to-hashing',
        definition: "Hashing is a way to store and find data quickly by turning a key (like a word or number) into an index in a table. You use the key to get the index, then go straight to that spot.",
        why: "Hashing gives you very fast lookups. Instead of checking every item one by one, you jump to the right place. Programs use it for things like storing passwords safely, finding variable names in code, and caching data so it loads faster.",
        example: "Imagine valet parking. You give your keys and get a ticket that says 'Spot 5'. When you come back, you go straight to Spot 5. You do not walk row by row. The ticket is like the hash: it tells you exactly where to go.",
        story: `Let's build this from the ground up.

**The Valet Parking Analogy**
Picture a huge parking lot. Without hashing, you would have to walk row by row to find your car. With hashing, you give your keys (the input). The valet gives you a ticket number (the hash). Your car is in that spot. To get it back, you go straight to that spot. No searching.

**The Hash Table (The Parking Lot)**
The hash table is the parking lot. It is an array. We do not fill it in order 0, 1, 2, 3. We fill it based on the hash. So you might have a car at index 2 and another at index 5. The hash function decides which spot each key gets.

**Key → Hash → Index**
You have a key (e.g. the word "Apple" or the number 105). The hash function turns it into an index (e.g. 5). We store the value at that index. Later, we use the same key, get the same index, and go straight there. That is why search can be O(1) on average.`,
        revisionHook: "Hashing = key → hash function → index. Hash table = array where we store by index. Fast find and insert when the hash spreads keys evenly.",
        belAngle: {
            questionStyle: "What is hashing used for, and how does it get fast lookups?",
            answer: "Hashing is used for fast storage and search. It turns a key into an index in a table. You go straight to that index instead of scanning every item, so average time is O(1).",
            confusion: "Do not confuse hashing with sorting. Hashing does not keep data in order. It only gives you a quick way to find by key. Use a BST if you need sorted data."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <motion.p className="text-base sm:text-xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.3 }}>
                    Imagine <Highlight>Valet Parking</Highlight>.
                </motion.p>
                <SketchCard title="The Instant Retrieval">
                    <p className="text-sm sm:text-base">Usually, to find your car in a big lot, you would walk row by row (O(n)).</p>
                    <p className="mt-2 text-blue-600 font-bold text-sm sm:text-base">With hashing:</p>
                    <ul className="list-disc pl-5 sm:pl-6 text-xs sm:text-sm space-y-0.5">
                        <li>You give your keys (input).</li>
                        <li>The valet gives you a ticket #5 (the hash).</li>
                        <li>Your car is in Spot #5.</li>
                        <li>To get it back, you go straight to Spot #5. No searching!</li>
                    </ul>
                </SketchCard>
                <motion.div
                    className="flex justify-center items-center gap-2 sm:gap-4 text-base sm:text-xl font-bold font-hand my-4 sm:my-6 bg-gray-50 p-3 sm:p-4 border rounded flex-wrap"
                    variants={staggerParent}
                    initial="initial"
                    animate="animate"
                >
                    <motion.div variants={itemUp}>"Apple" (Key)</motion.div>
                    <motion.span variants={itemUp}>→</motion.span>
                    <motion.div variants={itemUp} className="bg-black text-white px-1.5 sm:px-2 rounded text-sm sm:text-base">Hash Fn</motion.div>
                    <motion.span variants={itemUp}>→</motion.span>
                    <motion.div variants={itemUp} className="text-green-600">Index 5</motion.div>
                </motion.div>
                <p className="text-xs sm:text-sm">A hash table is just an array where we use math (the hash function) to find the index. We do not fill it in order. We fill it by the hash.</p>
                <div className="bg-white p-3 sm:p-4 border-2 border-black rounded flex flex-col items-center overflow-hidden">
                    <p className="mb-3 sm:mb-4 text-center text-xs sm:text-sm px-1">Slots can be filled in any order based on the hash.</p>
                    <motion.div
                        className="w-full flex justify-center gap-0.5 sm:gap-1 border-b-2 border-gray-200 pb-3 sm:pb-4 mb-3 sm:mb-4 overflow-x-auto min-w-0"
                        variants={staggerParent}
                        initial="initial"
                        animate="animate"
                    >
                        {[0, 1, 2, 3, 4, 5].map(i => (
                            <motion.div key={i} className="flex flex-col items-center shrink-0" variants={slotIn}>
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 border border-gray-400 flex items-center justify-center text-[10px] sm:text-xs ${i === 2 || i === 5 ? 'bg-blue-200' : 'bg-gray-50'}`}>
                                    {i === 2 ? '🚗' : i === 5 ? '🚙' : ''}
                                </div>
                                <span className="text-[9px] sm:text-[10px]">{i}</span>
                            </motion.div>
                        ))}
                    </motion.div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 801, question: "Hashing is mainly used for?", options: ["Sorting", "Fast search and insert", "Recursion"], correctIndex: 1, explanation: "It gives O(1) average time for find and insert." },
            { id: 802, question: "A hash table is based on which data structure?", options: ["Array", "Linked List", "Tree"], correctIndex: 0, explanation: "It uses an array for storage." },
            { id: 803, question: "Hashing converts a key into?", options: ["A value", "An index", "A linked list"], correctIndex: 1, explanation: "An integer index for the array." }
        ]
    },
    {
        id: '802',
        module: MODULE_NAME,
        title: 'Hash Function and Collisions',
        shortTitle: '2. Hash Function & Collisions',
        type: SectionType.VISUALIZATION,
        definition: "The hash function is the formula that turns a key into an index. A collision is when two different keys get the same index. We cannot avoid collisions if the table is finite, so we need a way to handle them (chaining or probing).",
        why: "A good hash function spreads keys evenly so we get fast lookups. If it always returns the same index, everything piles in one place and we lose the speed of hashing. Collisions are normal; we just need a clear strategy to handle them.",
        story: `**The hash function**
The hash function takes a key and returns an index. A simple example is modulo: Spot = Key % TotalSpots. So if the key is 105 and we have 10 spots, 105 % 10 = 5. The key goes to spot 5.

**Goal: spread keys evenly**
We want keys to go to different slots. If the hash function always returns 0, every key would go to slot 0. Then we would have one long list and search becomes slow (O(n)). A good hash function spreads keys so that on average each slot has few items.

**Collisions**
Sometimes two keys get the same index. For example 105 and 25: 105 % 10 = 5 and 25 % 10 = 5. Both want spot 5. That is a collision. We cannot avoid collisions when the table has limited size. So we need a rule: either put more than one item at the same slot (chaining) or find another empty slot (probing).`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base">The hash function is the formula that assigns the spot. A collision is when two keys get the same spot.</p>
                <SketchCard title="Simple logic: Modulo">
                    <p className="text-center text-base sm:text-lg font-mono">Spot = Key % TotalSpots</p>
                    <p className="text-center text-xs sm:text-sm text-gray-500 mt-1 sm:mt-2">Example: Key 105, 10 spots. 105 % 10 = Spot 5.</p>
                </SketchCard>
                <div className="w-full min-w-0">
                    <HashFunctionDemo />
                </div>
                <div className="text-xs sm:text-sm bg-gray-100 p-2 sm:p-3 border border-black rounded">
                    <strong>Goal:</strong> Spread keys evenly. Do not put everyone in spot 0! If the hash always returns 0, everything piles in one bucket and we lose speed.
                </div>
                <p className="text-base sm:text-xl text-red-600 font-bold">When two keys get the same spot: that is a collision.</p>
                <div className="w-full min-w-0">
                    <CollisionDemo />
                </div>
                <SketchCard title="What happened?">
                    <p className="text-sm sm:text-base">Two different keys (e.g. 105 and 25) both got spot 5. We cannot avoid this when the table is finite. We need a strategy: chaining or probing.</p>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 804, question: "The job of the hash function is to?", options: ["Sort data", "Map key to index", "Compress data"], correctIndex: 1, explanation: "It finds the position in the table." },
            { id: 805, question: "A good hash function should?", options: ["Be slow", "Spread keys evenly", "Always return 0"], correctIndex: 1, explanation: "So we get fewer collisions." },
            { id: 806, question: "A collision is when?", options: ["The table is empty", "Two keys map to the same index", "The key is too large"], correctIndex: 1, explanation: "Two items want the same slot." }
        ]
    },
    {
        id: '803',
        module: MODULE_NAME,
        title: 'Handling Collisions',
        shortTitle: '3. Handling Collisions',
        type: SectionType.VISUALIZATION,
        definition: "We handle collisions in two main ways: Chaining (keep a list at each slot so more than one item can live there) and Linear Probing (if the slot is full, try the next slot, then the next, until you find an empty one). Linear probing can cause clustering (many used slots in a row).",
        why: "Collisions will happen. Chaining is simple and works well when the list at each slot stays short. Linear probing keeps everything in the array but if many slots in a row get full, finding an empty slot can take longer (clustering).",
        story: `**Chaining (list at each slot)**
If spot 5 is full, we do not move the first item. We add the new item to a list at spot 5. So one slot can hold many items (like bunk beds in a room). We use a linked list at that index. Search: go to the index, then walk the list if needed.

**Linear probing (try next door)**
If spot 5 is full, we try spot 6. If that is full, we try 7, then 8, and so on until we find an empty slot. The problem is clustering: when many slots in a row get full, you may have to step through many slots to find an empty one. So performance can get worse when the table is full.`,
        content: (
            <div className="space-y-8 sm:space-y-12">
                <div className="min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                        <div className="bg-blue-600 text-white w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full font-bold text-sm shrink-0">1</div>
                        <h4 className="font-bold text-base sm:text-xl text-blue-600">Separate Chaining (list at each slot)</h4>
                    </div>
                    <p className="mb-3 sm:mb-4 text-xs sm:text-sm bg-blue-50 p-2 sm:p-3 border-l-4 border-blue-500">
                        <strong>Idea:</strong> If spot 5 is full, keep a list at that index. Add the new item to the list. One slot can hold many items (like a linked list).
                    </p>
                    <div className="w-full min-w-0">
                        <ChainingDemo />
                    </div>
                </div>
                <div className="border-t-2 border-dashed border-gray-400 pt-6 sm:pt-8 min-w-0">
                    <div className="flex items-center gap-1.5 sm:gap-2 mb-1.5 sm:mb-2 flex-wrap">
                        <div className="bg-purple-600 text-white w-7 h-7 sm:w-8 sm:h-8 flex items-center justify-center rounded-full font-bold text-sm shrink-0">2</div>
                        <h4 className="font-bold text-base sm:text-xl text-purple-600">Linear Probing (try next slot)</h4>
                    </div>
                    <p className="mb-3 sm:mb-4 text-xs sm:text-sm bg-purple-50 p-2 sm:p-3 border-l-4 border-purple-500">
                        <strong>Idea:</strong> Spot 5 full? Try 6. Full? Try 7. Keep going until you find an empty slot.
                        <br /><strong>Problem:</strong> Clustering. When many used slots are in a row, you may have to walk far to find an empty one.
                    </p>
                    <div className="w-full min-w-0">
                        <LinearProbingDemo />
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 807, question: "Chaining uses which structure at each slot?", options: ["Array", "Linked list", "Stack"], correctIndex: 1, explanation: "A list can hold many items at one index." },
            { id: 808, question: "Linear probing can suffer from?", options: ["Clustering", "Using too much memory", "Being too complex"], correctIndex: 0, explanation: "Filled slots can bunch together." }
        ]
    },
    {
        id: '804',
        module: MODULE_NAME,
        title: 'Load Factor and Rehashing',
        shortTitle: '4. Load Factor & Rehashing',
        type: SectionType.CONCEPT,
        definition: "Load factor is how full the table is: (number of elements) / (table size). Keep it below about 0.7. If it gets too high, make a bigger table and rehash everything so that lookups stay fast.",
        why: "When the table is too full, collisions go up and probing or long chains make search slow. Resizing and rehashing when load factor is high keeps average performance good.",
        story: `**What is load factor?**
Load factor = number of elements in the table / size of the table. So if you have 7 items and the table has 10 slots, load factor = 0.7.

**Why it matters**
If the table is almost full (e.g. load factor 0.9), finding an empty slot (for probing) or walking a long chain takes longer. So we keep load factor below about 0.7.

**What to do when it gets high**
Build a bigger table. Then take every key, run the hash function again with the new size, and put each item in its new slot. That is rehashing. After that, the table is less crowded and lookups are fast again.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <div className="text-center bg-gray-50 p-3 sm:p-4 border-2 border-black rounded">
                    <span className="text-lg sm:text-2xl font-bold font-mono break-words">Load factor = Elements / Table size</span>
                </div>
                <p className="text-sm sm:text-base">Keep load factor below about 0.7. If the table is 70% full or more, finding an empty slot (probing) or a short chain gets harder.</p>
                <div className="bg-yellow-100 p-3 sm:p-4 border-l-4 border-yellow-500 text-sm sm:text-base">
                    <strong>Fix:</strong> Make a bigger table and rehash. Put every key through the hash function again with the new size and store it in the new table.
                </div>
            </div>
        ),
        mcqs: [
            { id: 809, question: "Load factor is?", options: ["Table size / Elements", "Elements / Table size"], correctIndex: 1, explanation: "How full the table is." },
            { id: 810, question: "A high load factor leads to?", options: ["Faster search", "More collisions", "Less space used"], correctIndex: 1, explanation: "The table is too full." }
        ]
    },
    {
        id: '805',
        module: MODULE_NAME,
        title: 'Complexity (Time and Space)',
        shortTitle: '5. Complexity',
        type: SectionType.CONCEPT,
        definition: "On average, search and insert in a hash table are O(1). In the worst case (e.g. many keys in one slot or one long chain), they can be O(n). Space is O(n): we use a table that can be larger than the number of items to keep collisions low.",
        why: "We trade some extra space (empty slots) for speed. When the hash spreads keys well and load factor is low, we get O(1) on average. When things pile up in one place, we can hit O(n).",
        story: `**Time: average vs worst**
Average case: the hash spreads keys, so we go to one slot (and maybe a short list or a few steps). So search and insert are O(1) on average.

Worst case: if many keys go to the same slot, we have a long list or many steps. Then we may have to look through all of them. So worst case is O(n).

**Space**
We need O(n) space for the n items. We often use a table bigger than n (extra empty slots) to reduce collisions. So we trade space for speed.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full min-w-[200px] border-2 border-black text-center bg-white shadow-sketch text-sm sm:text-base">
                        <thead>
                            <tr className="bg-black text-white">
                                <th className="p-1.5 sm:p-2">Op</th>
                                <th className="p-1.5 sm:p-2">Avg</th>
                                <th className="p-1.5 sm:p-2">Worst</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-black">
                                <td className="p-1.5 sm:p-2 font-bold">Search</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold">O(n)</td>
                            </tr>
                            <tr className="border-b border-black">
                                <td className="p-1.5 sm:p-2 font-bold">Insert</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold">O(n)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-xs sm:text-sm">Worst case O(n) happens when many keys go to the same slot (e.g. one long list or many steps). So we want a good hash and a low load factor.</p>
                <p className="text-sm sm:text-base">Space is O(n). We may use a table bigger than n (empty slots) to get fast speed. That is the trade-off.</p>
            </div>
        ),
        mcqs: [
            { id: 811, question: "Average search time in a hash table is?", options: ["O(n)", "O(log n)", "O(1)"], correctIndex: 2, explanation: "When the hash spreads keys well." },
            { id: 812, question: "Worst case search can be?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "When many keys share one slot." }
        ]
    },
    {
        id: '806',
        module: MODULE_NAME,
        title: 'Hashing vs Other Structures',
        shortTitle: '6. Comparison',
        type: SectionType.VISUALIZATION,
        definition: "A hash table supports exact key lookup in O(1) on average. Searching an unsorted array by value takes O(n) in the worst case. A balanced search tree takes O(log n) and also keeps keys in order.",
        why: "Choose the structure by the question you need to answer. A point lookup and a range query have different costs.",
        story: "**One set of orders, two questions**\nThe order IDs arrive as 42, 17, 63, 28, 51. To find 28, a linear scan checks four IDs. A hash table computes a bucket from 28 and checks the keys there. Collisions can add work, with O(n) worst case.\n\n**Which orders have IDs from 25 through 55?**\nIn a balanced BST, find the first key at least 25, then visit 28, 42 and 51 in order. Stop at 63. With an efficient traversal this costs O(log n + k) for k matches. A plain hash table has to inspect all keys. For data that rarely changes, a sorted array also supports a binary search followed by a short scan.",
        content: (
            <div className="space-y-4 sm:space-y-6 w-full min-w-0">
                <HashingComparison />
            </div>
        ),
        mcqs: [
            { id: 813, question: "Which has the fastest average search?", options: ["Array", "BST", "Hash table"], correctIndex: 2, explanation: "O(1) is faster than O(log n) or O(n)." },
            { id: 814, question: "Main downside of hashing vs BST?", options: ["Slower", "Data is not sorted", "Uses more memory"], correctIndex: 1, explanation: "Hashing does not keep order." }
        ]
    },
    {
        id: '807',
        module: MODULE_NAME,
        title: 'Applications, Pitfalls, and Cheat Sheet',
        shortTitle: '7. Applications & Summary',
        type: SectionType.SUMMARY,
        definition: "Hashing is used for fast lookup: passwords (store hash, not plain text), compilers (variable names), caches, and dictionaries. Do not assume order; use a BST if you need sorted data. Summary: O(1) average, O(n) worst case, chaining or probing for collisions, load factor under 0.7.",
        story: `**Applications**
- **Passwords:** Sites store a hash of your password, not the password itself. So even if the list is stolen, they cannot get your password back.
- **Compilers:** When the compiler sees a variable name like "x", it must find it fast. A hash table (symbol table) is used.
- **Caching:** Cache stores recent results by key. Hash table gives O(1) lookup.

**Pitfall**
Hashing does not keep data in sorted order. If you need to list items in order or do range queries, use a BST, not a hash table.

**Cheat sheet**
- Fast search and insert: O(1) on average.
- Worst case: O(n) when many keys collide.
- Handle collisions: chaining (list per slot) or linear probing (next empty slot).
- Keep load factor below about 0.7; rehash when too high.
- Use for: maps, sets, caches, when you do not need order.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <h3 className="text-base sm:text-lg font-bold">Where hashing is used</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <SketchCard title="Passwords" className="bg-red-50">
                        <p className="text-sm sm:text-base"><strong>Security:</strong> Sites do not store "password123". They store the hash. So even if data is stolen, the password is not exposed.</p>
                        <p className="text-[10px] sm:text-xs text-gray-500 mt-1">e.g. hash("password123") = "a8f3...92"</p>
                    </SketchCard>
                    <SketchCard title="Compilers" className="bg-blue-50">
                        <p className="text-sm sm:text-base"><strong>Variables:</strong> Finding a variable name in code must be very fast. Compilers use a hash table (symbol table) for this.</p>
                    </SketchCard>
                    <SketchCard title="Caching" className="bg-green-50">
                        <p className="text-sm sm:text-base"><strong>Cache:</strong> Store recent results by key. Hash table gives fast lookup so we can get cached data in O(1).</p>
                    </SketchCard>
                </div>
                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded text-sm sm:text-base">
                    <span className="text-lg sm:text-xl mr-1 sm:mr-2">⚠</span>
                    <span className="font-bold">Pitfall:</span> Do not assume hashing keeps order. Data is not sorted. Use a BST if you need sorted data.
                </div>
                <SketchCard title="Cheat sheet" className="bg-yellow-50">
                    <ul className="space-y-1.5 sm:space-y-2 font-bold text-sm sm:text-lg">
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Fast search and insert: O(1) on average</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Worst case: O(n) when many keys collide</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Handle collisions: chaining or probing</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Load factor: keep below ~0.7; rehash when high</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Use for: maps, sets, caches (when you do not need order)</li>
                    </ul>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 815, question: "Symbol tables in compilers often use?", options: ["Stack", "Hash table", "Queue"], correctIndex: 1, explanation: "For fast variable lookup." },
            { id: 816, question: "Hashing is used in?", options: ["Caching", "Sorting", "Recursion"], correctIndex: 0, explanation: "Fast get of cached data." }
        ]
    }
];
