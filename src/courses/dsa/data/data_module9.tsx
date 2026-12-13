import React from 'react';
import { motion } from 'framer-motion';
import { SectionType, ContentSection } from '../types';
import {
    LinearSearchDemo,
    BinarySearchDemo,
    SearchComplexityVisual,
    SpaceComparison,
    SearchComparisonTable
} from '../components/SearchingVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle, Search } from 'lucide-react';

const staggerParent = { initial: {}, animate: { staggerChildren: 0.08, delayChildren: 0.05 } };
const itemUp = { initial: { opacity: 0, y: 10 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.35 } };

const MODULE_NAME = "Module 9: Searching";

export const module9Data: ContentSection[] = [
    {
        id: '901',
        module: MODULE_NAME,
        title: 'Introduction to Searching (Where is Waldo?)',
        shortTitle: '1. Introduction',
        type: SectionType.INTRO,
        slug: 'intro-to-searching',
        definition: "Searching means finding a specific value (the target) inside a list or array. You have many items and you want to know where one of them is, or if it is there at all.",
        why: "Programs search all the time: find a contact by name, find a product in a list, or check if a user exists. The way you search (linear or binary) decides how fast your program runs when the list gets big.",
        example: "Like finding a contact in your phone: you scroll until you see the name. Or like finding a word in a dictionary: you open the middle and then go left or right. Both are searching; the strategy is different.",
        story: `Let's build this from the ground up.

**What is searching?**
You have a list of items (numbers, names, or anything). You want to find one item in that list. That item is called the **target**. Searching is the process of checking the list until you find the target or until you know it is not there.

**Everyday examples**
We do this every day: finding a contact in your phone, finding a sock in a drawer, or typing a query in Google. In code, we might have an array of numbers and need to find where 42 is, or we might have a list of names and need to check if "Alice" is in it.

**Two main strategies**
In this module we look at two ways to search: **linear search** (check one by one from the start) and **binary search** (only for sorted lists; cut the list in half each time). The first works on any list. The second is much faster but needs the list to be sorted.`,
        revisionHook: "Searching = find the target in a list. Linear = check one by one, any order. Binary = cut in half each time, sorted only.",
        belAngle: {
            questionStyle: "What is searching, and what do we call the value we are looking for?",
            answer: "Searching is finding a specific value inside a list or array. The value we look for is called the target.",
            confusion: "Do not confuse searching with sorting. Searching is finding an item. Sorting is putting items in order. You can search in an unsorted list (with linear search) or in a sorted list (with linear or binary search)."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <motion.p
                    className="text-base sm:text-xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.3 }}
                >
                    Searching is finding a specific <Highlight>Target</Highlight> in a crowd.
                </motion.p>
                <SketchCard title="The Mission">
                    <motion.div
                        className="flex items-center justify-center gap-2 sm:gap-4 text-base sm:text-2xl font-hand flex-wrap"
                        variants={staggerParent}
                        initial="initial"
                        animate="animate"
                    >
                        <motion.div variants={itemUp} className="flex items-center justify-center">
                            <Search size={36} className="text-blue-600 shrink-0 sm:w-12 sm:h-12" />
                        </motion.div>
                        <motion.span variants={itemUp}>Find <strong>42</strong> in the box!</motion.span>
                    </motion.div>
                </SketchCard>
                <motion.p
                    className="text-sm sm:text-base"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.2, duration: 0.3 }}
                >
                    We do this every day: finding a contact, finding a sock in a drawer, or searching on the web.
                </motion.p>
            </div>
        ),
        mcqs: [
            { id: 901, question: "Searching is used to?", options: ["Sort data", "Find an element", "Delete an array"], correctIndex: 1, explanation: "We look for a specific value (the target)." },
            { id: 902, question: "The value we look for is called?", options: ["Key / Target", "Index", "Pointer"], correctIndex: 0, explanation: "Standard name for the item we search for." }
        ]
    },
    {
        id: '902',
        module: MODULE_NAME,
        title: 'Linear Search',
        shortTitle: '2. Linear Search',
        type: SectionType.VISUALIZATION,
        definition: "Linear search means you start at the beginning of the list and check every item one by one until you find the target or reach the end. It works on any list, sorted or not. Best case: target at the start (O(1)). Worst case: target at the end or missing (O(n)).",
        why: "When the list is not sorted, or when the list is small, linear search is simple and good enough. When the list is huge and sorted, binary search is much faster.",
        story: `**The strategy**
Start at index 0. Look at the first item. Is it the target? If yes, you are done. If no, go to the next item. Repeat until you find the target or run out of items.

**Like a grocery aisle**
Imagine looking for ketchup in a messy aisle. You start at one end and look at every bottle until you find it. You do not jump around. That is linear search.

**Time complexity**
- Best case: the target is the first item. One check. So O(1).
- Worst case: the target is the last item, or not in the list. You check every item. So O(n).

**When to use it**
Use linear search when the list is unsorted or when the list is small. It is simple and always correct.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-lg">Imagine looking for <strong>Ketchup</strong> in a messy aisle. You start at the beginning and look at every bottle until you find it.</p>
                <SketchCard title="The Strategy">
                    <p className="text-sm sm:text-base">Start at the beginning. Check every item one by one until you find the target or reach the end.</p>
                    <div className="flex justify-center mt-2 text-lg sm:text-2xl flex-wrap gap-0.5 sm:gap-1">
                        🍅 🧴 🥫 🧂 🍾 <span className="border-2 border-red-500 rounded p-0.5 sm:p-1">🍟</span>
                    </div>
                </SketchCard>
                <div className="w-full min-w-0">
                    <LinearSearchDemo />
                </div>
                <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full min-w-[200px] border-2 border-black text-center bg-white shadow-sketch text-sm sm:text-base">
                        <thead>
                            <tr className="bg-gray-50 border-b-2 border-black font-bold">
                                <th className="p-1.5 sm:p-2">Case</th>
                                <th className="p-1.5 sm:p-2">Time</th>
                                <th className="p-1.5 sm:p-2">Scenario</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-black">
                                <td className="p-1.5 sm:p-2 font-bold">Best</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-xs sm:text-sm">Target is the first item.</td>
                            </tr>
                            <tr className="border-b border-black">
                                <td className="p-1.5 sm:p-2 font-bold">Worst</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-xs sm:text-sm">Target is at the end or not in the list.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <div className="bg-blue-50 p-3 sm:p-4 border-l-4 border-blue-500 text-sm sm:text-base">
                    <strong>Pros:</strong> Works on any list (sorted or unsorted).<br />
                    <strong>Cons:</strong> Slow when the list is long (O(n)).
                </div>
            </div>
        ),
        mcqs: [
            { id: 903, question: "Linear search checks elements?", options: ["Randomly", "One by one from the start", "By halving"], correctIndex: 1, explanation: "Sequentially from index 0." },
            { id: 904, question: "Does linear search work on unsorted data?", options: ["Yes", "No"], correctIndex: 0, explanation: "Order does not matter; we check everything." },
            { id: 905, question: "Worst case time for linear search?", options: ["O(1)", "O(log n)", "O(n)"], correctIndex: 2, explanation: "We may have to check every item." }
        ]
    },
    {
        id: '903',
        module: MODULE_NAME,
        title: 'Binary Search',
        shortTitle: '3. Binary Search',
        type: SectionType.VISUALIZATION,
        definition: "Binary search only works when the list is sorted. You look at the middle item. If it is the target, you are done. If the target is smaller, search the left half. If the target is larger, search the right half. Repeat. Each step cuts the search space in half, so worst case is O(log n).",
        why: "On a sorted list, binary search is much faster than linear search for large lists. For a million items, linear can take a million steps; binary takes about 20 steps.",
        story: `**The rule: sorted only**
Binary search uses the order of the list. It compares the target with the middle item and then throws away one half. So the list must be sorted. If it is not sorted, the logic is wrong and you may say "not found" even when the value is there.

**The dictionary trick**
You look for the word "Magic". You open the book in the middle. You see "Lemon". "Magic" comes after "Lemon", so you throw away the first half. You repeat with the second half. Each time you cut the problem in half.

**Time complexity**
- Best case: the middle item is the target. O(1).
- Worst case: you cut in half until one item is left. That takes about log₂(n) steps. So O(log n). Even for 1,000,000 items, that is about 20 steps.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-base sm:text-xl">If the list is <Highlight>Sorted</Highlight>, we can be smarter: cut it in half each time.</p>
                <SketchCard title="The Dictionary Strategy">
                    <p className="text-sm sm:text-base">Look for the word "Magic". Open the book in the middle. You see "Lemon". "Magic" comes after "Lemon", so throw away the first half. Repeat with the second half.</p>
                </SketchCard>
                <div className="bg-yellow-100 border-2 border-black p-3 sm:p-4 text-center rounded shadow-sketch">
                    <h3 className="font-bold text-base sm:text-lg mb-1.5 sm:mb-2">The Rule</h3>
                    <p className="text-sm sm:text-base">Binary search <strong className="text-red-600">only</strong> works on a sorted array.</p>
                </div>
                <p className="text-sm sm:text-base">Watch how we cut the problem in half every time.</p>
                <div className="w-full min-w-0">
                    <BinarySearchDemo />
                </div>
                <CodeSnippet
                    title="The cutting logic"
                    code={`
while (low <= high) {
    int mid = low + (high - low) / 2;

    if (arr[mid] == target)
        return mid;   // Found!

    if (arr[mid] < target)
        low = mid + 1;   // Throw away left half
    else
        high = mid - 1;  // Throw away right half
}`}
                />
                <div className="w-full min-w-0">
                    <SearchComplexityVisual />
                </div>
                <div className="overflow-x-auto -mx-1 sm:mx-0">
                    <table className="w-full min-w-[200px] border-2 border-black text-center bg-white shadow-sketch text-sm sm:text-base">
                        <thead>
                            <tr className="bg-gray-50 border-b-2 border-black font-bold">
                                <th className="p-1.5 sm:p-2">Case</th>
                                <th className="p-1.5 sm:p-2">Time</th>
                                <th className="p-1.5 sm:p-2">Note</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-black">
                                <td className="p-1.5 sm:p-2 font-bold">Best</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-xs sm:text-sm">Middle item is the target.</td>
                            </tr>
                            <tr>
                                <td className="p-1.5 sm:p-2 font-bold">Worst</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold">O(log n)</td>
                                <td className="p-1.5 sm:p-2 text-xs sm:text-sm">Cut in half until one item left.</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
                <p className="text-xs sm:text-sm text-gray-500">For 1,000,000 items, binary search needs about 20 steps. Linear search can need 1,000,000.</p>
            </div>
        ),
        mcqs: [
            { id: 906, question: "Binary search needs the array to be?", options: ["Empty", "Sorted", "Large"], correctIndex: 1, explanation: "The logic uses order (smaller or larger)." },
            { id: 907, question: "Binary search cuts the search space by?", options: ["One element", "Half", "10%"], correctIndex: 1, explanation: "Divide and conquer." },
            { id: 908, question: "Worst case time for binary search?", options: ["O(n)", "O(n log n)", "O(log n)"], correctIndex: 2, explanation: "Much faster than linear for big lists." }
        ]
    },
    {
        id: '904',
        module: MODULE_NAME,
        title: 'Space Complexity',
        shortTitle: '4. Space Complexity',
        type: SectionType.CONCEPT,
        definition: "Space complexity is how much extra memory the search uses. Iterative binary search (with a loop) only needs a few variables (low, high, mid), so O(1). Recursive binary search (function calls itself) uses the call stack, so O(log n) because there are about log n calls.",
        why: "For binary search, the iterative version uses less memory. The recursive version is easier to read but uses stack space. For very large arrays, O(1) space can matter.",
        story: `**Iterative (loop)**
We use a loop. We only need three variables: low, high, and mid. No matter how big the array is, we do not need more variables. So space is O(1).

**Recursive (function calls itself)**
Each time we call the function, the computer saves where we are (on the call stack). We call the function about log n times (once per "cut in half"). So we have about log n stack frames. So space is O(log n).`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base">How much extra memory does the search need?</p>
                <div className="w-full min-w-0">
                    <SpaceComparison />
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <SketchCard title="Iterative (loop)" className="bg-green-50">
                        <p className="font-bold text-base sm:text-lg">O(1)</p>
                        <p className="text-xs sm:text-sm">Only a few variables: low, high, mid. Same for any size array.</p>
                    </SketchCard>
                    <SketchCard title="Recursive" className="bg-yellow-50">
                        <p className="font-bold text-base sm:text-lg">O(log n)</p>
                        <p className="text-xs sm:text-sm">Each recursive call uses stack memory. About log n calls.</p>
                    </SketchCard>
                </div>
            </div>
        ),
        mcqs: [
            { id: 909, question: "Iterative binary search space complexity?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 0, explanation: "Only a few variables." },
            { id: 910, question: "Recursive binary search space complexity?", options: ["O(1)", "O(log n)", "O(n)"], correctIndex: 1, explanation: "Stack frames for each call." }
        ]
    },
    {
        id: '905',
        module: MODULE_NAME,
        title: 'Linear vs Binary and Where to Use',
        shortTitle: '5. Comparison & Structures',
        type: SectionType.VISUALIZATION,
        definition: "Use linear search when the list is unsorted or small. Use binary search when the list is sorted and you want fewer steps. Binary search needs random access (jump to the middle). Arrays have that; a plain linked list does not, so on a linked list you use linear search only.",
        why: "Picking the right search saves time. On a sorted array of a million items, binary search is about 50,000 times faster than linear in the worst case. On an unsorted list, you have no choice but linear (or sort first, then binary).",
        story: `**When to use which**
- List unsorted or small? Use linear search. Simple and correct.
- List sorted and big? Use binary search. Much faster.

**Arrays vs linked list**
- **Array:** You can jump to any index in one step. So you can go to the middle for binary search. Binary search works well on arrays.
- **Linked list:** You cannot jump to the middle. You must walk from the head. So binary search is not a good fit. Use linear search on a linked list.`,
        content: (
            <div className="space-y-4 sm:space-y-6">
                <p className="text-sm sm:text-base">When to use which?</p>
                <div className="w-full min-w-0">
                    <SearchComparisonTable />
                </div>
                <h3 className="font-bold text-base sm:text-lg">Where can we search?</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                    <SketchCard title="Arrays" className="bg-white">
                        <span className="text-sm sm:text-base">Binary search works here.</span><br />
                        <span className="text-[10px] sm:text-xs text-gray-500">You can jump to any index (e.g. the middle) in one step.</span>
                    </SketchCard>
                    <SketchCard title="Linked list" className="bg-gray-100">
                        <span className="text-sm sm:text-base">Linear search only.</span><br />
                        <span className="text-[10px] sm:text-xs text-gray-500">You cannot jump to the middle; you must walk from the head.</span>
                    </SketchCard>
                </div>
            </div>
        ),
        mcqs: [
            { id: 911, question: "Which search works on unsorted lists?", options: ["Binary only", "Linear search"], correctIndex: 1, explanation: "Linear checks every item; order does not matter." },
            { id: 912, question: "For 1 million sorted items, which is faster?", options: ["Linear", "Binary"], correctIndex: 1, explanation: "Binary needs about 20 steps; linear can need 1 million." },
            { id: 913, question: "Can we use binary search on a standard linked list?", options: ["Yes", "No"], correctIndex: 1, explanation: "We cannot jump to the middle in one step." }
        ]
    },
    {
        id: '906',
        module: MODULE_NAME,
        title: 'Pitfalls and Cheat Sheet',
        shortTitle: '6. Pitfalls & Summary',
        type: SectionType.SUMMARY,
        definition: "Do not use binary search on unsorted data. The result can be wrong or 'not found' even when the value is there. Summary: Linear = any order, O(n). Binary = sorted only, O(log n). Linked lists favor sequential access.",
        story: "**Trace a failed search**\nLook for 4 in [7, 2, 9, 4, 6]. The middle value is 9. A binary search for a smaller value discards everything to its right, including 4. With the lower midpoint, it then checks 7 and reports a miss. The value was present at index 3.\n\n**Repeat after sorting**\nNow use [2, 4, 6, 7, 9]. Compare 4 with 6, then 2, then 4. This time the discarded ranges cannot contain the target. The sorted index is 1. Keep the original indices alongside the values if you need them later.\n\nFor one lookup a linear scan avoids sorting. Repeated searches can justify the cost of sorting once, provided you maintain the order when the data changes.",
        content: (
            <div className="space-y-4 sm:space-y-6">
                <h3 className="text-base sm:text-xl font-bold text-red-600">Do not get lost</h3>
                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded text-sm sm:text-base">
                    <span className="text-xl sm:text-2xl mr-1 sm:mr-2">&#10060;</span>
                    <span className="font-bold">Trap:</span> Using binary search on an unsorted list.
                    <br /><span className="text-green-700 font-bold ml-6 sm:ml-8 block mt-1 sm:mt-0 sm:inline">Truth:</span> The result can be wrong or "not found" even when the value is there. Use linear search on unsorted data.
                </div>
                <SketchCard title="Cheat sheet" className="bg-yellow-50">
                    <ul className="space-y-1.5 sm:space-y-2 font-bold text-sm sm:text-lg">
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Linear = any order, worst case O(n)</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Binary = sorted only, worst case O(log n)</li>
                        <li className="flex items-center gap-1.5 sm:gap-2"><CheckCircle className="text-green-600 shrink-0 w-4 h-4 sm:w-5 sm:h-5" /> Linked lists favor a linear scan</li>
                    </ul>
                </SketchCard>
            </div>
        ),
        mcqs: []
    }
];
