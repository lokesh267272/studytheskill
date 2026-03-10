export const module8Telugu: Record<string, any> = {
    '801': {
        title: 'Hashing ante enti? (Valet Parking)',
        definition: "Hashing ante data ni quickly store chesi find chese oka way. Oka key (word leda number laanti) ni table lo oka index ga convert chesthaamu. Key use chesi index teesukoni, directly aa spot ki vellipothaamu.",
        why: "Hashing meeku chaalaa fast lookups isthundi. Prathi item ni one by one check chese badulu, directly right place ki jump chesthaamu. Programs daanni passwords safely store cheyadaniki, code lo variable names find cheyadaniki, mariyu data cache chesi faster ga load cheyadaniki use chesthayi.",
        example: "Valet parking ni imagine cheyandi. Meeru keys ichhi, 'Spot 5' ani ticket vasthundi. Tirigi vachinappudu, directly Spot 5 ki velthaaru. Row by row walk cheyaru. Ticket hash laanti — exactly ekkadiki vellali cheptundi.",
        story: `Deenni ground up nundi build cheddaam.

**Valet Parking Analogy**
Oka pedda parking lot ni imagine cheyandi. Hashing lekundaa, mee car find cheyadaniki row by row walk cheyaali. Hashing tho, meeru keys isthaaru (input). Valet meeku ticket number isthadu (hash). Mee car aa spot lo untundi. Tirigi theesukovalante, directly aa spot ki velthaaru. Searching ledu.

**Hash Table (Parking Lot)**
Hash table ante parking lot. Idi oka array. Manam daanni order lo 0, 1, 2, 3 fill cheyyamu. Hash basis ga fill chesthaamu. So meeku index 2 lo oka car, index 5 lo inkoka car undochu. Hash function prathi key ki ye spot vasthundo decide chesthundi.

**Key → Hash → Index**
Meeku oka key untundi (e.g. "Apple" ani word leda 105 ani number). Hash function daanni oka index ga convert chesthundi (e.g. 5). Value ni aa index lo store chesthaamu. Tarvata, same key use chesi, same index techukoni, directly akkadiki velthaamu. Anduke search average lo O(1) avutundi.`,
        revisionHook: "Hashing = key → hash function → index. Hash table = array ekkada index basis ga store chesthaamo. Keys evenly spread ayinappudu fast find mariyu insert.",
        belAngle: {
            questionStyle: "Hashing deeniki use avutundi, mariyu fast lookups ela vasthaayi?",
            answer: "Hashing fast storage mariyu search kosam use avutundi. Key ni table lo index ga convert chesthundi. Prathi item scan chese badulu directly aa index ki velthaamu, so average time O(1).",
            confusion: "Hashing ni sorting tho confuse cheyakandi. Hashing data ni order lo pettudu. Key tho quickly find chese way maatrame isthundi. Sorted data kaavaalante BST use cheyandi."
        }
    },
    '802': {
        title: 'Hash Function mariyu Collisions',
        definition: "Hash function ante key ni index ga convert chese formula. Collision ante rendu different keys ki same index vachinappudu. Table finite ga unte collisions avoid cheyalemu, so handle chese way kaavaali (chaining leda probing).",
        why: "Oka manchi hash function keys ni evenly spread chesthundi, so fast lookups vasthaayi. Eppudu same index return chesthe, anninni oka place lo pile ayyi hashing speed lose avutundi. Collisions normal — clear strategy kaavaali handle cheyadaniki.",
        story: `**Hash function**
Hash function key theesukoni index return chesthundi. Simple example modulo: Spot = Key % TotalSpots. Key 105 unte 10 spots unte, 105 % 10 = 5. Key spot 5 ki velthundi.

**Goal: keys ni evenly spread cheyyadam**
Keys different slots ki vellali ani kaavali. Hash function eppudu 0 return chesthe, prathi key slot 0 ki vasthundi. Appudu oka long list avutundi, search slow avutundi (O(n)). Manchi hash function keys ni spread chesthundi, so average ga prathi slot lo konni items maatrame untaayi.

**Collisions**
Konikasari rendu keys ki same index vasthundi. Example: 105 mariyu 25: 105 % 10 = 5, 25 % 10 = 5. Rendu spot 5 ni kaavaali. Ade collision. Table limited size unnappudu collisions avoid cheyalemu. So oka rule kaavaali: same slot lo ekkuva items pettandi (chaining) leda inkoka empty slot find cheyandi (probing).`,
        revisionHook: "Hash function = key ni index ga convert chesthundi. Collision = rendu keys same index. Goal = keys ni evenly spread cheyyadam.",
        belAngle: {
            questionStyle: "Hash function pani enti, mariyu collision eppudu vasthundi?",
            answer: "Hash function key ni table lo index ga map chesthundi. Rendu different keys ki same index vachinappudu collision vasthundi.",
            confusion: "Collisions negative ani anukokandi — avi unavoidable. Key enti ante vaatini handle chese strategy undi (chaining leda probing)."
        }
    },
    '803': {
        title: 'Collisions Handle Cheyadam',
        definition: "Collisions handle cheyadaniki rendu main ways: Chaining (prathi slot lo oka list pettadam, so ekkuva items oka place lo undochu) mariyu Linear Probing (slot full ayithe, next slot try cheyyadam, tarvata aa next, empty slot dorike varaku). Linear probing lo clustering problem raavochu (varusaga filled slots).",
        why: "Collisions vasthaayi. Chaining simple mariyu prathi slot lo list short ga unte baaga work avutundi. Linear probing anninni array lo ne untaayi kani varusaga chaalaa slots full ayithe, empty slot find cheyyadam ekkuva time teesukuntundi (clustering).",
        story: `**Chaining (prathi slot lo list)**
Spot 5 full ayithe, first item ni move cheyyamu. New item ni spot 5 lo oka list ki add chesthaamu. So oka slot lo chaalaa items undochu (room lo bunk beds laaga). Aa index lo linked list use chesthaamu. Search: index ki velli, tarvata list lo walk cheyandi.

**Linear Probing (next door try cheyyadam)**
Spot 5 full ayithe, spot 6 try chesthaamu. Adi kuda full ayithe, 7, tarvata 8, ilaa empty slot dorike varaku. Problem clustering: varusaga chaalaa slots full ayinappudu, empty slot find cheyadaniki chaalaa slots walk cheyaali. So table full ayinappudu performance worse avutundi.`,
        revisionHook: "Chaining = prathi slot lo linked list. Linear Probing = next empty slot try cheyyadam. Probing lo clustering risk.",
        belAngle: {
            questionStyle: "Chaining mariyu Linear Probing madhya difference enti?",
            answer: "Chaining lo prathi index ki linked list untundi — same index ki hash ayyina items aa list lo add avuthayi. Linear Probing lo next empty slot find chesi akkada store chesthaamu.",
            confusion: "Chaining extra memory use chesthundi (linked list pointers). Linear Probing same array lo ne store chesthundi kani clustering ki lead avvochu — rendu approaches ki trade-offs untaayi."
        }
    },
    '804': {
        title: 'Load Factor mariyu Rehashing',
        definition: "Load factor ante table entha full undo cheppedi: (elements count) / (table size). Approximately 0.7 kindha maintain cheyandi. Ekkuva ayithe, bigger table chesi anninni rehash cheyandi, so lookups fast ga untaayi.",
        why: "Table chaalaa full ayinappudu, collisions perigipothaayi mariyu probing leda long chains search ni slow chesthayi. Load factor high ayinappudu resize mariyu rehash cheste average performance baaga untundi.",
        story: `**Load factor ante enti?**
Load factor = table lo unna elements / table size. 10 slots unna table lo 7 items unte, load factor = 0.7.

**Enduku important?**
Table almost full ayithe (e.g. load factor 0.9), empty slot find cheyyadam (probing kosam) leda long chain walk cheyyadam ekkuva time teesukuntundi. So load factor ni approximately 0.7 kindha maintain chesthaamu.

**High ayinappudu emi cheyaali?**
Bigger table build cheyandi. Tarvata prathi key ni theesukoni, new size tho hash function malli run chesi, prathi item ni new slot lo pettandi. Ade rehashing. Tarvata table less crowded avutundi mariyu lookups malli fast avuthayi.`,
        revisionHook: "Load factor = Elements / Table size. 0.7 kindha maintain cheyandi. High ayithe → bigger table + rehash.",
        belAngle: {
            questionStyle: "Load factor enti mariyu enduku monitor cheyaali?",
            answer: "Load factor table entha full undo measure chesthundi (elements/size). High load factor ekkuva collisions mariyu slower lookups ki lead avutundi. 0.7 threshold daatinappudu bigger table ki rehash cheyaali.",
            confusion: "Load factor 1.0 ayithene problem start avutundi ani anukokandi. 0.7 daatuthe mee operations already slow avvadam start avuthayi — early ga rehash cheyyadam better."
        }
    },
    '805': {
        title: 'Complexity (Time mariyu Space)',
        definition: "Average ga, hash table lo search mariyu insert O(1). Worst case lo (e.g. chaalaa keys oka slot lo leda oka long chain lo), avi O(n) avvochu. Space O(n): collisions low ga unchukovadam kosam items count kanna bigger table use chesthaamu.",
        why: "Kontha extra space (empty slots) ki speed kosam trade chesthaamu. Hash keys ni bagaa spread chesi load factor low ga unte, average lo O(1) vasthundi. Anninni oka place lo pile ayithe, O(n) hit avvochu.",
        story: `**Time: average vs worst**
Average case: hash keys ni spread chesthundi, so oka slot ki velthaamu (maybe short list leda konni steps). So search mariyu insert average lo O(1).

Worst case: chaalaa keys same slot ki velthayi ante, oka long list leda chaalaa steps untaayi. Anninni check cheyaalsiraavochu. So worst case O(n).

**Space**
n items kosam O(n) space kaavaali. Collisions reduce cheyadaniki n kanna bigger table use chesthaamu (extra empty slots). So speed kosam space trade chesthaamu.`,
        revisionHook: "Hash table: Average O(1), Worst O(n). Space O(n). Good hash + low load factor = fast.",
        belAngle: {
            questionStyle: "Hash table lo average time complexity entha, mariyu worst case eppudu vasthundi?",
            answer: "Average time O(1) — hash keys ni evenly spread chesinappudu. Worst case O(n) — chaalaa keys same slot ki hash ayinappudu (long chain leda chaalaa probing steps).",
            confusion: "Hash table eppudu O(1) avutundi ani assume cheyakandi. Worst case O(n) avvochu — kani good hash function mariyu low load factor tho idi rare."
        }
    },
    '806': {
        title: 'Hashing vs Other Structures',
        definition: "Hash table fastest average search isthundi (O(1)), array (search kosam O(n)) leda BST (O(log n)) tho compare chesthe. Main downside enti ante hashing data ni sorted order lo pettudu. Order kaavaalante BST use cheyandi.",
        why: "Key tho fast find mariyu insert maatrame kaavaalante, order pattinchukokunda, hashing great choice. Range queries leda sorted order kaavaalante, tree use cheyandi.",
        story: `**Comparison: Hash Table vs Array vs BST**

- **Array:** Search O(n) (one by one check cheyaali). Insert (end lo) O(1). Access by index O(1). Data order lo untundi kani search slow.
- **BST (Binary Search Tree):** Search O(log n). Insert O(log n). Data sorted order lo untundi. Range queries cheyochu.
- **Hash Table:** Search O(1) average. Insert O(1) average. Fastest search. Kani data sorted order lo undadu.

**Eppudu edi use cheyaali?**
- Fast lookups maatrame kaavaalante → Hash Table
- Sorted data leda range queries kaavaalante → BST
- Index tho direct access kaavaalante → Array`,
        revisionHook: "Hash Table = fastest average search O(1). Kani sorted order undadu. Order kaavaalante BST use cheyandi.",
        belAngle: {
            questionStyle: "Hash table ki BST kanna ye advantage undi?",
            answer: "Hash table average search O(1) isthundi, BST O(log n) isthundi. So pure lookup speed kosam hash table faster.",
            confusion: "Hash table annitikanna best ani anukokandi. Sorted data kaavaalante leda range queries cheyaalante BST better — hashing order maintain cheyyadu."
        }
    },
    '807': {
        title: 'Applications, Pitfalls, mariyu Cheat Sheet',
        definition: "Hashing fast lookup kosam use avutundi: passwords (hash store chesthaamu, plain text kaadu), compilers (variable names), caches, mariyu dictionaries. Order assume cheyakandi; sorted data kaavaalante BST use cheyandi. Summary: Average O(1), Worst O(n), collisions ki chaining leda probing, load factor 0.7 kindha.",
        story: `**Applications**
- **Passwords:** Sites mee password hash store chesthayi, password itself kaadu. List stolen ayina, mee password tirigi theeyaleru.
- **Compilers:** Compiler "x" laanti variable name choosinappudu, fast ga find cheyaali. Hash table (symbol table) use chesthaaru.
- **Caching:** Cache recent results ni key tho store chesthundi. Hash table O(1) lookup isthundi, so cached data fast ga dorikindi.

**Pitfall**
Hashing data ni sorted order lo pettudu. Items order lo list cheyaali leda range queries cheyaali ante, hash table kaadu BST use cheyandi.

**Cheat sheet**
- Fast search mariyu insert: Average O(1).
- Worst case: O(n) chaalaa keys collide ayinappudu.
- Collisions handle cheyadam: chaining (slot ki list) leda linear probing (next empty slot).
- Load factor approximately 0.7 kindha maintain cheyandi; high ayithe rehash cheyandi.
- Use cheyyandi: maps, sets, caches — order avasaram lenappudu.`,
        revisionHook: "Hashing: Passwords, compilers, caching lo use avutundi. Average O(1). Sorted data kaavaalante BST use cheyandi.",
        belAngle: {
            questionStyle: "Hashing real world lo ekkada use avutundi?",
            answer: "Password storage (hash store chesthaamu, plain text kaadu), compiler symbol tables (variable names fast lookup), mariyu caching (recent results fast retrieval) lo use avutundi.",
            confusion: "Hashing annitikee work avutundi ani anukokandi. Idi order maintain cheyyadu — sorted data leda range queries kaavaalante BST better."
        }
    }
};
