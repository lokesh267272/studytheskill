import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    SpeedComparison,
    SearchVisualizer,
    ComplexityGraph,
    MemoryVisualizer,
} from '../components/Visualizations';
import { SketchCard } from '../components/SketchyUI';
import { CodeSnippet } from '../components/CodeSnippet';
import { module1Telugu } from './data_module1_telugu';


const MODULE_NAME = "Module 1: Time & Space Complexity";

export const module1Data: ContentSection[] = [
    {
        id: '1',
        module: MODULE_NAME,
        title: 'What is Time Complexity?',
        shortTitle: '1. Time Complexity',
        type: SectionType.CONCEPT,
        slug: 'what-is-time-complexity',
        definition: "Time Complexity measures how many steps (operations) an algorithm takes to finish, based on the size of its input. It is NOT about seconds or minutes — it is about counting how much work the computer has to do as the input grows.",
        why: "Imagine two apps that both search for a contact name. App A checks every single contact one by one. App B jumps straight to the right letter. For 100 contacts, both feel instant. For 10 million contacts, App A freezes and App B still works in a blink. Time Complexity tells you WHICH app will survive at scale.",
        example: "Think of scanning groceries at a checkout counter. If you have 5 items, the scanner beeps 5 times. If you have 100 items, it beeps 100 times. The number of beeps grows directly with the number of items — that is Linear Time, written as O(n).",
        story: `Let's break this down from scratch, no prior knowledge needed.

**What is an "operation"?**
An operation is any single thing the computer does: adding two numbers, comparing values, printing something on screen, or looking up an item. Each of these counts as 1 step.

**Why do we count steps instead of time?**
Because time depends on your machine. A gaming PC finishes faster than an old laptop, but both run the SAME number of steps. Steps are universal. Seconds are not.

**How does input size matter?**
The "input" is the data you give to your code. If your code processes a list of names, the input size (called **n**) is the number of names. Time complexity answers: "If n doubles, does my work double? Or does it explode?"

**The Big Idea — Big-O Notation**
We write time complexity using Big-O notation like O(n), O(1), or O(n²). This tells us the GROWTH RATE of the work:
- **O(1) — Constant:** The work stays the same no matter how big the input is. Like checking if a light switch is on — it takes 1 step whether you have 1 room or 1000 rooms.
- **O(n) — Linear:** The work grows at the same rate as the input. 10 items = 10 steps. 1 million items = 1 million steps.
- **O(n²) — Quadratic:** The work grows as the SQUARE of the input. 10 items = 100 steps. 1000 items = 1,000,000 steps. This gets dangerously slow.

**The Golden Rule**
We drop constants when writing Big-O. If your code does 3n + 5 steps, we write O(n) because at massive scale, the "3" and the "5" barely matter. What matters is that it grows linearly.`,
        revisionHook: "Time Complexity = How many STEPS, not how many SECONDS.",
        animationType: 'speed_comparison',
        belAngle: {
            questionStyle: "A loop runs from 1 to n. What is the time complexity?",
            answer: "O(n) — because the loop runs once for each item, so the number of steps equals the number of items.",
            confusion: "Do not count seconds. Count how many times the loop body executes. One loop over n items = n executions = O(n)."
        },
        content: (
            <div className="space-y-6">
                <SketchCard title="How It Works — Step by Step">
                    <div className="space-y-3 py-4 text-sm">
                        <p><strong>Step 1:</strong> Look at your code and find the parts that repeat (loops, recursive calls).</p>
                        <p><strong>Step 2:</strong> Ask "How many times does this repeat, based on the input size n?"</p>
                        <p><strong>Step 3:</strong> Write it in Big-O form. Drop constants and small terms.</p>
                        <div className="bg-gray-50 p-3 rounded border mt-3">
                            <p className="font-mono text-center">2n + 100 steps → <strong>O(n)</strong></p>
                            <p className="font-mono text-center">n × n steps → <strong>O(n²)</strong></p>
                            <p className="font-mono text-center">5 steps (always) → <strong>O(1)</strong></p>
                        </div>
                    </div>
                </SketchCard>

                <SketchCard title="Visual: The Speed Race">
                    <SpeedComparison />
                </SketchCard>

                <CodeSnippet
                    title="O(1) — Constant Time (instant, no matter what)"
                    code={`function getFirstItem(arr) {
    return arr[0];   // Always 1 step
}
// 10 items? 1 step.
// 10 million items? Still 1 step.
// Time Complexity = O(1)`}
                />
                <CodeSnippet
                    title="O(n) — Linear Time (grows with input)"
                    code={`function printAll(arr) {
    for (let i = 0; i < arr.length; i++) {
        console.log(arr[i]);   // 1 step per item
    }
}
// 10 items = 10 steps
// 1000 items = 1000 steps
// Time Complexity = O(n)`}
                />
                <CodeSnippet
                    title="O(n²) — Quadratic Time (loop inside a loop)"
                    code={`function printAllPairs(arr) {
    for (let i = 0; i < arr.length; i++) {       // outer: n times
        for (let j = 0; j < arr.length; j++) {   // inner: n times each
            console.log(arr[i], arr[j]);
        }
    }
}
// 10 items = 100 steps (10 × 10)
// 1000 items = 1,000,000 steps (1000 × 1000)
// Time Complexity = O(n²) — VERY SLOW for big inputs`}
                />

                <SketchCard title="The Complexity Ladder — Fast to Slow">
                    <ComplexityGraph types={['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)']} />
                    <div className="text-sm space-y-1 mt-3 px-2">
                        <p><strong>O(1)</strong> — Constant: Instant. Example: accessing an array by index.</p>
                        <p><strong>O(log n)</strong> — Logarithmic: Cuts the problem in half each step. Example: binary search.</p>
                        <p><strong>O(n)</strong> — Linear: Touches every item once. Example: a single for-loop.</p>
                        <p><strong>O(n log n)</strong> — Linearithmic: Efficient sorting. Example: merge sort.</p>
                        <p><strong>O(n²)</strong> — Quadratic: Loop inside loop. Example: bubble sort. Avoid for large data!</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 1, question: "What does Time Complexity measure?", options: ["How many seconds the code takes", "How many operations the code performs relative to input size", "How many lines of code there are"], correctIndex: 1, explanation: "Time Complexity counts operations (steps), not wall-clock time. It tells us how work scales with input." },
            { id: 2, question: "Why don't we measure algorithm speed in seconds?", options: ["Because hardware speeds vary — a fast PC finishes quicker than a slow one", "Because algorithms don't use clocks", "Because seconds are too small"], correctIndex: 0, explanation: "A gaming PC and an old laptop run the same algorithm in different seconds, but the same number of steps. Steps are universal." },
            { id: 3, question: "A function always returns the first element of an array. Its time complexity is:", options: ["O(n)", "O(1)", "O(n²)"], correctIndex: 1, explanation: "It does 1 step regardless of array size. That is constant time — O(1)." },
            { id: 4, question: "A single for-loop runs from 0 to n. What is the time complexity?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "The loop runs n times, once for each item. That is linear — O(n)." },
            { id: 5, question: "Your code does 3n + 10 steps. In Big-O notation, this is:", options: ["O(3n + 10)", "O(n)", "O(10)"], correctIndex: 1, explanation: "We drop constants (3) and small additive terms (10). The growth rate is linear, so O(n)." },
            { id: 6, question: "Two SEPARATE for-loops, each running n times. Total complexity?", options: ["O(n²)", "O(n)", "O(2n)"], correctIndex: 1, explanation: "Separate loops ADD: O(n) + O(n) = O(2n) = O(n). We drop the constant 2." },
            { id: 7, question: "A for-loop INSIDE another for-loop, both running n times. Total complexity?", options: ["O(n)", "O(2n)", "O(n²)"], correctIndex: 2, explanation: "Nested loops MULTIPLY: n × n = n². Each outer step triggers a full inner loop." },
            { id: 8, question: "Which grows faster: O(n) or O(n²)?", options: ["O(n)", "O(n²)", "They grow at the same rate"], correctIndex: 1, explanation: "O(n²) grows much faster. At n=1000: O(n)=1,000 steps but O(n²)=1,000,000 steps." }
        ]
    },
    {
        id: '2',
        module: MODULE_NAME,
        title: 'What is Space Complexity?',
        shortTitle: '2. Space Complexity',
        type: SectionType.CONCEPT,
        slug: 'what-is-space-complexity',
        definition: "Space Complexity measures how much extra memory (RAM) your algorithm needs to do its job, as a function of the input size. Just like Time Complexity counts steps, Space Complexity counts how much memory you use on top of the input itself.",
        why: "Memory is not infinite. Your phone has 4-8 GB of RAM. If your app creates a huge copy of every dataset it touches, it will crash. In server environments, excessive memory means higher cloud bills. Knowing space complexity helps you write lean, efficient code.",
        example: "Imagine sorting a deck of cards on a table. The cards themselves are the Input Space — you cannot change that. The empty spots on the table where you temporarily place cards while sorting? That is Auxiliary Space — the EXTRA memory your algorithm uses. We want to minimize this extra space.",
        story: `Let's make this super simple.

**What counts as "space"?**
Every variable, every array, every object your code creates takes up memory. Space complexity asks: "How much EXTRA stuff did you create while solving the problem?"

**Two types of space:**
1. **Input Space:** The data you were given. You cannot control this. If someone gives you a list of 1 million names, that is 1 million slots of memory no matter what.
2. **Auxiliary Space:** The EXTRA memory YOUR code uses while processing. This is what we optimize!

**Total Space = Input Space + Auxiliary Space**
When people say "space complexity," they usually mean Auxiliary Space.

**The Backpack Analogy**
Think of it like packing for a trip:
- The clothes you MUST bring (input) = fixed, can't change.
- The extra bags, toiletries, and accessories you add (auxiliary) = YOUR choice!
- Packing light (O(1) auxiliary) = you reuse the same small pouch for everything.
- Packing heavy (O(n) auxiliary) = you bring a new bag for every outfit.

**Why O(1) space is the goal:**
If your code only creates a few variables (like a counter or a sum), no matter how big the input is, that is O(1) space — constant. You used the same tiny amount of scratch paper whether the input was 10 items or 10 million.

**When O(n) space is unavoidable:**
Sometimes you need to create a new array or a hash map to solve the problem efficiently. This costs O(n) space, but it might save you from O(n²) time. This is the famous Space-Time Tradeoff — use more memory to go faster.`,
        revisionHook: "Space Complexity = How much EXTRA memory does your code need?",
        animationType: 'none',
        belAngle: {
            questionStyle: "You create a new array of size n inside your function. What is the auxiliary space?",
            answer: "O(n) — because the extra array grows proportionally to the input size.",
            confusion: "Input Space is NOT auxiliary. Only the extra stuff you create counts. If you modify the input array in-place and only use 2 temp variables, that is O(1) auxiliary space."
        },
        content: (
            <div className="space-y-6">
                <SketchCard title="How It Works — Step by Step">
                    <div className="space-y-3 py-4 text-sm">
                        <p><strong>Step 1:</strong> Ignore the input itself — focus on what NEW memory your code allocates.</p>
                        <p><strong>Step 2:</strong> Count variables, arrays, objects, and recursive call stack frames.</p>
                        <p><strong>Step 3:</strong> Express the total extra memory as a function of n (the input size).</p>
                        <div className="bg-gray-50 p-3 rounded border mt-3">
                            <p className="font-mono text-center">3 variables → <strong>O(1)</strong> (constant, doesn't grow with n)</p>
                            <p className="font-mono text-center">new array of size n → <strong>O(n)</strong> (grows with input)</p>
                            <p className="font-mono text-center">2D grid of n×n → <strong>O(n²)</strong> (grows as square of input)</p>
                        </div>
                    </div>
                </SketchCard>

                <SketchCard title="Visual: O(1) vs O(n) Memory Allocation">
                    <MemoryVisualizer />
                </SketchCard>

                <CodeSnippet
                    title="O(1) Space — Only a Few Variables (Best!)"
                    code={`function findSum(arr) {
    let total = 0;               // 1 variable
    for (let i = 0; i < arr.length; i++) {
        total += arr[i];         // reusing the same variable
    }
    return total;
}
// Whether arr has 10 or 10 million items,
// we only created 1 extra variable (total).
// Auxiliary Space = O(1) — Constant!`}
                />
                <CodeSnippet
                    title="O(n) Space — Creating a New Array"
                    code={`function doubleAll(arr) {
    let result = [];             // brand new array
    for (let i = 0; i < arr.length; i++) {
        result.push(arr[i] * 2); // result grows with input!
    }
    return result;
}
// If arr has 1000 items, result also has 1000 items.
// Extra memory grows WITH the input size.
// Auxiliary Space = O(n)`}
                />
                <CodeSnippet
                    title="O(1) vs O(n) Space — The Tradeoff"
                    code={`// SLOW but memory-friendly: O(n²) time, O(1) space
function hasDuplicateSlow(arr) {
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            if (arr[i] === arr[j]) return true;
        }
    }
    return false;
}

// FAST but uses more memory: O(n) time, O(n) space
function hasDuplicateFast(arr) {
    const seen = new Set();      // extra memory!
    for (let item of arr) {
        if (seen.has(item)) return true;
        seen.add(item);
    }
    return false;
}
// We traded O(n) space for a massive speed boost.`}
                />

                <SketchCard title="Space-Time Tradeoff at a Glance">
                    <div className="grid grid-cols-2 gap-4 py-4 text-sm text-center">
                        <div className="border-2 border-black p-3 rounded bg-red-50">
                            <p className="font-bold">No Extra Memory</p>
                            <p>Time: O(n²)</p>
                            <p>Space: O(1)</p>
                            <p className="text-xs mt-1 text-gray-600">Slow but lean</p>
                        </div>
                        <div className="border-2 border-black p-3 rounded bg-green-50">
                            <p className="font-bold">With a HashSet</p>
                            <p>Time: O(n)</p>
                            <p>Space: O(n)</p>
                            <p className="text-xs mt-1 text-gray-600">Fast but uses more memory</p>
                        </div>
                    </div>
                    <p className="text-center text-xs text-gray-600 mt-2">In most real-world apps, speed wins. Use extra memory when you can afford it.</p>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 101, question: "What does Space Complexity measure?", options: ["How much disk space the program uses", "How much EXTRA memory (RAM) the algorithm needs relative to input size", "How many lines of code there are"], correctIndex: 1, explanation: "Space Complexity is about the extra memory your algorithm allocates while running, scaled to the input size." },
            { id: 102, question: "What is 'Auxiliary Space'?", options: ["The input array itself", "The EXTRA memory your code creates beyond the input", "The total RAM of the computer"], correctIndex: 1, explanation: "Auxiliary Space = only the additional memory your algorithm uses (variables, new arrays, etc.), NOT the input." },
            { id: 103, question: "A function uses 3 variables (no arrays, no recursion). Auxiliary space?", options: ["O(n)", "O(3)", "O(1)"], correctIndex: 2, explanation: "3 variables is a constant amount of memory. It does not grow with input size. O(1)." },
            { id: 104, question: "You create a new array of size n inside a function. Auxiliary space?", options: ["O(1)", "O(n)", "O(n²)"], correctIndex: 1, explanation: "The new array grows proportionally with the input. That is O(n) auxiliary space." },
            { id: 105, question: "What is the Space-Time Tradeoff?", options: ["Faster computers use less memory", "You can often use MORE memory to make your algorithm FASTER (or vice versa)", "Time and space are always equal"], correctIndex: 1, explanation: "Using a HashMap or Set takes O(n) space but gives O(1) lookups, turning O(n²) algorithms into O(n)." },
            { id: 106, question: "Recursive function calls affect space complexity because:", options: ["They use more CPU", "Each call adds a frame to the Call Stack, using memory", "They create new variables only"], correctIndex: 1, explanation: "Every recursive call sits on the call stack until it returns. n recursive calls = O(n) stack space." },
            { id: 107, question: "Modifying the input array directly (in-place) instead of creating a copy helps improve:", options: ["Time Complexity", "Space Complexity", "Both equally"], correctIndex: 1, explanation: "In-place operations avoid creating extra arrays, reducing auxiliary space." },
            { id: 108, question: "Total Space Complexity = ?", options: ["Auxiliary Space only", "Input Space only", "Input Space + Auxiliary Space"], correctIndex: 2, explanation: "Total space is everything: the input data plus any extra memory you allocate." }
        ]
    },
    {
        id: '3',
        module: MODULE_NAME,
        title: 'Best Case, Worst Case, Average Case',
        shortTitle: '3. Best/Avg/Worst',
        type: SectionType.VISUALIZATION,
        slug: 'best-avg-worst-case',
        definition: "Every algorithm can perform differently depending on the input it receives. Best Case is the fastest possible outcome (you got lucky). Worst Case is the slowest possible outcome (worst luck). Average Case is the typical outcome across all possible inputs. We use three mathematical notations to express these: Big-Omega (best), Big-Theta (average), and Big-O (worst).",
        why: "In real-world systems, you cannot control what data users send to your app. A search engine might get a query that matches the very first result (best case) or one buried at the very end (worst case). Engineers always plan for the Worst Case because you cannot rely on luck when millions of users depend on your system.",
        example: "Finding your keys in a messy room. Best Case: they are in your pocket (1 second). Average Case: you check a few spots — the table, the couch, the kitchen (few minutes). Worst Case: they are in the very last place you look (hours).",
        story: `Let's use a simple, concrete example everyone can relate to.

**The "Find the Card" Game**
I shuffle a deck of 52 cards and place them face down. You need to find the Ace of Spades by flipping cards one by one.

**Best Case (Big-Omega / Ω)**
You flip the FIRST card and it is the Ace of Spades! Done in 1 flip.
This is the luckiest possible outcome. We write it as **Ω(1)** — constant time.

In plain English: "The algorithm will take AT LEAST this many steps, no matter what." It is the floor — things can never be faster than this for this algorithm.

**Average Case (Big-Theta / Θ)**
On average, you will flip about half the deck — roughly 26 cards — before finding it.
This is the realistic, everyday scenario. We write it as **Θ(n/2)**, which simplifies to **Θ(n)**.

In plain English: "For most inputs, the algorithm takes roughly this many steps." It is the middle ground between lucky and unlucky.

**Worst Case (Big-O / O)**
The Ace of Spades is the very LAST card. You flip all 52 cards.
This is the unluckiest possible outcome. We write it as **O(n)** — linear time.

In plain English: "The algorithm will NEVER take more than this many steps." It is the ceiling — the guarantee.

**Why do we care most about Worst Case?**
Because in production systems:
- You cannot predict what data comes in.
- Users do not care about "on average it works." They care about "it ALWAYS works."
- If your worst case is too slow, your app crashes for some users, and that is unacceptable.

That is why when someone says "the complexity is O(n)," they almost always mean the **worst case**. It is your safety net.

**Quick Summary:**
- **Ω (Omega)** = Best Case → "At least this fast"
- **Θ (Theta)** = Average Case → "Usually around this"
- **O (Big-O)** = Worst Case → "Never slower than this"`,
        revisionHook: "Big-O = Worst Case = The guarantee your code will never be slower than this.",
        animationType: 'search_visualizer',
        belAngle: {
            questionStyle: "In linear search, finding the target at index 0 is which case?",
            answer: "Best Case — Ω(1). You found it on the very first check, pure luck!",
            confusion: "Best case does NOT mean the algorithm is O(1). The algorithm itself is still O(n) in the worst case. The best case just means you got lucky with THIS particular input."
        },
        content: (
            <div className="space-y-6">
                <SketchCard title="The Three Scenarios at a Glance">
                    <div className="grid grid-cols-3 gap-3 py-4">
                        <div className="border-2 border-green-500 rounded-lg p-3 bg-green-50 text-center">
                            <div className="w-10 h-10 rounded-full bg-green-500 text-white flex items-center justify-center font-bold mx-auto mb-2 text-sm">Ω</div>
                            <p className="font-bold text-sm text-green-800">Best Case</p>
                            <p className="text-xs text-green-700 mt-1">Luckiest input. Minimum steps possible.</p>
                            <p className="font-code text-xs mt-2 bg-green-100 rounded px-2 py-1">Floor</p>
                        </div>
                        <div className="border-2 border-yellow-500 rounded-lg p-3 bg-yellow-50 text-center">
                            <div className="w-10 h-10 rounded-full bg-yellow-500 text-white flex items-center justify-center font-bold mx-auto mb-2 text-sm">Θ</div>
                            <p className="font-bold text-sm text-yellow-800">Average Case</p>
                            <p className="text-xs text-yellow-700 mt-1">Typical input. Expected steps in real world.</p>
                            <p className="font-code text-xs mt-2 bg-yellow-100 rounded px-2 py-1">Middle</p>
                        </div>
                        <div className="border-2 border-red-500 rounded-lg p-3 bg-red-50 text-center">
                            <div className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-bold mx-auto mb-2 text-sm">O</div>
                            <p className="font-bold text-sm text-red-800">Worst Case</p>
                            <p className="text-xs text-red-700 mt-1">Unluckiest input. Maximum steps — the guarantee.</p>
                            <p className="font-code text-xs mt-2 bg-red-100 rounded px-2 py-1">Ceiling</p>
                        </div>
                    </div>
                </SketchCard>

                <SketchCard title="Interactive: Watch All 3 Cases Search Simultaneously">
                    <SearchVisualizer />
                </SketchCard>

                <CodeSnippet
                    title="Linear Search — See All Three Cases"
                    code={`function linearSearch(arr, target) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] === target) return i;  // found it!
    }
    return -1;  // not found
}

// BEST CASE: target is at index 0
//   → 1 comparison → Ω(1)
//
// AVERAGE CASE: target is somewhere in the middle
//   → ~n/2 comparisons → Θ(n)
//
// WORST CASE: target is at the very end, or not in the array
//   → n comparisons → O(n)
//
// We say: "Linear Search is O(n)" because we plan for the worst.`}
                />
                <CodeSnippet
                    title="Real Example — How Input Affects Performance"
                    code={`const names = ["Zoe", "Alice", "Bob", "Charlie", "Diana"];

// Searching for "Zoe": BEST CASE — found at index 0!
linearSearch(names, "Zoe");   // 1 step

// Searching for "Charlie": AVERAGE CASE — found at index 3
linearSearch(names, "Charlie"); // 4 steps

// Searching for "Eve": WORST CASE — not found, checked all 5
linearSearch(names, "Eve");   // 5 steps

// Same algorithm, same code, but different inputs
// give wildly different performance.`}
                />

                <SketchCard title="Why Engineers Always Plan for the Worst">
                    <div className="space-y-2 py-3 text-sm">
                        <p><strong>You can't control your input.</strong> Users send unpredictable data.</p>
                        <p><strong>Best case is luck,</strong> not engineering. You can't build a system on "hopefully the data is nice."</p>
                        <p><strong>Worst case is a promise:</strong> "No matter what happens, performance won't be worse than this."</p>
                        <div className="bg-blue-50 p-3 rounded border mt-3 text-center">
                            <p className="font-bold text-blue-700">When someone says "complexity," they mean Big-O (worst case) unless stated otherwise.</p>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 201, question: "What does Big-O (O) represent?", options: ["The best possible performance", "The worst-case (upper bound) — it will NEVER be slower than this", "The average performance"], correctIndex: 1, explanation: "Big-O is the ceiling/upper bound. It guarantees the algorithm never takes more steps than this." },
            { id: 202, question: "What does Big-Omega (Ω) represent?", options: ["The worst-case scenario", "The best-case (lower bound) — it will take AT LEAST this many steps", "The average scenario"], correctIndex: 1, explanation: "Omega is the floor. The algorithm will never be faster than this for any input." },
            { id: 203, question: "What does Big-Theta (Θ) represent?", options: ["Only the worst case", "The tight/average bound — typical performance for most inputs", "Only the best case"], correctIndex: 1, explanation: "Theta sits between best and worst, representing the realistic average behavior." },
            { id: 204, question: "In linear search, if the target is the very first element, that is:", options: ["Worst Case", "Average Case", "Best Case"], correctIndex: 2, explanation: "Finding it immediately = best possible outcome = Best Case Ω(1)." },
            { id: 205, question: "In linear search, if the target is NOT in the array at all, that is:", options: ["Best Case", "Worst Case", "Average Case"], correctIndex: 1, explanation: "You check every single element and still don't find it = maximum work = Worst Case O(n)." },
            { id: 206, question: "Why do programmers focus on Worst Case (Big-O)?", options: ["Because it is the easiest to calculate", "Because we can't rely on luck in production — we need guarantees", "Because best case never happens"], correctIndex: 1, explanation: "Engineering is about guarantees, not hope. If worst case is acceptable, everything else is a bonus." },
            { id: 207, question: "If an algorithm has Best Case O(1) and Worst Case O(n), we say its complexity is:", options: ["O(1)", "O(n)", "O(n/2)"], correctIndex: 1, explanation: "Unless stated otherwise, 'complexity' means worst case. So we say O(n)." },
            { id: 208, question: "Binary Search has Best: O(1), Average: O(log n), Worst: O(log n). We say it is:", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 2, explanation: "The worst case is O(log n), so we say Binary Search is O(log n). Much faster than linear search!" }
        ]
    },
    {
        id: '4',
        module: MODULE_NAME,
        title: 'Summary & Cheat Sheet',
        shortTitle: '4. Recap',
        type: SectionType.SUMMARY,
        slug: 'complexity-summary',
        definition: "A quick-reference guide covering everything from this module: Time Complexity, Space Complexity, and Best/Average/Worst Case analysis.",
        why: "Use this as a revision sheet before interviews or exams. All the key ideas in one place.",
        example: "Time = count steps. Space = count extra memory. Big-O = worst case guarantee.",
        story: `**Time Complexity — The Key Ideas:**
- Measures how many OPERATIONS your code does, based on input size n.
- O(1) = constant (instant), O(n) = linear (grows with input), O(n²) = quadratic (slow!).
- Count loops: one loop = O(n), nested loops = O(n²), no loops = probably O(1).
- Drop constants: 3n + 5 → O(n). Keep only the fastest-growing term.

**Space Complexity — The Key Ideas:**
- Measures how much EXTRA memory your code uses beyond the input.
- Auxiliary Space = the extra stuff (variables, arrays, call stack).
- O(1) space = you reuse a few variables. O(n) space = you create a new array of size n.
- Space-Time Tradeoff: use more memory (like a HashMap) to make algorithms faster.

**Best, Average, Worst Case — The Key Ideas:**
- Best Case (Ω): luckiest input, minimum steps.
- Average Case (Θ): typical input, expected steps.
- Worst Case (O): unluckiest input, maximum steps — THIS is what we engineer for.
- When someone says "complexity," they mean Big-O (worst case) by default.

**Interview Tip:**
Always state the Time AND Space complexity of your solution. Show you think about both dimensions.`,
        revisionHook: "Time = Steps. Space = Extra Memory. Big-O = Worst Case Guarantee.",
        animationType: 'none',
        belAngle: {
            questionStyle: "What is the one thing to always remember about complexity?",
            answer: "Big-O measures SCALABILITY (growth), not speed. It tells you how performance changes as input grows.",
            confusion: "An O(n) algorithm on a supercomputer is NOT 'better' than O(n) on a laptop. The Big-O is the same — only the constant factor (seconds per step) differs."
        },
        content: (
            <div className="space-y-4">
                <SketchCard title="Quick Reference Card">
                    <div className="space-y-4 py-3 text-sm">
                        <div>
                            <p className="font-bold text-blue-700 mb-1">Time Complexity</p>
                            <p>Count operations. Loops = O(n). Nested loops = O(n²). No loops = O(1).</p>
                            <p>Drop constants: 5n → O(n). Keep biggest term: n² + n → O(n²).</p>
                        </div>
                        <div>
                            <p className="font-bold text-green-700 mb-1">Space Complexity</p>
                            <p>Count extra memory. Few variables = O(1). New array of size n = O(n).</p>
                            <p>Recursion uses stack space: n calls deep = O(n) space.</p>
                        </div>
                        <div>
                            <p className="font-bold text-red-700 mb-1">Best / Average / Worst</p>
                            <p>Ω (Omega) = Best Case. Θ (Theta) = Average. O (Big-O) = Worst Case.</p>
                            <p>Always plan for worst case. Big-O is the default.</p>
                        </div>
                    </div>
                </SketchCard>
                <SketchCard title="The Complexity Ladder" className="bg-gray-50">
                    <div className="text-sm space-y-1 py-2">
                        <p><strong>O(1)</strong> — Constant — Instant, no matter the input size</p>
                        <p><strong>O(log n)</strong> — Logarithmic — Cuts problem in half each step</p>
                        <p><strong>O(n)</strong> — Linear — Visits every item once</p>
                        <p><strong>O(n log n)</strong> — Linearithmic — Efficient sorting</p>
                        <p><strong>O(n²)</strong> — Quadratic — Nested loops, avoid for big data</p>
                        <p><strong>O(2^n)</strong> — Exponential — Only for tiny inputs, extremely slow</p>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: []
    }
];

// Merge Romanized Telugu translations
module1Data.forEach(section => {
    if (module1Telugu[section.id]) {
        (section as any).telugu = module1Telugu[section.id];
    }
});
