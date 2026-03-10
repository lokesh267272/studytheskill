import React from 'react';
import { SectionType, ContentSection } from '../types';
import {
    StringMemoryView,
    StringVsCharArray,
    StringOperations,
    MutableVsImmutable,
    StringReverse,
    AnagramChecker
} from '../components/StringVisualizations';
import { Highlight, SketchCard } from '../components/SketchyUI';
import { module3Telugu } from './data_module3_telugu';
import { CodeSnippet } from '../components/CodeSnippet';
import { CheckCircle } from 'lucide-react';

const MODULE_NAME = "Module 3: Strings";

export const module3Data: ContentSection[] = [
    {
        id: '301',
        module: MODULE_NAME,
        title: 'What is a String?',
        shortTitle: '1. What is a String?',
        type: SectionType.INTRO,
        slug: 'what-is-a-string',
        definition: "A string is a sequence of characters stored in memory, like beads on a necklace. Each character sits in its own memory slot, arranged in order to form words and sentences.",
        why: "Strings are everywhere in programming — usernames, passwords, file paths, messages, user input. Understanding how strings work in memory helps you write efficient code and avoid common bugs like buffer overflows.",
        example: "Think of a string like a pearl necklace. Each pearl (character) is connected in order. The clasp (\\0) marks the end. If you remove the clasp, you can't tell where the necklace ends!",
        story: `Let's build this from scratch, no prior knowledge needed.

**The Pearl Necklace Analogy**
Imagine a beautiful pearl necklace. Each pearl is a character — 'H', 'e', 'l', 'l', 'o'. They're strung together in a specific order. Change the order, and you get a different word! "Hello" becomes "olleh" if reversed.

**How Strings Live in Memory**
Strings are stored as arrays of characters in contiguous (touching) memory locations. Just like an apartment building where each room is numbered sequentially, each character has an address. The first character is at index 0, the second at index 1, and so on.

**The Hidden Clasp — Null Terminator**
Here's the crucial part: strings end with a special invisible character called the null terminator, written as \\0. This tells the computer "stop reading here!" Without it, the computer would keep reading memory past your string, showing garbage data.

**Why This Matters**
- Length calculation: The computer counts characters until it finds \\0
- Memory safety: \\0 prevents reading past the end of your data
- String operations: All operations depend on finding this terminator

**The Memory Layout**
For the string "HELLO", memory looks like this:
- Address 1000: 'H'
- Address 1001: 'E'
- Address 1002: 'L'
- Address 1003: 'L'
- Address 1004: 'O'
- Address 1005: '\\0' (the stop sign!)

The length is 5 (characters before \\0), but it takes 6 bytes in memory (including \\0).`,
        revisionHook: "String = Characters in sequence + Null terminator (\\0)",
        belAngle: {
            questionStyle: "How is a string stored in memory?",
            answer: "As an array of characters in contiguous memory, ending with a null terminator (\\0). Each character occupies one byte, and the string length is the number of characters before \\0.",
            confusion: "Don't confuse string length (5 for 'HELLO') with memory size (6 including \\0). Also, strings are NOT just text — they're arrays under the hood!"
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <SketchCard title="Visual: How Strings Live in Memory">
                    <StringMemoryView />
                </SketchCard>

                <SketchCard title="Memory Layout — The Apartment Building">
                    <div className="flex justify-center flex-wrap gap-0.5 sm:gap-1 bg-gray-100 p-3 sm:p-4 md:p-6 rounded-lg">
                        {['H', 'E', 'L', 'L', 'O', '\0'].map((c, i) => (
                            <div key={i} className="flex flex-col items-center group">
                                <div className={`w-8 h-8 sm:w-10 sm:h-10 md:w-12 md:h-12 border-2 border-black flex items-center justify-center font-bold shadow-sm relative text-sm sm:text-base md:text-lg
                                    ${c === '\0' ? 'bg-red-100 text-red-600 border-dashed' : 'bg-white'}
                                    group-hover:-translate-y-2 transition-transform
                                `}>
                                    {c}
                                    {c === '\0' && <span className="absolute -top-1 -right-1 sm:-top-2 sm:-right-2 w-2 h-2 sm:w-3 sm:h-3 bg-red-500 rounded-full animate-ping"></span>}
                                </div>
                                <span className="text-[10px] sm:text-xs text-gray-500 font-mono mt-0.5 sm:mt-1">{1000 + i}</span>
                                <span className="text-[10px] sm:text-xs font-bold text-blue-600">{i}</span>
                            </div>
                        ))}
                    </div>
                    <div className="text-center text-xs sm:text-sm bg-yellow-50 p-2 sm:p-3 border border-yellow-200 rounded mt-2 px-2">
                        <p>Base Address (1000) + Offset = Character Address</p>
                        <p className="text-[10px] sm:text-xs mt-1">Length = 5, Memory Size = 6 (includes \\0)</p>
                    </div>
                </SketchCard>

                <CodeSnippet
                    title="String Declaration Examples"
                    code={`// C/C++
char str[] = "HELLO";
// Memory: {'H', 'E', 'L', 'L', 'O', '\\0'}

// JavaScript/Python
let str = "HELLO";
// Same concept, but language handles \\0 automatically

// Accessing characters
str[0]  // 'H' (first character)
str[4]  // 'O' (fifth character)
str[5]  // '\\0' (null terminator)`}
                />
            </div>
        ),
        mcqs: [
            { id: 301, question: "String is a collection of?", options: ["Integers", "Characters", "Booleans"], correctIndex: 1, explanation: "Strings are made up of characters arranged in sequence." },
            { id: 302, question: "String is stored as which data structure?", options: ["Stack", "Queue", "Array"], correctIndex: 2, explanation: "It's fundamentally an array of characters in contiguous memory." },
            { id: 3001, question: "What allows strings to form meaningful words?", options: ["Sequence", "Randomness", "Colors"], correctIndex: 0, explanation: "The order of characters matters — 'HELLO' is different from 'OLLEH'." },
            { id: 3002, question: "What marks the end of a string?", options: ["Space character", "Null terminator (\\0)", "Newline"], correctIndex: 1, explanation: "The null terminator \\0 tells the computer where the string ends." }
        ]
    },
    {
        id: '302',
        module: MODULE_NAME,
        title: 'String vs Character Array',
        shortTitle: '2. String vs Char Array',
        type: SectionType.CONCEPT,
        slug: 'string-vs-char-array',
        definition: "A string is a character array that ends with a null terminator (\\0). A plain character array is just data without this stop sign, making it dangerous to use for text.",
        why: "This distinction prevents bugs! Without \\0, functions like printf() or strlen() don't know where your data ends and will read garbage memory. Understanding this saves you from buffer overflow bugs.",
        example: "Imagine a road with no stop sign. A string has a stop sign (\\0) at the end. A character array is just a road — the computer doesn't know where it ends and might crash into the next street!",
        story: `Let's understand the critical difference.

**Character Array — The Dangerous Road**
A character array is just a collection of characters in memory:
\`\`\`
char arr[] = {'H', 'E', 'L', 'L', 'O'};
\`\`\`
No stop sign. No terminator. When you try to print this or find its length, the computer keeps reading past "HELLO" until it finds a random \\0 somewhere in memory (or crashes).

**String — The Safe Road**
A string is a character array WITH a null terminator:
\`\`\`
char str[] = "HELLO";
// Actually: {'H', 'E', 'L', 'L', 'O', '\\0'}
\`\`\`
The \\0 acts like a stop sign. Functions know exactly where to stop.

**The Printing Problem**
When you print a character array without \\0:
- Computer starts printing: H-E-L-L-O
- Keeps going past your data: ...garbage...more garbage...
- Only stops when it finds a random \\0 in memory

When you print a string with \\0:
- Computer prints: H-E-L-L-O
- Hits \\0 and stops immediately
- Clean, predictable output

**Why Strings vs Arrays Matter**
- **Strings**: Use for text data (names, messages, file paths)
- **Character Arrays**: Use for binary data or when you manually manage the length
- **Rule**: If you're working with text, always use strings (with \\0)`,
        revisionHook: "String = Char Array + \\0 (the stop sign)",
        belAngle: {
            questionStyle: "What's the difference between a character array and a string?",
            answer: "A string is a character array that ends with a null terminator (\\0). This terminator tells functions where the string ends, preventing them from reading past the data.",
            confusion: "Don't think strings are a completely different data type — they ARE character arrays, just with a special ending marker. The \\0 is what makes them safe to use."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <SketchCard title="Visual: The Stop Sign Difference">
                    <StringVsCharArray />
                </SketchCard>

                <CodeSnippet
                    title="The Danger of Missing \\0"
                    code={`// Character Array (Dangerous!)
char arr[] = {'H', 'E', 'L', 'L', 'O'}; 
printf("%s", arr);  // Might print: "HELLO??garbage??"

// String (Safe)
char str[] = "HELLO"; 
// Implicitly: {'H', 'E', 'L', 'L', 'O', '\\0'}
printf("%s", str);  // Prints: "HELLO" (stops at \\0)

// Why strings are better for text:
// - strlen() works correctly
// - strcpy() knows where to stop
// - No buffer overflow bugs`}
                />

                <SketchCard title="Quick Comparison: Strings vs Integer Arrays">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4">
                        <div className="border-2 border-black p-3 sm:p-4 bg-white rounded">
                            <h4 className="font-bold border-b-2 border-gray-200 mb-2 text-sm sm:text-base">Integer Array</h4>
                            <ul className="text-xs sm:text-sm list-disc pl-3 sm:pl-4 space-y-1">
                                <li>No terminator needed</li>
                                <li>Length is fixed/known</li>
                                <li>Example: [1, 2, 3]</li>
                                <li>Size stored separately</li>
                            </ul>
                        </div>
                        <div className="border-2 border-black p-3 sm:p-4 bg-highlight transform rotate-1 rounded">
                            <h4 className="font-bold border-b-2 border-black mb-2 text-sm sm:text-base">String</h4>
                            <ul className="text-xs sm:text-sm list-disc pl-3 sm:pl-4 space-y-1">
                                <li>Needs <strong>\\0</strong> to end</li>
                                <li>Length calculated by counting</li>
                                <li>Example: ['A', 'B', '\\0']</li>
                                <li>\\0 marks the end</li>
                            </ul>
                        </div>
                    </div>
                </SketchCard>
            </div>
        ),
        mcqs: [
            { id: 305, question: "Null character is used to?", options: ["Start string", "Terminate string", "Add space"], correctIndex: 1, explanation: "It marks the end of the string data." },
            { id: 306, question: "String termination symbol is?", options: ["\\n", "\\t", "\\0"], correctIndex: 2, explanation: "The null character \\0 terminates strings." },
            { id: 3003, question: "What happens if \\0 is missing?", options: ["Prints garbage", "Works fine", "Prints nothing"], correctIndex: 0, explanation: "Functions read past the end of your data, showing garbage memory." },
            { id: 3011, question: "Are strings just arrays?", options: ["Yes, fundamentally", "No, completely different"], correctIndex: 0, explanation: "Yes, strings are character arrays with a null terminator." }
        ]
    },
    {
        id: '303',
        module: MODULE_NAME,
        title: 'String Operations',
        shortTitle: '3. String Operations',
        type: SectionType.VISUALIZATION,
        slug: 'string-operations',
        definition: "String operations are actions you perform on strings: finding length, comparing, concatenating (joining), copying, and checking properties like palindromes. Most operations require walking through the string character by character.",
        why: "These are the building blocks of string manipulation. Every program that handles text uses these operations. Understanding their time complexity helps you write efficient code.",
        example: "Think of string operations like working with a necklace: Length = count pearls until you hit the clasp. Compare = check if two necklaces have the same pearls in the same order. Concatenate = join two necklaces together.",
        story: `Let's explore each operation step by step.

**1. Length (strlen)**
The computer doesn't store the length separately. It has to COUNT characters until it finds \\0:
- Start at index 0
- Count: 1, 2, 3...
- Stop when you hit \\0
- Time: O(n) — must check every character

**2. Compare (strcmp)**
Check if two strings are identical:
- Compare character by character
- If any character differs → strings are different
- If you reach \\0 in both → strings are equal
- Time: O(n) — worst case checks all characters

**3. Concatenate (strcat)**
Join two strings together:
- Find the end of first string (where \\0 is)
- Copy characters from second string
- Add new \\0 at the end
- Time: O(n) — must find end, then copy

**4. Copy (strcpy)**
Copy one string to another:
- Copy character by character
- Include the \\0 terminator
- Time: O(n) — must copy every character

**5. Palindrome Check**
Check if string reads same forwards and backwards:
- Use two pointers: left (start) and right (end)
- Compare characters moving inward
- If all match → palindrome
- Time: O(n) — checks half the string

**The Common Pattern**
Notice something? Almost all string operations are O(n). Why? Because strings don't store their length — you must walk through them to find \\0 or process each character.`,
        revisionHook: "Most string operations = O(n) because you must walk through characters",
        belAngle: {
            questionStyle: "What is the time complexity of finding the length of a string?",
            answer: "O(n), where n is the length of the string. The computer must count characters until it finds the null terminator, checking each character once.",
            confusion: "Don't assume length is O(1) — strings don't store their length! Some languages (like Java's String class) do cache the length, but in C/C++, strlen() is always O(n)."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <SketchCard title="Interactive: String Operations Lab">
                    <StringOperations />
                </SketchCard>

                <SketchCard title="How Length Works — The Counting Walk">
                    <div className="bg-yellow-50 p-3 sm:p-4 border-2 border-black rounded relative overflow-hidden">
                        <p className="font-mono text-base sm:text-lg md:text-xl z-10 relative">"HI\\0"</p>
                        <div className="absolute top-0 left-0 w-full h-full opacity-10 flex items-center justify-center text-2xl sm:text-3xl md:text-4xl font-bold">1... 2... STOP</div>
                    </div>
                    <div className="bg-blue-50 p-3 sm:p-4 border-l-4 border-blue-500 mt-3 sm:mt-4">
                        <p className="text-xs sm:text-sm"><strong>The Rule:</strong> Count characters <span className="text-red-600 font-bold">BEFORE</span> the null terminator.</p>
                        <ul className="list-disc pl-4 sm:pl-6 mt-2 space-y-1 text-xs sm:text-sm">
                            <li>Length = 2 ('H', 'I')</li>
                            <li>Size in Memory = 3 (includes \\0)</li>
                            <li>Time Complexity = O(n) — must check each character</li>
                        </ul>
                    </div>
                </SketchCard>

                <CodeSnippet
                    title="Common String Operations"
                    code={`// Length
int len = strlen(str);  // O(n) - counts until \\0

// Compare
if (strcmp(str1, str2) == 0) {  // O(n) - compares character by character
    // Strings are equal
}

// Concatenate
strcat(dest, src);  // O(n) - finds end of dest, then copies src

// Copy
strcpy(dest, src);  // O(n) - copies each character including \\0

// All operations are O(n) because strings don't store length!`}
                />
            </div>
        ),
        mcqs: [
            { id: 307, question: "Length of \"HELLO\" is?", options: ["5", "6", "4"], correctIndex: 0, explanation: "H-E-L-L-O = 5 characters (before \\0)." },
            { id: 308, question: "Null character is included in length?", options: ["Yes", "No"], correctIndex: 1, explanation: "Length counts actual content only, not the terminator." },
            { id: 309, question: "Which operation compares two strings?", options: ["strcat", "strcmp", "strcpy"], correctIndex: 1, explanation: "strcmp (string compare) checks if two strings are equal." },
            { id: 310, question: "Concatenation means?", options: ["Deleting", "Joining", "Reversing"], correctIndex: 1, explanation: "Appending one string to the end of another." },
            { id: 3005, question: "Copying a string requires?", options: ["Just changing variable", "Copying loop/function", "Nothing"], correctIndex: 1, explanation: "Must copy character by character, including \\0." }
        ]
    },
    {
        id: '304',
        module: MODULE_NAME,
        title: 'Time & Space Complexity',
        shortTitle: '4. Time & Space Complexity',
        type: SectionType.CONCEPT,
        slug: 'string-complexity',
        definition: "String operations have O(n) time complexity because you must traverse the string character by character. Space complexity is O(n) because strings grow linearly with the number of characters.",
        why: "Understanding complexity helps you predict performance. If you're processing millions of strings, O(n) operations can become slow. This knowledge helps you optimize your code.",
        example: "Think of reading a book: Time = O(n) because you read each page (character). Space = O(n) because a longer book takes more shelf space (memory).",
        story: `Let's break down why strings have these complexities.

**Time Complexity — The Walking Cost**
Most string operations require "walking" through the string:
- **Length**: Walk until \\0 → O(n)
- **Compare**: Check each character → O(n)
- **Concatenate**: Find end + copy → O(n)
- **Copy**: Copy each character → O(n)

Why O(n)? Because strings don't store their length. You must check each character until you find \\0. Even if you know the length, operations like compare or copy still need to process each character.

**Space Complexity — The Memory Cost**
Space complexity is straightforward:
- Each character takes 1 byte (usually)
- n characters = n bytes
- Plus 1 byte for \\0
- Total: O(n) space

**Real-World Impact**
- Short strings (10 chars): Operations feel instant
- Medium strings (1000 chars): Still fast
- Long strings (1 million chars): Can be slow!
- Very long strings: May need optimization

**Optimization Tips**
- Cache string length if you use it multiple times
- Use string builders for many concatenations
- Consider hash-based comparison for very long strings`,
        revisionHook: "String Time = O(n), Space = O(n) — both grow with length",
        belAngle: {
            questionStyle: "What is the time complexity of most string operations?",
            answer: "O(n), where n is the length of the string. This is because strings don't store their length and operations must traverse character by character until finding \\0.",
            confusion: "Don't confuse this with array access (O(1)). String operations like length, compare, and concatenate are O(n) because they must process each character."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <div className="overflow-x-auto -mx-2 sm:mx-0">
                    <table className="w-full border-2 border-black text-center bg-white shadow-sketch rounded-lg overflow-hidden min-w-[400px]">
                        <thead>
                            <tr className="bg-black text-white">
                                <th className="p-1.5 sm:p-2 text-xs sm:text-sm">Operation</th>
                                <th className="p-1.5 sm:p-2 text-xs sm:text-sm">Time</th>
                                <th className="p-1.5 sm:p-2 text-xs sm:text-sm">Space</th>
                                <th className="p-1.5 sm:p-2 text-xs sm:text-sm">Why?</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr className="border-b border-gray-200">
                                <td className="p-1.5 sm:p-2 font-bold text-xs sm:text-sm">Length</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold text-xs sm:text-sm">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-[10px] sm:text-xs">Walk until \\0</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="p-1.5 sm:p-2 font-bold text-xs sm:text-sm">Compare</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold text-xs sm:text-sm">O(1)</td>
                                <td className="p-1.5 sm:p-2 text-[10px] sm:text-xs">Check every letter</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="p-1.5 sm:p-2 font-bold text-xs sm:text-sm">Concatenate</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-[10px] sm:text-xs">Find end → Copy</td>
                            </tr>
                            <tr className="border-b border-gray-200">
                                <td className="p-1.5 sm:p-2 font-bold text-xs sm:text-sm">Copy</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-[10px] sm:text-xs">Copy each char</td>
                            </tr>
                            <tr>
                                <td className="p-1.5 sm:p-2 font-bold text-xs sm:text-sm">Storage</td>
                                <td className="p-1.5 sm:p-2 text-green-600 font-bold text-xs sm:text-sm">-</td>
                                <td className="p-1.5 sm:p-2 text-red-600 font-bold text-xs sm:text-sm">O(n)</td>
                                <td className="p-1.5 sm:p-2 text-[10px] sm:text-xs">n chars + \\0</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <SketchCard title="Memory Growth Visualization">
                    <div className="flex flex-col items-center border-2 border-black p-3 sm:p-4 bg-white rounded shadow-sm">
                        <p className="mb-2 font-bold text-sm sm:text-base">Storing "ABC":</p>
                        <div className="flex gap-0.5 sm:gap-1">
                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border border-black bg-gray-200 flex items-center justify-center text-sm sm:text-base">A</div>
                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border border-black bg-gray-200 flex items-center justify-center text-sm sm:text-base">B</div>
                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border border-black bg-gray-200 flex items-center justify-center text-sm sm:text-base">C</div>
                            <div className="w-8 h-8 sm:w-9 sm:h-9 md:w-10 md:h-10 border-2 border-red-500 bg-red-100 flex items-center justify-center opacity-70 text-xs sm:text-sm">\0</div>
                        </div>
                        <p className="mt-2 text-xs sm:text-sm text-gray-500 text-center px-2">Takes 4 bytes: 3 characters + 1 terminator</p>
                        <p className="text-[10px] sm:text-xs text-gray-400 mt-1 text-center px-2">Space Complexity: O(n) where n = number of characters</p>
                    </div>
                </SketchCard>

                <div className="bg-yellow-100 p-2 sm:p-3 text-center text-xs sm:text-sm border border-yellow-300 rounded px-2">
                    <strong>Key Insight:</strong> O(n) here means "n is the length of the string". Longer strings = more time and space needed.
                </div>
            </div>
        ),
        mcqs: [
            { id: 311, question: "Time complexity of strlen()?", options: ["O(1)", "O(n)", "O(n^2)"], correctIndex: 1, explanation: "It loops through the string once, checking each character until \\0." },
            { id: 312, question: "Worst-case string comparison?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "If strings are identical, it checks all n characters." },
            { id: 313, question: "Space complexity of string of length n?", options: ["O(1)", "O(n)", "O(n^2)"], correctIndex: 1, explanation: "Proportional to number of characters (n chars + 1 \\0)." },
            { id: 3006, question: "Most string operations are?", options: ["O(1)", "O(n)", "O(log n)"], correctIndex: 1, explanation: "Usually involve traversing the string character by character." }
        ]
    },
    {
        id: '305',
        module: MODULE_NAME,
        title: 'Mutable vs Immutable Strings',
        shortTitle: '5. Mutable vs Immutable',
        type: SectionType.VISUALIZATION,
        slug: 'mutable-vs-immutable',
        definition: "Mutable strings can be changed in place (like a whiteboard). Immutable strings cannot be modified — any change creates a new string (like carving a new stone tablet).",
        why: "This is the biggest difference between programming languages! C/C++ use mutable strings, while Java/Python/JavaScript use immutable strings. Understanding this prevents bugs and helps you write efficient code.",
        example: "Mutable = whiteboard: erase 'H' and write 'J' instantly. Immutable = stone tablet: can't change it, must carve a whole new tablet. The old one stays untouched.",
        story: `This concept trips up many programmers. Let's understand it clearly.

**Mutable Strings (C/C++, Ruby)**
Think of a whiteboard. You can erase and rewrite:
- String "Cat" exists in memory
- Change first character to 'B'
- Same memory location, same address
- Now it says "Bat"
- The old "Cat" is gone forever

**Immutable Strings (Java, Python, JavaScript)**
Think of a stone tablet. You can't change it:
- String "Cat" exists in memory at address 1000
- Try to change first character to 'B'
- Language creates NEW string "Bat" at address 1500
- Original "Cat" still exists at 1000
- Variable now points to new address

**Why Immutability?**
- **Thread Safety**: Multiple threads can read without locking
- **Security**: Can't accidentally modify shared strings
- **Simplicity**: No buffer overflow bugs
- **Trade-off**: More memory usage (old strings stay in memory)

**Performance Implications**
- **Mutable**: Fast modifications, less memory
- **Immutable**: Slower modifications (must create new), more memory
- **Solution**: Use StringBuilder/StringBuffer for many modifications

**The Memory View**
Mutable: One string, one address, changes in place
Immutable: Each modification creates a new string at a new address`,
        revisionHook: "Mutable = whiteboard (change in place), Immutable = stone (create new)",
        belAngle: {
            questionStyle: "What happens when you modify an immutable string?",
            answer: "A new string is created in memory, and the variable points to the new address. The original string remains unchanged at its original memory location.",
            confusion: "Don't think immutable means you can't change the variable — you CAN reassign it. What you can't do is modify the string object itself in place."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <SketchCard title="Interactive: Mutable vs Immutable">
                    <MutableVsImmutable />
                </SketchCard>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 sm:gap-4 text-center text-xs sm:text-sm">
                    <div className="p-3 sm:p-4 border-2 border-green-600 bg-green-50 rounded">
                        <h4 className="font-bold text-base sm:text-lg mb-1">Mutable (Whiteboard)</h4>
                        <p className="font-mono text-[10px] sm:text-xs mb-2">C, C++, Ruby</p>
                        <hr className="my-2 border-green-200" />
                        <p className="text-[10px] sm:text-xs">You can erase 'H' and write 'J' instantly.</p>
                        <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Same memory address, modified in place</p>
                    </div>
                    <div className="p-3 sm:p-4 border-2 border-blue-600 bg-blue-50 rounded">
                        <h4 className="font-bold text-base sm:text-lg mb-1">Immutable (Stone)</h4>
                        <p className="font-mono text-[10px] sm:text-xs mb-2">Java, Python, JS</p>
                        <hr className="my-2 border-blue-200" />
                        <p className="text-[10px] sm:text-xs">You can't change it. You must carve a <strong>whole new tablet</strong>.</p>
                        <p className="text-[10px] sm:text-xs mt-2 text-gray-600">New memory address, old string preserved</p>
                    </div>
                </div>

                <CodeSnippet
                    title="Code Examples"
                    code={`// Mutable (C++)
char str[] = "Cat";
str[0] = 'B';  // Changes in place
// str now contains "Bat" at same address

// Immutable (Java)
String str = "Cat";
str = str.replace('C', 'B');  // Creates NEW string
// Original "Cat" still exists in memory
// str now points to new "Bat" string

// For many modifications, use StringBuilder:
StringBuilder sb = new StringBuilder("Cat");
sb.setCharAt(0, 'B');  // More efficient
String result = sb.toString();`}
                />
            </div>
        ),
        mcqs: [
            { id: 314, question: "Java strings are?", options: ["Mutable", "Immutable", "Both"], correctIndex: 1, explanation: "Once created, they cannot be changed. Modification creates a new instance." },
            { id: 315, question: "Immutable means?", options: ["Can be changed", "Cannot be changed", "Deleted instantly"], correctIndex: 1, explanation: "The string object itself cannot be modified after creation." },
            { id: 322, question: "If a string is Immutable, modifying it:", options: ["Changes it in place", "Creates a new copy", "Crashes program"], correctIndex: 1, explanation: "Original memory is untouched, a new string is created." }
        ]
    },
    {
        id: '306',
        module: MODULE_NAME,
        title: 'Classic String Problems',
        shortTitle: '6. Classic Problems',
        type: SectionType.CONCEPT,
        slug: 'classic-string-problems',
        definition: "Common string problems in interviews include palindrome checks, reversing strings, and anagram detection. These test your understanding of two-pointer techniques and character frequency counting.",
        why: "These problems appear in almost every coding interview. Mastering them builds your problem-solving skills and demonstrates your understanding of string manipulation techniques.",
        example: "Palindrome: 'RACECAR' reads the same forwards and backwards. Reverse: 'HELLO' becomes 'OLLEH'. Anagram: 'LISTEN' and 'SILENT' have the same letters in different orders.",
        story: `Let's solve these step by step.

**1. Palindrome Check**
A palindrome reads the same forwards and backwards:
- "RACECAR" → same both ways
- "HELLO" → different

**Solution: Two Pointers**
- Left pointer starts at beginning
- Right pointer starts at end
- Compare characters moving inward
- If all match → palindrome
- Time: O(n), Space: O(1)

**2. Reverse String**
Flip the string: "HELLO" → "OLLEH"

**Solution: Two Pointers Swap**
- Left pointer at start, right at end
- Swap characters
- Move pointers inward
- Repeat until they meet
- Time: O(n), Space: O(1) if done in-place

**3. Anagram Check**
Two strings have same letters, different order:
- "LISTEN" and "SILENT" are anagrams
- "HELLO" and "WORLD" are not

**Solution: Character Frequency**
- Count frequency of each character in string 1
- Count frequency of each character in string 2
- Compare frequencies
- If all match → anagrams
- Time: O(n), Space: O(k) where k = unique characters

**Key Techniques**
- Two pointers for palindrome/reverse
- Frequency counting for anagrams
- All are O(n) time complexity`,
        revisionHook: "Palindrome/Reverse = Two pointers, Anagram = Frequency counting",
        belAngle: {
            questionStyle: "How do you check if a string is a palindrome?",
            answer: "Use two pointers: one at the start and one at the end. Compare characters while moving pointers inward. If all characters match, it's a palindrome. Time complexity is O(n).",
            confusion: "Don't create a reversed copy to compare — that uses extra space. Use two pointers for O(1) space solution."
        },
        content: (
            <div className="space-y-4 sm:space-y-6">
                <div className="space-y-3 sm:space-y-4">
                    <div className="flex items-center gap-2 sm:gap-4 p-3 sm:p-4 border-l-4 border-purple-500 bg-purple-50 shadow-sm rounded">
                        <div className="text-2xl sm:text-3xl">🏎️</div>
                        <div className="flex-1">
                            <strong className="text-sm sm:text-base md:text-lg">Palindrome Check</strong>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1">"RACECAR" forwards is "RACECAR" backwards.</p>
                            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Use two pointers moving inward, comparing characters.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 p-3 sm:p-4 border-l-4 border-orange-500 bg-orange-50 shadow-sm rounded">
                        <div className="text-2xl sm:text-3xl">🔄</div>
                        <div className="flex-1">
                            <strong className="text-sm sm:text-base md:text-lg">Reverse String</strong>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1">"HELLO" → "OLLEH". Usually done with Two Pointers.</p>
                            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Swap characters from both ends moving inward.</p>
                        </div>
                    </div>
                    <div className="flex items-center gap-2 sm:gap-4 p-3 sm:p-4 border-l-4 border-teal-500 bg-teal-50 shadow-sm rounded">
                        <div className="text-2xl sm:text-3xl">🔠</div>
                        <div className="flex-1">
                            <strong className="text-sm sm:text-base md:text-lg">Anagrams</strong>
                            <p className="text-xs sm:text-sm text-gray-600 mt-1">"LISTEN" and "SILENT". Same letters, different order.</p>
                            <p className="text-[10px] sm:text-xs text-gray-500 mt-1">Count character frequencies and compare.</p>
                        </div>
                    </div>
                </div>

                <SketchCard title="Interactive: Reverse String">
                    <StringReverse />
                </SketchCard>

                <SketchCard title="Interactive: Anagram Checker">
                    <AnagramChecker />
                </SketchCard>

                <CodeSnippet
                    title="Palindrome Check Code"
                    code={`bool isPalindrome(string s) {
    int left = 0;
    int right = s.length() - 1;
    
    while (left < right) {
        if (s[left] != s[right]) {
            return false;  // Mismatch found
        }
        left++;
        right--;
    }
    return true;  // All characters matched
}
// Time: O(n), Space: O(1)`}
                />

                <CodeSnippet
                    title="Reverse String Code"
                    code={`void reverseString(char* s, int length) {
    int left = 0;
    int right = length - 1;
    
    while (left < right) {
        // Swap characters
        char temp = s[left];
        s[left] = s[right];
        s[right] = temp;
        
        left++;
        right--;
    }
}
// Time: O(n), Space: O(1)`}
                />
            </div>
        ),
        mcqs: [
            { id: 318, question: "Palindrome means?", options: ["Reads same forwards/backwards", "Contains all vowels", "Is empty"], correctIndex: 0, explanation: "A palindrome reads identically in both directions, e.g., RACECAR." },
            { id: 319, question: "Reverse string output of 'ABC'?", options: ["ABC", "CBA", "BCA"], correctIndex: 1, explanation: "Reversing flips the order: A-B-C becomes C-B-A." },
            { id: 3009, question: "Anagrams have?", options: ["Same letters, different order", "Different letters", "Same meaning"], correctIndex: 0, explanation: "Anagrams contain the same characters in different arrangements, e.g., LISTEN → SILENT." }
        ]
    },
    {
        id: '307',
        module: MODULE_NAME,
        title: 'Summary & Common Pitfalls',
        shortTitle: '7. Summary & Pitfalls',
        type: SectionType.SUMMARY,
        slug: 'string-summary',
        definition: "Strings are character arrays ending with \\0. Most operations are O(n). Mutable strings change in place; immutable strings create new instances. Common pitfalls include forgetting \\0, confusing length with size, and using == instead of equals().",
        why: "Quick reference for interviews and avoiding common bugs. These mistakes cause buffer overflows, incorrect comparisons, and memory issues.",
        example: "Trap: Assuming 'ABC' takes 3 bytes (it takes 4 with \\0). Trap: Using == in Java compares memory addresses, not content. Always use .equals() for string comparison.",
        story: `Let's review the key points and common mistakes.

**The Essentials**
1. **String = Char Array + \\0**: Strings are arrays with a terminator
2. **Length vs Size**: Length = characters before \\0, Size = length + 1 (includes \\0)
3. **Operations = O(n)**: Most operations traverse the string
4. **Mutable vs Immutable**: Know which your language uses

**Common Pitfalls**

**Trap #1: The Phantom Byte**
Assuming "ABC" takes 3 bytes. Wrong! It takes 4:
- A (1 byte)
- B (1 byte)  
- C (1 byte)
- \\0 (1 byte)
Total: 4 bytes

**Trap #2: == vs equals()**
In Java/JavaScript:
- \`==\` checks if variables point to the SAME object in memory
- \`.equals()\` checks if the TEXT content is the same
- Always use .equals() for string comparison!

**Trap #3: Missing Null Terminator**
Creating a character array without \\0:
- Functions read past your data
- Shows garbage memory
- Can cause crashes
- Always include \\0!

**Trap #4: Off-by-One Errors**
- String indices: 0 to length-1
- \\0 is at index = length
- Common mistake: accessing str[length] thinking it's valid

**Quick Reference**
- Length calculation: O(n)
- Comparison: O(n)
- Concatenation: O(n)
- Space: O(n)
- Mutable: C, C++, Ruby
- Immutable: Java, Python, JavaScript`,
        revisionHook: "String = Char Array + \\0 | Operations = O(n) | Use equals() not == | Remember the phantom byte",
        belAngle: {
            questionStyle: "What are common mistakes when working with strings?",
            answer: "Forgetting the null terminator, confusing length with memory size, using == instead of equals() for comparison, and off-by-one errors when accessing string indices.",
            confusion: "Don't assume strings store their length — they don't! Don't use == for string comparison in Java/JS — use .equals() or ===. Always remember the \\0 takes one extra byte."
        },
        content: (
            <div className="space-y-3 sm:space-y-4">
                <SketchCard title="The Cheat Sheet" className="bg-yellow-50">
                    <ul className="space-y-2 font-bold text-sm sm:text-base md:text-lg">
                        <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> String = Char Array + \\0</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> All Ops (Len, Cmp, Cat) = O(n)</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> Java Strings = Immutable (Stone)</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> C/C++ Strings = Mutable (Whiteboard)</li>
                        <li className="flex items-center"><CheckCircle className="mr-2 text-green-600 w-4 h-4 sm:w-5 sm:h-5 flex-shrink-0" /> Space Complexity = O(n)</li>
                    </ul>
                </SketchCard>

                <h3 className="text-base sm:text-lg md:text-xl font-bold text-red-600 mb-3 sm:mb-4">Don't Get Bitten! Common Traps</h3>

                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded transform rotate-1 shadow-sm">
                    <span className="text-sm sm:text-base md:text-lg font-bold">Trap #1: The Phantom Byte</span>
                    <p className="mt-1 text-xs sm:text-sm">Assuming "ABC" takes 3 bytes. Nope! It takes 4. <br />(A, B, C, \\0).</p>
                    <p className="text-[10px] sm:text-xs mt-2 text-gray-600">Always remember: Length + 1 = Memory Size</p>
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded transform -rotate-1 shadow-sm mt-2">
                    <span className="text-sm sm:text-base md:text-lg font-bold">Trap #2: "==" vs "equals()"</span>
                    <p className="mt-1 text-xs sm:text-sm">In Java/JS, <span className="font-mono">==</span> checks if they are the <em>same object</em> in memory. Use <span className="font-mono">.equals()</span> or <span className="font-mono">===</span> to check the text!</p>
                    <CodeSnippet
                        title="Wrong vs Right"
                        code={`// WRONG (Java)
if (str1 == str2) { ... }  // Compares addresses!

// RIGHT
if (str1.equals(str2)) { ... }  // Compares content

// RIGHT (JavaScript)
if (str1 === str2) { ... }  // Compares content`}
                    />
                </div>

                <div className="bg-red-50 border-2 border-red-300 p-3 sm:p-4 rounded transform rotate-1 shadow-sm mt-2">
                    <span className="text-sm sm:text-base md:text-lg font-bold">Trap #3: Missing Null Terminator</span>
                    <p className="mt-1 text-xs sm:text-sm">Creating a character array without \\0 causes functions to read past your data, showing garbage memory or crashing.</p>
                    <CodeSnippet
                        title="Dangerous Code"
                        code={`// DANGEROUS
char arr[] = {'H', 'E', 'L', 'L', 'O'};  // No \\0!
printf("%s", arr);  // May print garbage

// SAFE
char str[] = "HELLO";  // Includes \\0 automatically`}
                    />
                </div>

                <div className="bg-blue-50 border-2 border-blue-300 p-3 sm:p-4 rounded shadow-sm mt-3 sm:mt-4">
                    <h4 className="font-bold text-sm sm:text-base md:text-lg mb-2">Quick Reference Table</h4>
                    <div className="overflow-x-auto -mx-2 sm:mx-0">
                        <table className="w-full text-xs sm:text-sm border border-black min-w-[300px]">
                            <thead className="bg-black text-white">
                                <tr>
                                    <th className="p-1.5 sm:p-2 border border-white">Operation</th>
                                    <th className="p-1.5 sm:p-2 border border-white">Time</th>
                                    <th className="p-1.5 sm:p-2 border border-white">Space</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white">
                                <tr>
                                    <td className="p-1.5 sm:p-2 border border-black">Length</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-red-600 font-bold">O(n)</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-green-600 font-bold">O(1)</td>
                                </tr>
                                <tr>
                                    <td className="p-1.5 sm:p-2 border border-black">Compare</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-red-600 font-bold">O(n)</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-green-600 font-bold">O(1)</td>
                                </tr>
                                <tr>
                                    <td className="p-1.5 sm:p-2 border border-black">Concatenate</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-red-600 font-bold">O(n)</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-red-600 font-bold">O(n)</td>
                                </tr>
                                <tr>
                                    <td className="p-1.5 sm:p-2 border border-black">Storage</td>
                                    <td className="p-1.5 sm:p-2 border border-black">-</td>
                                    <td className="p-1.5 sm:p-2 border border-black text-red-600 font-bold">O(n)</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        ),
        mcqs: [
            { id: 320, question: "Which has null character?", options: ["Int Array", "String", "Float Array"], correctIndex: 1, explanation: "Strings specifically use \\0 to mark the end." },
            { id: 321, question: "String \"AB\" occupies how many bytes?", options: ["2", "3", "4"], correctIndex: 1, explanation: "A (1 byte) + B (1 byte) + \\0 (1 byte) = 3 bytes total." },
            { id: 3007, question: "Does string space grow with content?", options: ["Yes", "No"], correctIndex: 0, explanation: "More characters = more memory needed (O(n) space complexity)." }
        ]
    }
];

// Merge Romanized Telugu translations
module3Data.forEach(section => {
    if (module3Telugu[section.id]) {
        (section as any).telugu = module3Telugu[section.id];
    }
});
