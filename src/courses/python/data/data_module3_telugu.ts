export const module3Telugu: Record<string, any> = {
    'py-m3-l1': {
        explanation:
            'Python lo, integer (`int`) ante decimal part leni whole number. Integers positive, negative, leda zero avvochu. Ivi counting, indexing, mariyu discrete math operations ki vadataru. Python chala pedda integers ni handle cheyagaladu, vaati size mee computer memory dwara matrame limit avtundi.',
        keyPoints: [
            'Integers ante whole numbers: 42, -10, 0.',
            'Vaatilo decimal point undadu (floats laaga kaadu).',
            'Positive, negative, leda zero avvochu.',
            'Python integers indefinitely pedda ga grow avvochu.',
            'type(value) vadite value type check cheyochu, adi <class \'int\'> return chestundi.'
        ]
    },
    'py-m3-l2': {
        explanation:
            'Python lo, float (floating-point number) ante decimal point leda scientific notation unna number. Idi real numbers ni represent chestundi, whole number kante ekkuva precision kavalasinappudu vadataru. Python lo floats usually double precision lo implement avtaayi, daadaapu 15 significant digits accuracy istaayi.',
        keyPoints: [
            'Floats real numbers ni represent chestaayi: 3.14, -1.0, 0.0.',
            'Vaatilo decimal point leda scientific "e" notation untundi.',
            'Floats ki limited precision untundi (~15 significant digits accuracy).',
            'type(value) vadite value type check cheyochu, adi <class \'float\'> return chestundi.'
        ]
    },
    'py-m3-l3': {
        explanation:
            'Python lo, string (`str`) ante text ni represent chese characters sequence. Strings ni single quotes (`\'...\'`), double quotes (`"..."`), leda triple quotes (`"""..."""` leda `\'\'\'...\'\'\'`) lo create cheyochu, multiline strings kosam. Strings immutable, ante okasari create chesaka vaati contents change cheyalemu. Concatenation, repetition, indexing, mariyu slicing laanti operations cheyochu.',
        keyPoints: [
            'Strings text ni represent chestaayi: "hello", \'Python\'.',
            'Single, double, leda triple quotes lo enclose chestaru.',
            'Strings immutable (create chesaka change cheyalemu).',
            'Individual characters ni indexing tho access cheyochu (example: `text[0]`).',
            'type(value) vadite value type check cheyochu, adi <class \'str\'> return chestundi.'
        ]
    },
    'py-m3-l4': {
        explanation:
            'Python lo, boolean (`bool`) ante rendu possible states lo okati: `True` leda `False`. Booleans program flow control cheyadaniki essential, like oka code piece run avvalaa vadda ani decide cheyadam (`if` statements vadtaru). Ivi values compare chesettappudu leda conditions evaluate chesettappudu result ga vastaayi. Internally, Python `True` ni `1` ga mariyu `False` ni `0` ga treat chestundi.',
        keyPoints: [
            'Booleans ki rendu values matrame: `True` leda `False`.',
            'Code lo logic mariyu decision making ki vadataru.',
            'Comparisons (like `10 > 5`) boolean return chestaayi.',
            'Internally, `True` ante `1` mariyu `False` ante `0` laaga pani chestundi.',
            'type(value) vadite value type check cheyochu, adi <class \'bool\'> return chestundi.'
        ]
    },
    'py-m3-l5': {
        explanation:
            'Type conversion leda "casting" ante value ni oka data type nundi inkoka data type ki change cheyadam. Python lo, idi interpreter dwara implicitly (like `int` mariyu `float` add chesettappudu) leda programmer dwara explicitly `int()`, `float()`, `str()`, mariyu `bool()` laanti built-in functions vadtaru. Oka operation ki specific data type kavalasinappudu idi essential, like text tho number concatenate chesettappudu.',
        keyPoints: [
            'Conversion oka value istundi. Tarvata vadalante result ni save cheyandi.',
            'Explicit casting functions vadataru: `int()`, `float()`, `str()`, `bool()`.',
            '`int(3.9)` decimal ni truncate chesi `3` istundi.',
            '`float(5)` decimal add chesi `5.0` chestundi.',
            '`str(25)` number ni text `"25"` ga maarchutundi.'
        ]
    },
    'py-m3-l6': {
        explanation:
            'Built-in input() function mee program ni pause chesi, terminal lo prompt chupistundi, mariyu user type chesevaraku wait chestundi. User Enter press chesthe, input() vallu type chesina danni string ga return chestundi, meeru daanni variable lo store chesi tarvata use cheyochu.',
        keyPoints: [
            'input() eppudu string (text) return chestundi, number kaadu.',
            'input() ki pass chesina prompt terminal lo cursor mundhu display avtundi.',
            'Mee program input() daggara aagipoyyi user Enter press chesevaraku wait chestundi.',
            'Result ni normally variable lo store chestaru, like name = input("Enter your name: ").'
        ]
    }
};
