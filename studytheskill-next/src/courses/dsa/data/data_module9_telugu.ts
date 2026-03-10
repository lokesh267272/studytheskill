export const module9Telugu: Record<string, any> = {
    '901': {
        title: 'Searching ante enti? (Where is Waldo?)',
        definition: "Searching ante list leda array lo oka specific value (target) ni find cheyadam. Meeku chaalaa items untaayi, vaatilo okati ekkadundo telusukovalanukunthaaru, leda adi undo ledo check cheyalanukunthaaru.",
        why: "Programs eppudu search chesthu untaayi: name tho contact find cheyadam, list lo product find cheyadam, leda user exists undo ledo check cheyadam. Meeru ela search chesthaaru (linear leda binary) decide chesthundi mee program list pedda ayinappudu entha fast ga run avutundo.",
        example: "Phone lo contact find cheyadam laaga: name dorike varaku scroll chesthaaru. Leda dictionary lo word find cheyadam laaga: middle open chesi left leda right ki velthaaru. Rendu searching ye; strategy different.",
        story: `Deenni ground up nundi build cheddaam.

**Searching ante enti?**
Meeku oka list of items untundi (numbers, names, leda emaina). Aa list lo oka item find cheyadam kaavali. Aa item ni **target** antaaru. Target dorike varaku leda list lo ledo ani confirm ayyye varaku list ni check cheyadame searching.

**Everyday examples**
Manam prathi roju idi chesthaamu: phone lo contact find cheyadam, drawer lo sock find cheyadam, leda Google lo query type cheyadam. Code lo, numbers array lo 42 ekkadundo find cheyadam, leda names list lo "Alice" undo ledo check cheyadam.

**Rendu main strategies**
Ee module lo rendu ways choodthaamu: **linear search** (start nundi one by one check cheyadam) mariyu **binary search** (sorted lists kosam maatrame; prathi saari list ni half lo cut cheyadam). First oka edi sorted leda unsorted list ki work avutundi. Second chaalaa faster kani list sorted undaali.`,
        revisionHook: "Searching = list lo target ni find cheyadam. Linear = one by one check, any order. Binary = prathi saari half lo cut, sorted maatrame.",
        belAngle: {
            questionStyle: "Searching ante enti, mariyu manam find chesthunna value ni emi antaaru?",
            answer: "Searching ante list leda array lo oka specific value find cheyadam. Manam find chesthunna value ni target antaaru.",
            confusion: "Searching ni sorting tho confuse cheyakandi. Searching ante item find cheyadam. Sorting ante items ni order lo pettudam. Unsorted list lo search cheyochu (linear search tho) leda sorted list lo search cheyochu (linear leda binary search tho)."
        }
    },
    '902': {
        title: 'Linear Search',
        definition: "Linear search ante list beginning nundi start chesi prathi item ni one by one check cheyadam, target dorike varaku leda end reach ayyye varaku. Idi sorted leda unsorted edi ainaa work avutundi. Best case: target start lo (O(1)). Worst case: target end lo leda missing (O(n)).",
        why: "List sorted lekunte, leda list small ga unte, linear search simple mariyu good enough. List chaalaa pedda sorted list ayithe, binary search chaalaa faster.",
        example: "Messy aisle lo ketchup find cheyadam laaga. One end nundi start chesi prathi bottle choodthaaru target dorike varaku. Jump around cheyyaru. Ade linear search.",
        story: `**Strategy**
Index 0 lo start cheyandi. First item choodandi. Target aa? Ayithe done. Kaadante, next item ki vellandi. Target dorike varaku leda items aypoyye varaku repeat cheyandi.

**Grocery aisle laaga**
Messy aisle lo ketchup find cheyadam imagine cheyandi. One end nundi start chesi prathi bottle choodthaaru dorike varaku. Jump around cheyyaru. Ade linear search.

**Time complexity**
- Best case: target first item. Oka check. So O(1).
- Worst case: target last item, leda list lo ledu. Prathi item check cheyaali. So O(n).

**Eppudu use cheyaali?**
List unsorted ayinappudu leda list small ga unnappudu linear search use cheyandi. Simple mariyu eppudu correct.`,
        revisionHook: "Linear search = start nundi one by one check. Any order lo work avutundi. Best O(1), Worst O(n).",
        belAngle: {
            questionStyle: "Linear search elements ni ela check chesthundi?",
            answer: "Start nundi sequentially one by one check chesthundi, target dorike varaku leda list end ayyye varaku.",
            confusion: "Linear search sorted data ayithe maatrame work avutundi ani anukokandi. Idi ANY list lo work avutundi — sorted leda unsorted. Kani sorted list lo binary search faster."
        }
    },
    '903': {
        title: 'Binary Search',
        definition: "Binary search list sorted unnappudu maatrame work avutundi. Middle item choodandi. Target ayithe done. Target smaller ayithe, left half lo search cheyandi. Target larger ayithe, right half lo search cheyandi. Repeat. Prathi step search space ni half lo cut chesthundi, so worst case O(log n).",
        why: "Sorted list lo, big lists kosam binary search linear search kanna chaalaa faster. Million items ayithe, linear million steps teesukuntundi; binary approximately 20 steps maatrame teesukuntundi.",
        example: "Dictionary lo word find cheyadam laaga. Book ni middle lo open chesthaaru. 'Lemon' kanipistundi. 'Magic' 'Lemon' tarvata vasthundi, so first half throw chesthaaru. Second half tho repeat chesthaaru. Prathi saari problem half lo cut avutundi.",
        story: `**Rule: sorted maatrame**
Binary search list order ni use chesthundi. Target ni middle item tho compare chesi, oka half throw chesthundi. So list sorted undaali. Sorted lekapoyithe, logic wrong avutundi mariyu value undi kuda "not found" anochi.

**Dictionary trick**
"Magic" word find cheyaali. Book ni middle lo open chesthaaru. "Lemon" kanipistundi. "Magic" "Lemon" tarvata vasthundi, so first half throw chesthaaru. Second half tho repeat chesthaaru. Prathi saari problem half lo cut avutundi.

**Time complexity**
- Best case: middle item target. O(1).
- Worst case: oka item migilipoyye varaku half lo cut chesthaaru. Adi approximately log₂(n) steps. So O(log n). 1,000,000 items ayina, approximately 20 steps maatrame.`,
        revisionHook: "Binary search = sorted list maatrame. Prathi saari half lo cut. Best O(1), Worst O(log n). 10 lakh items ki 20 steps!",
        belAngle: {
            questionStyle: "Binary search ki mandatory ga emi kaavaali?",
            answer: "Array sorted ga undaali. Binary search order use chesi decide chesthundi — left ki vello leda right ki vello. Sorted lekapoyithe, logic wrong avutundi.",
            confusion: "Binary search any list lo work avutundi ani anukokandi. SORTED list lo maatrame work avutundi. Unsorted data lo use chesthe wrong results vasthayi leda 'not found' vasthundi value undi kuda."
        }
    },
    '904': {
        title: 'Space Complexity',
        definition: "Space complexity ante search entha extra memory use chesthundo. Iterative binary search (loop tho) konni variables maatrame use chesthundi (low, high, mid), so O(1). Recursive binary search (function itself ni call chesthundi) call stack use chesthundi, so O(log n) endukante approximately log n calls untaayi.",
        why: "Binary search kosam, iterative version takkuva memory use chesthundi. Recursive version chadavadam easy kani stack space use chesthundi. Chaalaa pedda arrays ki, O(1) space matter avvochu.",
        story: `**Iterative (loop)**
Loop use chesthaamu. Moodu variables maatrame kaavaali: low, high, mariyu mid. Array entha pedda ayina, ekkuva variables avasaram ledu. So space O(1).

**Recursive (function itself ni call chesthundi)**
Prathi saari function call cheshinappudu, computer ekkada unnamo save chesthundi (call stack meeda). Function ni approximately log n saarlu call chesthaamu (prathi "half lo cut" ki okasaari). So approximately log n stack frames untaayi. So space O(log n).`,
        revisionHook: "Iterative binary search = O(1) space (konni variables). Recursive = O(log n) space (call stack frames).",
        belAngle: {
            questionStyle: "Iterative mariyu recursive binary search madhya space complexity difference enti?",
            answer: "Iterative: O(1) — konni variables maatrame (low, high, mid). Recursive: O(log n) — prathi recursive call call stack lo frame add chesthundi.",
            confusion: "Rendu versions same time complexity (O(log n)) kani different space complexity untundi. Iterative version space efficiency better. Recursive chadavadam easy kani stack space cost vasthundi."
        }
    },
    '905': {
        title: 'Linear vs Binary mariyu Ekkada Use Cheyaali',
        definition: "List unsorted leda small ayithe linear search use cheyandi. List sorted mariyu big ayithe binary search use cheyandi. Binary search ki random access kaavaali (middle ki jump). Arrays lo adi untundi; plain linked list lo ledu, so linked list lo linear search maatrame use cheyandi.",
        why: "Right search choose cheyadam time save chesthundi. Million items unna sorted array lo, binary search worst case lo linear kanna approximately 50,000 times faster. Unsorted list lo linear search thappa option ledu (leda first sort chesi, tarvata binary).",
        story: `**Eppudu edi use cheyaali?**
- List unsorted leda small? Linear search use cheyandi. Simple mariyu correct.
- List sorted mariyu big? Binary search use cheyandi. Chaalaa faster.

**Arrays vs Linked List**
- **Array:** Oka step lo any index ki jump cheyochu. So binary search kosam middle ki vellochu. Binary search arrays lo baaga work avutundi.
- **Linked List:** Middle ki jump cheyaleru. Head nundi walk cheyaali. So binary search linked list ki set avvadu. Linked list lo linear search use cheyandi.`,
        revisionHook: "Unsorted/small → Linear. Sorted/big → Binary. Array → Binary OK. Linked list → Linear maatrame.",
        belAngle: {
            questionStyle: "Linked list lo binary search enduku use cheyalemu?",
            answer: "Binary search ki middle element ki direct jump kaavaali — adi random access. Linked list lo random access ledu; head nundi walk cheyaali. So binary search efficiently apply cheyalemu.",
            confusion: "Technically linked list lo binary search implement cheyochu kani O(n) steps middle find cheyadaniki walk cheyaali — so advantage motham potundi. Arrays ki O(1) random access untundi, so binary search effectively work avutundi."
        }
    },
    '906': {
        title: 'Pitfalls mariyu Cheat Sheet',
        definition: "Unsorted data meeda binary search use cheyakandi. Result wrong avvochu leda value undi kuda 'not found' raavochu. Summary: Linear = any order, O(n). Binary = sorted maatrame, O(log n). Linked list = linear maatrame.",
        story: `**Main pitfall**
Unsorted list meeda binary search use cheyadam. Algorithm order assume chesthundi. List sorted lekapoyithe, value undi kuda "not found" anochi, leda wrong answer ivvochu. Unsorted data ki eppudu linear search use cheyandi, leda first sort chesi tarvata binary use cheyandi.

**Cheat sheet**
- **Linear search:** Any list lo work avutundi. One by one check. Best O(1), worst O(n).
- **Binary search:** Sorted list maatrame. Prathi saari half lo cut. Best O(1), worst O(log n).
- **Linked list:** Linear search maatrame use cheyandi; middle ki jump cheyaleru.`,
        revisionHook: "Linear = any order, O(n). Binary = sorted maatrame, O(log n). Linked list = linear maatrame. Pitfall: unsorted meeda binary use cheyakandi!",
        belAngle: {
            questionStyle: "Binary search tho most common mistake enti?",
            answer: "Unsorted list meeda binary search use cheyadam. Algorithm order assume chesthundi — sorted lekapoyithe wrong results leda missed values vasthayi.",
            confusion: "Binary search wrong answer vasthundi ante data corrupt ayindi ani anukokandi. Usually data sorted lekapovalane ade problem. Eppudu binary search apply chese mundu data sorted undo confirm cheyandi."
        }
    }
};
