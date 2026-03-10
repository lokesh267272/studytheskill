export const module2Telugu: Record<string, any> = {
    '201': {
        title: 'Array ante enti?',
        definition: "Array ante oka same type items collection, memory lo side-by-side (contiguous) ga store chesindi. Egg carton laaga anukondi: fixed slots, gaps levu, anni same size. Oka index isthe, computer direct ga aa element ki jump chestundi — idi O(1) access.",
        why: "Array ante almost anni data structures ki foundation. Lists, stacks, queues, hash tables — anni array use chestaayi inside. Array ela work avutundo teliste, computer data ela store chestundo, ela access chestundo artham avutundi.",
        example: "10 songs unna playlist oka array. Song 1 index 0 lo, Song 5 index 4 lo untundi. Oka song ki jump cheyadaniki computer oka simple formula use chestundi: start address + (index × size). Search cheyakunda, scan cheyakunda — direct ga O(1) lo access.",
        story: `Scratch nundi build cheddaam.\n\n**Egg Carton Analogy**\nExactly 12 eggs hold ayye carton imagine cheyandi. Anni slots same size. Oka block lo stuck ga untaayi — gaps levu. 13th slot add cheyaali ante, new carton teeskovaali. Adi array.\n\n**Moodu Rules**\n1. **Fixed Size:** Chala languages lo, size upfront declare chestaaru. Ekkuva space kaavaali ante, new bigger array create chesi anni copy cheyaali.\n2. **Contiguous:** Anni slots memory lo oka block lo side-by-side untaayi. Anduke computer instant ga oka element ekkada untundo calculate cheyagaladu.\n3. **Same Type:** Prathi slot same kind of data hold chestundi. Integers tho integers. Strings tho strings. Mix cheyakoodadu.\n\n**Zero-Based Indexing**\nCS lo, manam 0 nundi count chestaam. First element index 0 lo, fifth element index 4 lo, nth element index n-1 lo untundi. Endukante index ante start nundi enni steps ani artham. First item 0 steps dooram.\n\n**Magic Formula**\nArrays contiguous ga untaayi kaabatti, computer oka element address instant ga calculate cheyagaladu:\n**Address = Start + (Index × Size)**\nAnduke arr[1000] access cheyadaniki arr[0] access cheyadaniki same time — oka addition, oka memory lookup. **O(1) random access.**`,
        revisionHook: "Array = Contiguous + Same Type + O(1) Access.",
        belAngle: {
            questionStyle: "Array element ni index tho access cheyadaniki time complexity enti?",
            answer: "O(1) — computer oka simple formula tho direct ga aa address ki jump chestundi.",
            confusion: "INDEX tho access O(1). Kani VALUE search cheyadam (e.g., '42 ekkada undi' ani) O(n) — ennoka element check cheyaali."
        }
    },
    '202': {
        title: 'Array Operations — Insert, Delete, Search',
        definition: "Arrays reading ki chala fast (O(1)), kani middle lo insert leda delete cheyadaniki slow (O(n)) — endukante elements shift avvaali space create cheyadaniki leda fill cheyadaniki. Unsorted array lo search O(n) — prathi element check cheyaali.",
        why: "Data structure choose cheyyappudu, ee operations trade-off ni balance cheyaali. Index tho fast lookup kaavaala? Array vadandi. Middle lo frequent insertions kaavaala? Linked list consider cheyandi. Prathi operation cost teliste, correct tool pick cheyagalaru.",
        example: "Cinema Seat Problem: Meeru mariyu 4 friends oka row lo kurchuntaaru. Kotta friend vastundi, middle lo kurchovaali antaadu. Right side lo unna andaru oka seat scoot avvaali. Aa shifting O(n) — array middle lo insert cheseppudu same pain feel avutundi.",
        story: `Prathi operation break down cheddaam.\n\n**Access (Read) — O(1)**\nMeeru idi already telusukuntaaru. Index isthe, value vastuundi. Formula direct ga teestuundi. Netflix minute 55:00 ki jump cheyadam — same idea.\n\n**Search (Value kaavadam) — O(n)**\nArray unsorted unte, choice ledu: index 0 check cheyandi, tarvata 1, tarvata 2... dorikithe leda run out ayithe. Average case: ~n/2 checks. Worst case: n checks. Anduke O(n) antaamu.\n\n**Insert (Position lo) — O(n)**\nIndex 2 lo insert cheyadaniki, index 2 nundi anni elements oka slot right ki shift avvaali. Potentially n elements move avutaayi. Only cheap insert ante dynamic array yokka *end* lo — O(1) amortized (shifting ledu).\n\n**Delete (Position lo) — O(n)**\nSame story. Index 2 remove cheyandi? Tarvata unna anni elements left ki shift avvaali gap fill cheyadaniki. n-1 elements move avutaayi. O(n).\n\n**Report Card**\n- **Access by index:** O(1) — Formula, direct jump\n- **Search (unsorted):** O(n) — Prathi item check cheyaali\n- **Insert (middle):** O(n) — Right ki shift\n- **Delete (middle):** O(n) — Left ki shift`,
        revisionHook: "Arrays: Fast Read O(1), Middle lo Insert/Delete Slow O(n).",
        belAngle: {
            questionStyle: "Array lo insert cheyadaniki shifting avoid cheyaali ante best place ekkada?",
            answer: "End lo — ennoka element move avvaali. Dynamic arrays lo O(1).",
            confusion: "Beginning lo insert = anni n elements shift = O(n). End lo insert = shift ledu = O(1). Chala difference!"
        }
    },
    '203': {
        title: 'Array Types — 1D & 2D',
        definition: "1D array ante oka line of elements (queue laaga). 2D array ante rows mariyu columns unna grid (chessboard leda Excel sheet laaga). 2D array conceptually 'array of arrays' — prathi row itself oka array.",
        why: "1D arrays anni chota untaayi: lists, buffers, strings (char arrays ga). 2D arrays matrices, images (pixels), game boards, spreadsheets model chestaayi. Rendu telusukkovadaniki real programs ki essential.",
        example: "1D: Todo list — [Milk kondi, Amma ki call cheyandi, Report finish cheyandi]. 2D: Chessboard — 8 rows × 8 columns. Row 2, column 5 lo unna piece teesukkovadaniki board[2][5] use chestaam.",
        story: `**1D Array — The Line**\nOka single row of slots. Queue of people leda bookshelf laaga. Oka index kaavaali: arr[i].\n\n**2D Array — The Grid**\nRows mariyu columns. Spreadsheet leda chessboard laaga. Rendu indices kaavaali: arr[row][col]. Memory lo, 2D arrays often oka long block ga store avutaayi: row 0 first, tarvata row 1, tarvata row 2... Position formula: base + (row × cols + col).\n\n**2D = Array of Arrays enduku?**\nChala languages lo, 2D array literally oka array, daani prathi element oka array. Kaabatti matrix[1] second row (oka 1D array) istuundi, mariyu matrix[1][2] aa row yokka third element istuundi.\n\n**Common Uses**\n- 1D: Lists, strings, buffers, stacks, queues (arrays backed)\n- 2D: Images (rows × cols of pixels), game boards, graphs ki adjacency matrices`,
        revisionHook: "1D = arr[i]. 2D = arr[row][col]. 2D ante grid.",
        belAngle: {
            questionStyle: "Spreadsheet ni best ga model cheyyadaniki?",
            answer: "2D array — rows mariyu columns of cells.",
            confusion: "1D ante line. 2D ante grid. Table leda spreadsheet ki rendu dimensions untaayi."
        }
    },
    '204': {
        title: 'Static vs Dynamic Arrays',
        definition: "Static array creation lo fixed size untundi (C/C++ int arr[10]). Dynamic array full ayinapudu automatically grow avutundi (Python list, Java ArrayList, JavaScript array) — internally bigger block allocate chesi, anni copy chesi, old one free chestundi.",
        why: "Static arrays fast mariyu predictable, kani rigid. Dynamic arrays flexibility istuundi — size upfront guess cheyakkarledu. Chala modern languages default ga dynamic arrays use chestaayi. Resize cost (occasional O(n) copy) artham chesukunte, appending usually O(1) amortized enduku ani telustundi.",
        example: "Static: Exactly 50 spots unna parking lot. Full ayithe, done. Dynamic: Busy ayinapudu more tables add chese restaurant — 'resizes' by bigger space ki move ayyi anni copy chestundi.",
        story: `**Static Array (C/C++)**\nint arr[100];\nAdi ade. 100 slots, forever. 101 kaavaala? New array of 101 create cheyandi, 100 elements copy cheyandi, old one delete cheyandi. Programmer manually cheyaali.\n\n**Dynamic Array (Python list, ArrayList, JS array)**\nMeeru just append chestaru. Backing array full ayinapudu, language quietly:\n1. New array allocate chestundi (often 2× size)\n2. Anni elements copy chestundi\n3. Old array free chestundi\n4. Mee new element add chestundi\n\nKaabatti oka single append usually O(1), kani resize jarigite occasionally O(n). Chala appends meeda average chesthe, O(1) per operation — daannini *amortized* O(1) antaamu.\n\n**Tradeoff**\n- Static: Resize overhead ledu, kani fixed size\n- Dynamic: Flexible size, occasional expensive resize`,
        revisionHook: "Static = fixed size. Dynamic = full ayinapudu grow avutundi (copy & grow).",
        belAngle: {
            questionStyle: "Dynamic array full ayinapudu ela grow avutundi?",
            answer: "New bigger array allocate chestundi, anni elements copy chestundi, tarvata old one free chestundi. Occasional O(n) cost.",
            confusion: "Same memory stretch avvadu. New memory create chesi copy chestundi. Anduke resize O(n)."
        }
    },
    '205': {
        title: 'Summary & Cheat Sheet',
        definition: "Arrays: contiguous, same-type, O(1) access. Reading ki best; middle lo insert/delete ki worst. Static = fixed size; Dynamic = full ayinapudu grow avutundi. Fast random access kaavaali ante array vadandi; frequent insertions kaavaali ante linked list vadandi.",
        why: "Interviews ki quick reference. Moodu vishayaalu: Access O(1), Shift O(n), 0 nundi start.",
        example: "Array use cheyandi: sorting, binary search, hash table buckets, stack/queue backing. Avoid cheyandi: middle lo frequent insert/delete — linked list use cheyandi.",
        story: `**Manchidi**\n- O(1) random access — index tho lookups ki unbeatable\n- Cache-friendly (contiguous = practice lo fast)\n- Simple, efficient memory (extra pointers levu)\n\n**Cheddu**\n- Fixed size (static) leda expensive resize (dynamic)\n- Middle lo insert/delete = O(n) shifting\n- Andarnni move cheyakunda easily add/remove cheyalemu\n\n**Pitfalls**\n1. **Off-by-one:** 0 to n-1 badulu 1 to n loop cheyyadam. Classic bug.\n2. **\"Insert fast\" myth:** Only end lo! Middle insert = O(n).\n3. **Reservation waste:** arr[1000] lo 1 item unte kuda 1000 ki space use avutundi.\n\n**Quick Reference**\n- Access: O(1)\n- Search (unsorted): O(n)\n- Insert middle: O(n)\n- Delete middle: O(n)\n- Space: O(n)`,
        revisionHook: "Array = O(1) access, O(n) shift. 0 nundi start. Random access ki use cheyandi.",
        belAngle: {
            questionStyle: "Array kante linked list ni prefer cheyyaali ante eppudu?",
            answer: "Middle lo frequent insertions/deletions kaavaali ante — linked list shifting avoid chestundi.",
            confusion: "Access mariyu index telusunnapudu array wins. Dynamic insert/delete ki linked list wins."
        }
    }
};
