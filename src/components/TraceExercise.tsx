const exercises: Record<string, [string, string, string, string, string, string]> = {
    "sql-select-where": [
        "Who gets the last two lab seats?",
        "The waiting list stores a roll number and a score. Only scores of 60 or higher qualify. In a tie, the lower roll number goes first. Work out which two names you would call before running the query.",
        "WITH results(roll, score) AS (\n  VALUES (14, 60), (9, 85), (5, 60), (4, 59)\n)\nSELECT roll, score FROM results\nWHERE score >= 60\nORDER BY score DESC, roll ASC\nLIMIT 2;",
        "Why does roll 5 get a seat ahead of 14?",
        "9    85\n5    60",
        "WHERE removes roll 4. The first sort places 9 at the front. The second sort puts 5 ahead of 14, so LIMIT stops before 14. If you sort only by score, the database can return either tied row. Change >= to > and only one person qualifies."
    ],
    "group-by-having": [
        "Which workshops need another tutor?",
        "Each row describes one booking. A workshop needs help when at least two confirmed students attend. One student cancelled. Decide whether the cancellation should count before you group the rows.",
        "WITH bookings(room, confirmed) AS (\n  VALUES ('A', 1), ('A', 0), ('B', 1), ('B', 1)\n)\nSELECT room, COUNT(*) AS seats\nFROM bookings\nWHERE confirmed = 1\nGROUP BY room\nHAVING COUNT(*) >= 2;",
        "Why does only one room qualify?",
        "B    2",
        "WHERE discards the cancelled booking before counting. A now has one row and B has two. HAVING checks those group totals. Remove WHERE and both rooms qualify, even though A needs only one seat."
    ],
    "joins-types": [
        "Which students have yet to submit?",
        "The class list has three students. One submitted twice and another never submitted. We need one row per student, including those with no matches. Run the query in SQLite and compare the two counts.",
        "WITH students(id) AS (VALUES (1), (2), (3)),\n     work(student) AS (VALUES (1), (1), (3))\nSELECT s.id, COUNT(w.student), COUNT(*)\nFROM students AS s\nLEFT JOIN work AS w ON w.student = s.id\nGROUP BY s.id\nORDER BY s.id;",
        "Why does student 2 have counts of 0 and 1?",
        "1    2    2\n2    0    1\n3    1    1",
        "The left join retains student 2 and fills the missing work columns with NULL. COUNT(w.student) skips that NULL. COUNT(*) counts the retained row. An inner join would drop student 2 and hide the very person we wanted to find."
    ],
    "module-9-searching-3-binary-search": [
        "Find the first matching seat price",
        "Seats are sorted by price. Three seats cost 40, and we want the first one. Use a half-open interval, with low included and high excluded. On equality, keep looking to the left.",
        "prices = [20, 40, 40, 40, 70, 90]\nlow, high = 0, len(prices)\nwhile low < high:\n    mid = (low + high) // 2\n    if prices[mid] < 40:\n        low = mid + 1\n    else:\n        high = mid\nprint(low)",
        "Why keep searching after a match?",
        "1",
        "The first midpoint is 3. A match there proves that the first 40 is at index 3 or earlier. The next midpoint is 1, then 0. The interval closes at 1. With a missing price this algorithm gives an insertion point, so check bounds and equality before reporting a match."
    ],
    "module-9-searching-4-space-complexity": [
        "Find the hidden cost of a slice",
        "A search can cut its candidate range in half with either two indices or a copied slice. Count how many element references the slices below copy from an eight-item Python list. Ignore the small fixed cost of the list headers.",
        "ids = list(range(8))\nhalf = ids[4:]\nquarter = half[2:]\nlast = quarter[1:]\nprint(len(half) + len(quarter) + len(last))",
        "Does halving guarantee constant extra space?",
        "7",
        "The three lists contain 4, 2 and 1 elements. For a power of two, these copies add up to n − 1 references. An iterative search that changes only two boundaries can use constant auxiliary space. A recursive search using indices also has its call stack."
    ],
    "module-9-searching-6-pitfalls-summary": [
        "Catch a false negative",
        "A list was sorted yesterday. A new ID was appended this morning. A binary search for 3 compares against 4 at index 1, then 2 at index 0, and declares the ID missing. Test the assumption before trusting that result.",
        "ids = [2, 4, 8, 3]\nprint(3 in ids)\nprint(all(a <= b for a, b in zip(ids, ids[1:])))",
        "Which pair violates the ordering rule?",
        "True\nFalse",
        "The pair 8 and 3 is out of order. A linear scan finds 3 at index 3. For one lookup, scanning avoids the cost of sorting. If you plan many searches, sort once and keep the ordering valid after every insertion."
    ]
};

export function TraceExercise({ slug }: { slug?: string }) {
    const exercise = slug && exercises[slug];
    if (!exercise) return null;
    const [title, task, code, question, output, explanation] = exercise;
    return (
        <section className="min-w-0 space-y-4 rounded-xl border border-slate-200 bg-white p-5 leading-7 text-slate-700 md:p-7">
            <p className="text-xs font-bold uppercase tracking-widest text-teal-800">{slug?.startsWith('module-') ? 'Python' : 'SQLite'} practice</p>
            <h2 className="text-xl font-bold text-slate-900">{title}</h2>
            <p>{task}</p>
            <pre className="overflow-x-auto rounded-lg bg-slate-900 p-4 text-sm leading-6 text-white"><code>{code}</code></pre>
            <details>
                <summary className="cursor-pointer font-semibold text-blue-800">{question}</summary>
                <pre className="my-3 overflow-x-auto rounded-lg bg-emerald-50 p-4 text-sm text-emerald-950">{output}</pre>
                <p>{explanation}</p>
            </details>
        </section>
    );
}
