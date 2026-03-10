import React from 'react';
import { motion } from 'framer-motion';
import { SectionType, ContentSection } from '../types';
import { module2Telugu } from './data_module2_telugu';
import {
    ArrayMemoryView,
    AccessVsSearchDemo,
    MatrixVisualizer,
    ArrayOperationsVisualizer,
    StaticVsDynamic
} from '../components/ArrayVisualizations';
import { SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle2, XCircle } from 'lucide-react';

const stagger = { hidden: {}, visible: { transition: { staggerChildren: 0.05 } } };
const itemAnim = { hidden: { opacity: 0, y: 10 }, visible: { opacity: 1, y: 0 } };

const MODULE_NAME = "Module 2: Arrays";

export const module2Data: ContentSection[] = [
    {
        id: '201',
        module: MODULE_NAME,
        title: 'What is an Array?',
        shortTitle: '1. What is an Array?',
        type: SectionType.CONCEPT,
        slug: 'what-is-an-array',
        definition: "An array is a collection of items of the same type stored at contiguous (touching, side-by-side) memory locations. Think of it like an egg carton: fixed slots, no gaps, all the same size.",
        why: "Arrays are the foundation of almost every data structure. Lists, stacks, queues, hash tables — they all use arrays under the hood. Understanding arrays is understanding how computers store and access data efficiently.",
        example: "A playlist of 10 songs is an array. Song 1 is at index 0, Song 5 is at index 4. To jump to any song instantly, the computer just calculates: start address + (index × size). No searching, no scanning — that's O(1) random access.",
        story: `Let's build this from scratch.

**The Egg Carton Analogy**
Imagine a carton that holds exactly 12 eggs. All slots are the same size. They're stuck together in one block — no gaps. You can't suddenly add a 13th slot without getting a whole new carton. That's an array.

**Three Rules**
1. **Fixed Size:** (In many languages) You declare the size upfront. Want more space? You need a new, bigger array and copy everything over.
2. **Contiguous:** All slots are in one block of memory, side by side. This is why the computer can instantly calculate where any element lives.
3. **Same Type:** Every slot holds the same kind of data. Integers with integers. Strings with strings. No mixing eggs with bowling balls.

**Zero-Based Indexing**
In computer science, we start counting from 0. The first element is at index 0, the fifth at index 4, the nth at index n-1. Why? Because the index represents *how many steps* from the start. The first item is 0 steps away.

**The Magic Formula**
Because arrays are contiguous, the computer can calculate any element's address instantly:
**Address = Start + (Index × Size)**
That's why accessing \`arr[1000]\` takes the same time as \`arr[0]\` — it's just one addition and one memory lookup. **O(1) random access.**`,
        revisionHook: "Array = Contiguous + Same Type + O(1) Access.",
        belAngle: {
            questionStyle: "What is the time complexity of accessing an array element by index?",
            answer: "O(1) — the computer calculates the address with a simple formula and jumps directly to it.",
            confusion: "Access by INDEX is O(1). But SEARCHING for a value (e.g., 'find where 42 is') is O(n) because you might have to check every element."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <SketchCard title="Visual: How Arrays Live in Memory">
                    <ArrayMemoryView />
                </SketchCard>
                <SketchCard title="O(1) Access vs O(n) Search — Teleport vs Walk">
                    <AccessVsSearchDemo />
                </SketchCard>
                <SketchCard title="Indexing — The Apartment Building">
                    <motion.div
                        className="flex justify-center items-center gap-1.5 md:gap-2 p-3 md:p-4 bg-gray-50 rounded-lg flex-wrap"
                        variants={stagger}
                        initial="hidden"
                        animate="visible"
                    >
                        {[10, 20, 30, 40].map((v, i) => (
                            <motion.div
                                key={i}
                                variants={itemAnim}
                                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                                whileHover={{ scale: 1.06, y: -2 }}
                                className="flex flex-col items-center cursor-default"
                            >
                                <div className="w-10 h-10 md:w-12 md:h-12 border-2 border-black flex items-center justify-center font-bold bg-white shadow-md text-sm md:text-base">
                                    {v}
                                </div>
                                <div className="text-red-500 font-bold font-code mt-0.5 md:mt-1 text-[10px] md:text-xs">index {i}</div>
                            </motion.div>
                        ))}
                    </motion.div>
                    <p className="text-center text-xs md:text-sm mt-2 px-2">To get the 1st item → arr[0]. To get the 4th item → arr[3]. Zero-based!</p>
                </SketchCard>
                <CodeSnippet
                    title="Array Declaration & Access"
                    code={`let arr = [10, 20, 30, 40];  // JavaScript
// or
int arr[4] = {10, 20, 30, 40};  // C

arr[0]   // 10  (first)
arr[2]   // 30  (third)
arr[3]   // 40  (fourth)
// Access = O(1) — instant!`}
                />
            </div>
        ),
        mcqs: [
            { id: 2101, question: "Why are arrays called 'contiguous'?", options: ["They contain different types", "They are stored in side-by-side memory blocks", "They are random"], correctIndex: 1, explanation: "Contiguous means touching, no gaps. All elements in one block." },
            { id: 2102, question: "What is the time complexity of arr[i]?", options: ["O(n)", "O(1)", "O(log n)"], correctIndex: 1, explanation: "Direct address calculation. Instant access." },
            { id: 2103, question: "The first element is at index?", options: ["1", "0", "-1"], correctIndex: 1, explanation: "Zero-based indexing: first = 0 steps from start." },
            { id: 2104, question: "To get the 5th element, you use index?", options: ["5", "4", "6"], correctIndex: 1, explanation: "1st=0, 2nd=1, 3rd=2, 4th=3, 5th=4." },
            { id: 2105, question: "What type of data can an array hold?", options: ["Any mix of types", "Only one specific type per array", "Only numbers"], correctIndex: 1, explanation: "Arrays are homogeneous — same type in every slot." }
        ]
    },
    {
        id: '202',
        module: MODULE_NAME,
        title: 'Array Operations — Insert, Delete, Search',
        shortTitle: '2. Operations',
        type: SectionType.CONCEPT,
        slug: 'array-operations',
        definition: "Arrays excel at reading (O(1)) but struggle with inserting or deleting in the middle (O(n)) because elements must shift to make or fill space. Search in an unsorted array is O(n) because you must check every element.",
        why: "When you choose a data structure, you trade off these operations. Need fast lookups by index? Use an array. Need frequent insertions in the middle? Consider a linked list. Understanding the cost of each operation helps you pick the right tool.",
        example: "The Cinema Seat Problem: You and 4 friends sit in a row. A new friend arrives and wants to sit in the middle. Everyone to the right has to scoot over one seat. That shifting is O(n) — the same pain arrays feel when you insert in the middle.",
        story: `Let's break down each operation.

**Access (Read) — O(1)**
You already know this. Give an index, get the value. The formula gets you there instantly. Netflix jumping to minute 55:00? Same idea.

**Search (Find a value) — O(n)**
If the array is unsorted, you have no choice: check index 0, then 1, then 2... until you find it or run out. Average case: ~n/2 checks. Worst case: n checks. So we say O(n).

**Insert (at position) — O(n)**
To insert at index 2, you must shift everything from index 2 onward one slot to the right. That's potentially n elements moving. The only cheap insert is at the *end* of a dynamic array — O(1) amortized (no shifting).

**Delete (at position) — O(n)**
Same story. Remove index 2? Everything after it must shift left to fill the gap. Up to n-1 elements move. O(n).

**The Report Card**
- **Access by index:** O(1) — Formula, direct jump
- **Search (unsorted):** O(n) — Must check each
- **Insert (middle):** O(n) — Shift right
- **Delete (middle):** O(n) — Shift left`,
        revisionHook: "Arrays: Fast Read O(1), Slow Insert/Delete O(n) in the middle.",
        belAngle: {
            questionStyle: "What is the best place to insert in an array if you want to avoid shifting?",
            answer: "At the end — no elements need to move. O(1) for dynamic arrays.",
            confusion: "Insert at beginning = shift all n elements = O(n). Insert at end = no shift = O(1). Big difference!"
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <SketchCard title="Try It: Insert & Delete">
                    <ArrayOperationsVisualizer />
                    <p className="text-xs md:text-sm text-center mt-3 md:mt-4 text-gray-600 px-2">Click Insert at index 1 or 2 and watch the elements shift.</p>
                </SketchCard>
                <CodeSnippet
                    title="Insert at Position — The Scoot Logic"
                    code={`// Insert 'x' at index 'pos'
// Everyone from pos onward must move right
for (int i = n; i > pos; i--) {
    arr[i] = arr[i-1];  // scoot right
}
arr[pos] = x;  // finally place x
// Time: O(n) — up to n elements shift`}
                />
                <SketchCard title="Time Complexity Report Card">
                    <div className="overflow-x-auto -mx-2 md:mx-0">
                        <table className="w-full border-2 border-black text-center bg-white rounded-lg text-xs md:text-sm">
                            <thead>
                                <tr className="bg-black text-white">
                                    <th className="p-1.5 md:p-2 text-[10px] md:text-sm">Action</th>
                                    <th className="p-1.5 md:p-2 text-[10px] md:text-sm">Speed</th>
                                    <th className="p-1.5 md:p-2 text-[10px] md:text-sm">Analogy</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr className="border-b"><td className="p-1.5 md:p-2 font-bold text-xs md:text-sm">Access</td><td className="text-green-600 font-bold text-xs md:text-sm">O(1)</td><td className="p-1.5 md:p-2 text-[9px] md:text-xs">Teleport to address</td></tr>
                                <tr className="border-b"><td className="p-1.5 md:p-2 font-bold text-xs md:text-sm">Search</td><td className="text-yellow-600 font-bold text-xs md:text-sm">O(n)</td><td className="p-1.5 md:p-2 text-[9px] md:text-xs">Knock every door</td></tr>
                                <tr className="border-b"><td className="p-1.5 md:p-2 font-bold text-xs md:text-sm">Insert (middle)</td><td className="text-red-600 font-bold text-xs md:text-sm">O(n)</td><td className="p-1.5 md:p-2 text-[9px] md:text-xs">Cinema seat scoot</td></tr>
                                <tr><td className="p-1.5 md:p-2 font-bold text-xs md:text-sm">Delete (middle)</td><td className="text-red-600 font-bold text-xs md:text-sm">O(n)</td><td className="p-1.5 md:p-2 text-[9px] md:text-xs">Fill the gap</td></tr>
                            </tbody>
                        </table>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 2106, question: "Why is insertion slow in the middle of an array?", options: ["The computer is lazy", "You must shift existing elements to make space", "RAM is slow"], correctIndex: 1, explanation: "You can't overwrite; you must make room by shifting." },
            { id: 2107, question: "Searching for a value in an unsorted array takes?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "Must check every element until found." },
            { id: 2108, question: "If you delete index 0, what happens to the rest?", options: ["They stay", "They shift left to fill the gap", "They become null"], correctIndex: 1, explanation: "Elements shift left to close the gap." },
            { id: 2109, question: "Best place to insert (no shifting)?", options: ["Beginning", "Middle", "End"], correctIndex: 2, explanation: "At the end, nothing needs to move." },
            { id: 2110, question: "Array space complexity?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "n elements = n slots of memory." }
        ]
    },
    {
        id: '203',
        module: MODULE_NAME,
        title: 'Types of Arrays — 1D & 2D',
        shortTitle: '3. 1D & 2D',
        type: SectionType.CONCEPT,
        slug: 'types-of-arrays',
        definition: "A 1D array is a line of elements (like a queue). A 2D array is a grid of rows and columns (like a chessboard or Excel sheet). A 2D array is conceptually an 'array of arrays' — each row is itself an array.",
        why: "1D arrays are everywhere: lists, buffers, strings (as char arrays). 2D arrays model matrices, images (pixels), game boards, and spreadsheets. Knowing both is essential for real programs.",
        example: "1D: A todo list — [Buy milk, Call mom, Finish report]. 2D: A chessboard — 8 rows × 8 columns. To get the piece at row 2, column 5, you use board[2][5].",
        story: `**1D Array — The Line**
A single row of slots. Like a queue of people or a bookshelf. You need one index: arr[i].

**2D Array — The Grid**
Rows and columns. Like a spreadsheet or chessboard. You need two indices: arr[row][col]. In memory, 2D arrays are often stored as one long block: row 0 first, then row 1, then row 2... The formula for position becomes: base + (row × cols + col).

**Why 2D = Array of Arrays?**
In many languages, a 2D array is literally an array where each element is another array. So matrix[1] gives you the second row (a 1D array), and matrix[1][2] gives you the third element of that row.

**Common Uses**
- 1D: Lists, strings, buffers, stacks, queues (backed by arrays)
- 2D: Images (rows × cols of pixels), game boards, adjacency matrices for graphs`,
        animationType: 'none',
        revisionHook: "1D = arr[i]. 2D = arr[row][col]. 2D is a grid.",
        belAngle: {
            questionStyle: "A spreadsheet is best modeled as?",
            answer: "A 2D array — rows and columns of cells.",
            confusion: "1D is a line. 2D is a grid. A table or spreadsheet has both dimensions."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <SketchCard title="1D Array — The Line">
                    <motion.div
                        className="flex justify-center gap-0.5 md:gap-1 p-3 md:p-4 flex-wrap"
                        variants={stagger}
                        initial="hidden"
                        animate="visible"
                    >
                        {[1, 2, 3, 4, 5].map((x, i) => (
                            <motion.div
                                key={x}
                                variants={itemAnim}
                                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                                whileHover={{ scale: 1.08, backgroundColor: '#93c5fd' }}
                                className="w-9 h-9 md:w-10 md:h-10 border-2 border-black flex items-center justify-center bg-blue-100 font-bold cursor-default text-sm md:text-base"
                            >
                                {x}
                            </motion.div>
                        ))}
                    </motion.div>
                    <p className="text-center text-xs md:text-sm px-2">One index: arr[i]</p>
                </SketchCard>
                <SketchCard title="2D Array — The Grid">
                    <MatrixVisualizer />
                    <p className="text-center text-xs md:text-sm mt-2 px-2">Two indices: arr[row][col] — like Excel!</p>
                </SketchCard>
                <CodeSnippet
                    title="2D Array Access"
                    code={`// Chess board: 8 rows, 8 columns
let board = [
  ['R','N','B','Q','K','B','N','R'],  // row 0
  ['P','P','P','P','P','P','P','P'],  // row 1
  // ...
];

board[0][0]  // 'R' (top-left)
board[1][4]  // 'P' (row 1, col 4)
// 2D = array of arrays`}
                />
            </div>
        ),
        mcqs: [
            { id: 2111, question: "A 2D array is essentially?", options: ["Array of pointers", "Array of arrays", "Linked list"], correctIndex: 1, explanation: "Each row is a 1D array; the 2D array is an array of those." },
            { id: 2112, question: "To access element at row 2, col 3, you use?", options: ["arr[2,3]", "arr[2][3]", "arr.get(2,3)"], correctIndex: 1, explanation: "Two indices: row first, then column." },
            { id: 2113, question: "A queue of people is best modeled as?", options: ["2D array", "1D array", "Tree"], correctIndex: 1, explanation: "A single line — one dimension." },
            { id: 2120, question: "How many indices does a 2D array element need?", options: ["One", "Two", "Three"], correctIndex: 1, explanation: "Row index and column index — two indices: arr[row][col]." },
            { id: 2121, question: "In memory, a 2D array is stored as?", options: ["A tree structure", "One long contiguous block (row by row)", "Separate blocks per row"], correctIndex: 1, explanation: "Most languages store 2D arrays as one flat block: row 0, then row 1, etc." }
        ]
    },
    {
        id: '204',
        module: MODULE_NAME,
        title: 'Static vs Dynamic Arrays',
        shortTitle: '4. Static vs Dynamic',
        type: SectionType.VISUALIZATION,
        slug: 'static-vs-dynamic-arrays',
        definition: "A static array has fixed size at creation (C/C++ int arr[10]). A dynamic array grows automatically when full (Python list, Java ArrayList, JavaScript array) — internally by allocating a bigger block, copying everything over, and freeing the old one.",
        why: "Static arrays are fast and predictable but rigid. Dynamic arrays give flexibility — you don't need to guess the size upfront. Most modern languages use dynamic arrays by default. Understanding the resize cost (occasional O(n) copy) explains why appending is usually O(1) amortized.",
        example: "Static: A parking lot with exactly 50 spots. When full, you're done. Dynamic: A restaurant that adds more tables when busy — it 'resizes' by moving to a bigger space and copying everything over.",
        story: `**Static Array (C/C++)**
int arr[100];
That's it. 100 slots, forever. Want 101? Create a new array of 101, copy 100 elements, delete the old one. The programmer does this manually.

**Dynamic Array (Python list, ArrayList, JS array)**
You just append. When the backing array is full, the language quietly:
1. Allocates a new array (often 2× the size)
2. Copies all elements
3. Frees the old array
4. Adds your new element

So a single append is usually O(1), but occasionally O(n) when a resize happens. Averaged over many appends, it's O(1) per operation — we say *amortized* O(1).

**The Tradeoff**
- Static: No resize overhead, but fixed size
- Dynamic: Flexible size, occasional expensive resize`,
        revisionHook: "Static = fixed size. Dynamic = grows when full (copy & grow).",
        belAngle: {
            questionStyle: "How does a dynamic array grow when full?",
            answer: "It allocates a new bigger array, copies all elements, then frees the old one. Occasional O(n) cost.",
            confusion: "It does NOT stretch the same memory. It creates new memory and copies. That's why resize is O(n)."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <SketchCard title="Static vs Dynamic">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        <div className="border-2 border-red-300 p-3 md:p-4 rounded text-center bg-red-50">
                            <h4 className="font-bold text-red-700 text-sm md:text-base">Static (C/C++)</h4>
                            <p className="text-xs md:text-sm mt-1.5 md:mt-2">Fixed size. Fast. Rigid. "Sorry, we're full."</p>
                        </div>
                        <div className="border-2 border-green-300 p-3 md:p-4 rounded text-center bg-green-50">
                            <h4 className="font-bold text-green-700 text-sm md:text-base">Dynamic (List, ArrayList)</h4>
                            <p className="text-xs md:text-sm mt-1.5 md:mt-2">Auto-resizes when full. "Hold on, getting a bigger box."</p>
                        </div>
                    </div>
                </SketchCard>
                <SketchCard title="Watch Dynamic Resize">
                    <StaticVsDynamic />
                    <p className="text-xs md:text-sm mt-2 text-center text-gray-600 px-2">Fill the array — when it hits the limit, it copies and grows.</p>
                </SketchCard>
                <CodeSnippet
                    title="Dynamic Array in Action"
                    code={`// Python
my_list = []
my_list.append(1)  # O(1)
my_list.append(2)  # O(1)
# ... when internal array full:
#   1. Allocate 2x size
#   2. Copy all elements  ← O(n)
#   3. Append new element
// Amortized: O(1) per append`}
                />
            </div>
        ),
        mcqs: [
            { id: 2114, question: "How does a dynamic array grow?", options: ["It stretches memory", "It creates a new bigger array and copies everything", "It links extra blocks"], correctIndex: 1, explanation: "Allocate new → copy → free old. Classic resize." },
            { id: 2115, question: "Example of dynamic array?", options: ["int arr[10] in C", "Python list / ArrayList", "Struct"], correctIndex: 1, explanation: "They handle resizing automatically." },
            { id: 2116, question: "Disadvantage of dynamic array?", options: ["Slow access", "Occasional O(n) resize", "Complex syntax"], correctIndex: 1, explanation: "Resize is expensive but rare; amortized append is O(1)." },
            { id: 2122, question: "What does 'amortized O(1)' mean for dynamic array append?", options: ["Every single append is O(1)", "On average over many appends, each costs O(1) even though rare resizes cost O(n)", "Append is always O(n)"], correctIndex: 1, explanation: "Occasional O(n) resizes are spread across many O(1) appends, making the average O(1)." },
            { id: 2123, question: "When a dynamic array resizes, it typically allocates how much new space?", options: ["Same size", "2× the current size", "10× the current size"], correctIndex: 1, explanation: "Doubling strategy keeps resize events rare, achieving amortized O(1) append." }
        ]
    },
    {
        id: '205',
        module: MODULE_NAME,
        title: 'Summary & Cheat Sheet',
        shortTitle: '5. Summary',
        type: SectionType.SUMMARY,
        slug: 'arrays-summary',
        definition: "Arrays: contiguous, same-type, O(1) access. Best at reading; worst at insert/delete in the middle. Static = fixed size; Dynamic = grows when full. Use arrays when you need fast random access; use linked lists when you need frequent insertions.",
        why: "Quick reference for interviews. The three things: Access O(1), Shift O(n), Start at 0.",
        example: "Use array for: sorting, binary search, hash table buckets, stack/queue backing. Avoid for: frequent insert/delete in middle — use linked list instead.",
        story: `**The Good**
- O(1) random access — unbeatable for lookups by index
- Cache-friendly (contiguous = fast in practice)
- Simple, efficient memory (no extra pointers)

**The Bad**
- Fixed size (static) or expensive resize (dynamic)
- Insert/delete in middle = O(n) shifting
- Can't easily add/remove without moving everyone

**Pitfalls**
1. **Off-by-one:** Looping 1 to n instead of 0 to n-1. Classic bug.
2. **"Insert is fast" myth:** Only at the end! Middle insert = O(n).
3. **Reservation waste:** arr[1000] with 1 item still uses space for 1000.

**Quick Reference**
- Access: O(1)
- Search (unsorted): O(n)
- Insert middle: O(n)
- Delete middle: O(n)
- Space: O(n)`,

        revisionHook: "Array = O(1) access, O(n) shift. Start at 0. Use for random access.",
        belAngle: {
            questionStyle: "When should you prefer a linked list over an array?",
            answer: "When you need frequent insertions/deletions in the middle — linked list avoids shifting.",
            confusion: "Array wins for access and when you know the index. Linked list wins for dynamic insert/delete."
        },
        content: (
            <div className="space-y-4 md:space-y-6">
                <SketchCard title="The 3 Things to Remember" className="bg-yellow-50">
                    <ul className="space-y-2 md:space-y-3 font-bold text-base md:text-lg px-2">
                        <li>Access by index is O(1) — instant.</li>
                        <li>Insert/delete in middle is O(n) — shifting.</li>
                        <li>Indexing starts at 0.</li>
                    </ul>
                </SketchCard>
                <SketchCard title="Pros & Cons">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 md:gap-4">
                        <div className="bg-green-50 p-3 md:p-4 rounded border border-green-200">
                            <div className="flex items-center gap-2 mb-1.5 md:mb-2">
                                <CheckCircle2 size={14} className="md:w-4 md:h-4 text-green-600 shrink-0" />
                                <p className="font-bold text-green-800 text-sm md:text-base">Pros</p>
                            </div>
                            <p className="text-xs md:text-sm">O(1) access, cache-friendly, simple</p>
                        </div>
                        <div className="bg-red-50 p-3 md:p-4 rounded border border-red-200">
                            <div className="flex items-center gap-2 mb-1.5 md:mb-2">
                                <XCircle size={14} className="md:w-4 md:h-4 text-red-600 shrink-0" />
                                <p className="font-bold text-red-800 text-sm md:text-base">Cons</p>
                            </div>
                            <p className="text-xs md:text-sm">Fixed/resize cost, slow middle insert/delete</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 2117, question: "Which operation is fastest in an array?", options: ["Search", "Insertion", "Access by index"], correctIndex: 2, explanation: "Access is O(1)." },
            { id: 2118, question: "Arrays are best for?", options: ["Frequent insertions in middle", "Random access by index", "Dynamic size without cost"], correctIndex: 1, explanation: "O(1) access is the main strength." },
            { id: 2119, question: "Need frequent insert/delete in middle? Prefer?", options: ["Array", "Linked List", "Both same"], correctIndex: 1, explanation: "Linked list avoids shifting." },
            { id: 2124, question: "What is the space complexity of an array of n elements?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "n elements need n slots of memory — linear space." },
            { id: 2125, question: "Which is a classic off-by-one bug with arrays?", options: ["Starting index at 1 instead of 0", "Using a variable instead of a number", "Declaring the array too large"], correctIndex: 0, explanation: "Arrays are zero-indexed. Looping from 1 to n misses the first element and may go out of bounds." }
        ]
    }
];

// Merge Romanized Telugu translations
module2Data.forEach(section => {
    if (module2Telugu[section.id]) {
        (section as any).telugu = module2Telugu[section.id];
    }
});
