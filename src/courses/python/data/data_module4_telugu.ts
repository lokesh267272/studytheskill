export const module4Telugu: Record<string, any> = {
    'py-m4-l1': {
        explanation:
            'Arithmetic operators Python lo mathematical calculations cheyyadaaniki vadataru, calculator laaga. Python lo seven arithmetic operators untaayi: addition (+), subtraction (−), multiplication (*), division (/), floor division (//), modulus (%), mariyu exponentiation (**). Integers tho / float istundi. // quotient ni kinda unna integer vaipu round chestundi. Float operand unte result kuda float. Modulus operator division tarvata remainder istundi, exponentiation number ni power ki raise chestundi.',
        keyPoints: [
            '+ rendu numbers add chestundi: 5 + 3 → 8.',
            '- subtract chestundi: 10 - 4 → 6.',
            '* multiply chestundi: 3 * 7 → 21.',
            '/ divide chesi eppudu float return chestundi: 10 / 3 → 3.333…',
            '// kinda vaipu round chestundi. 10 // 3 = 3, -10 // 3 = -4.',
            '% remainder istundi (modulus): 10 % 3 → 1.',
            '** power ki raise chestundi (exponentiation): 2 ** 4 → 16.'
        ]
    },
    'py-m4-l2': {
        explanation:
            'Assignment operators variables lo values store leda update chestaayi. Basic assignment operator (=) oka value ni name ki bind chestundi, compound assignment operators like +=, -=, *=, /=, //=, %=, mariyu **= oka arithmetic operation chesi result ni oka step lo reassign chestaayi. Example ki, x += 5 ante x = x + 5 ki shorthand. Ee operators mee code ni short ga mariyu readable ga chestaayi.',
        keyPoints: [
            '= variable ki value assign chestundi: x = 10.',
            '+= add chesi reassign chestundi: x += 3 ante x = x + 3.',
            '-= subtract chesi reassign chestundi: x -= 2 ante x = x - 2.',
            '*= multiply chesi reassign chestundi: x *= 4 ante x = x * 4.',
            '/= divide chesi reassign chestundi (result float): x /= 2 ante x = x / 2.',
            '//= floor-divide chesi reassign: x //= 3 ante x = x // 3.',
            '%= remainder ichchi reassign: x %= 3 ante x = x % 3.',
            '**= power ki raise chesi reassign: x **= 2 ante x = x ** 2.'
        ]
    },
    'py-m4-l3': {
        explanation:
            'Comparison operators rendu values ni compare chesi boolean result — True leda False — return chestaayi. Python lo six comparison operators untaayi: equal to (==), not equal to (!=), greater than (>), less than (<), greater than or equal to (>=), mariyu less than or equal to (<=). If statements mariyu loops lo decisions teesukodaaniki ivi essential.',
        keyPoints: [
            '== rendu values equal ayite check chestundi: 5 == 5 → True.',
            '!= rendu values equal kaaka pothe check chestundi: 5 != 3 → True.',
            '> left ekkuva ayite check chestundi: 10 > 3 → True.',
            '< left thakkuva ayite check chestundi: 3 < 10 → True.',
            '>= greater than or equal check chestundi: 5 >= 5 → True.',
            '<= less than or equal check chestundi: 3 <= 10 → True.',
            'Anni comparison operators bool (True or False) return chestaayi.'
        ]
    },
    'py-m4-l4': {
        explanation:
            'Logical operators multiple boolean expressions ni okati ga combine chestaayi. Python lo moodu logical operators untaayi: and, or, mariyu not. "and" operator rendu conditions True ayite matrame True return chestundi. "or" operator oka condition ayina True ayite True return chestundi. "not" operator boolean value ni reverse chestundi — True ni False ga, False ni True ga maarchutundi. Ivi mee code lo complex decision-making ki building blocks.',
        keyPoints: [
            'and rendu sides True ayite matrame True return chestundi.',
            'or oka side ayina True ayite True return chestundi.',
            'not boolean ni flip chestundi: not True → False.',
            'Logical operators booleans produce chese expressions tho work chestaayi.',
            'If statements lo multiple conditions check cheyadaaniki commonly vadataru.',
            'Python left to right evaluate chesi short-circuit evaluation vadatundi.'
        ]
    },
    'py-m4-l5': {
        explanation:
            'Bitwise operators integers yokka binary (bit-level) representation meeda directly work chestaayi. Python lo six bitwise operators untaayi: AND (&), OR (|), XOR (^), NOT (~), left shift (<<), mariyu right shift (>>). Ee operators individual bits ni manipulate chestaayi, low-level programming, flags, permissions, mariyu performance-critical code ki useful.',
        keyPoints: [
            '& (AND) rendu bits 1 ayite matrame bit ni 1 ga set chestundi: 5 & 3 → 1.',
            '| (OR) oka bit ayina 1 ayite bit ni 1 ga set chestundi: 5 | 3 → 7.',
            '^ (XOR) bits different ayite bit ni 1 ga set chestundi: 5 ^ 3 → 6.',
            '~ (NOT) anni bits flip chestundi (bitwise complement): ~5 → -6.',
            '<< (Left Shift) bits ni left ki shift chesi 2 tho multiply: 5 << 1 → 10.',
            '>> (Right Shift) bits ni right ki shift chesi 2 tho divide: 5 >> 1 → 2.',
            'Bitwise operators integers meeda matrame work chestaayi, floats meeda kaadu.'
        ]
    },
    'py-m4-l6': {
        explanation:
            'Ee interactive lab lo mee bitwise knowledge ni practice cheyandi. Individual bits toggle chesi, operator choose chesi, CPU prathi bit position ni step by step process chesedhi chudandi. Visualizer Input A mariyu Input B ni binary lo chupistundi, current processing bit ni highlight chesi, result ni live Python code mariyu truth table tho paatu display chestundi. AND, OR, XOR, NOT, left shift, mariyu right shift tho experiment chesi bitwise operations hardware level lo ela work chestayo deep intuition build cheyandi.',
        keyPoints: [
            'Individual bits click chesi Input A mariyu Input B values set cheyandi.',
            '6 bitwise operators lo eedi ayina select chesi results real time lo chudandi.',
            'Play/pause mariyu skip controls tho bit-by-bit processing step through cheyandi.',
            'Bits manipulate chesettappudu equivalent Python code mariyu output chudandi.',
            'Truth table current bit combination process avtunna danni highlight chestundi.',
            'Shift operators ki shift amount (1–7) control chese slider untundi.'
        ]
    },
    'py-m4-l7': {
        explanation:
            'Ee interactive lab lo Python logical operators tho experiment cheyandi. Input A mariyu Input B ni True leda False ga set chesi, and, or, leda not choose chesi, result instantly update avvadam chudandi. Live Python code mariyu truth table prathi operator ela behave avtundo exact ga chupistaayi, conditionals mariyu boolean logic ki intuition build cheyadaaniki help chestaayi.',
        keyPoints: [
            'Input A mariyu Input B ni True mariyu False madyha toggle cheyandi.',
            'and, or, leda not select chesi result real time lo chudandi.',
            'Truth table current row highlight chesi anni combinations chupistundi.',
            'Python code preview current expression mariyu result reflect chestundi.',
            'not ki, Input A matrame vadataru; Input B disable avtundi.'
        ]
    }
};
