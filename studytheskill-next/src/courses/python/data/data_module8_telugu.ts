export const module8Telugu: Record<string, any> = {
    'py-m8-l1': {
        explanation:
            'Function ante oka reusable block of code, adi exactly oka specific task chestundi. Functions tho mee program ni chinna chinna modular pieces ga break cheyochu, so code repeat avvadu mariyu chadavadam easy avtundi. def keyword tho define chesi, parentheses () tho call chestaru.',
        keyPoints: [
            'Functions ni `def` keyword tho define chestaru.',
            'Function lopala code parentheses () tho call cheste thappa run avvadu.',
            'Functions code ni vaati own local scope lo isolate chestaayi, so mee program lo accidental side-effects raavu.'
        ]
    },
    'py-m8-l2': {
        explanation:
            'Parameters ante function definition lopala unna placeholder variables — avi data kosam wait chestaayi. Arguments ante function call chesappudu meeru pass chese actual values. Different arguments pass cheste same function different results istundi.',
        keyPoints: [
            'Parameters ante function definition lo parentheses lopala unna variables.',
            'Arguments ante function call chesappudu actual data provide chese values.',
            'Different arguments pass cheste same function different results produce chestundi.'
        ]
    },
    'py-m8-l3': {
        explanation:
            '`return` keyword function execution result ni back caller ki send cheyadaaniki use chestaru. Idi function execution ni immediately stop chestundi kuda. return tarvata unna code run avvadu. Meeru explicitly return use cheyakapothe, Python automatically `None` return chestundi.',
        keyPoints: [
            '`return` data ni local function scope nundi back global script ki pass chestundi.',
            '`return` statement execute ayinappudu function running immediately stop avtundi. Same block lo return tarvata unna code execute avvadu.',
            'Meeru explicitly `return` use cheyakapothe, Python functions `None` return chestaayi.'
        ]
    },
    'py-m8-l4': {
        explanation:
            'Python functions lo arguments pass cheyadam lo chala flexibility undi. Parameters ki default values define cheyochu, mariyu keyword arguments tho parameter names based ga data out of order pass cheyochu. Default values ante oka safety fallback — argument ivvakapothe default value use avtundi.',
        keyPoints: [
            'Default arguments parameter list lo `=` assignment tho define chestaru.',
            'Aa parameter ki argument ivvakapothe default value execute avtundi.',
            'Keyword arguments tho parameter name explicitly cheppi (`name="value"`) data pass cheyochu, position matter avvadu.'
        ]
    },
    'py-m8-l5': {
        explanation:
            'Function lopala create chesina variables aa function yokka local scope ki belong avtaayi — avi aa function lopala matrame use cheyochu. Function bayata create chesina variables global scope ki belong avtaayi — avi ekkada ayina use cheyochu. Idi "One-Way Glass" rule — function lopala code bayata global variables chudagaladu, kaani global script function lopala chudaledu.',
        keyPoints: [
            'Global Scope: Function bayata define chesina variables global — ekkada nundi ayina access cheyochu.',
            'Local Scope: Function lopala define chesina variables local — function end ayinappudu destroy avtaayi.',
            '"One-Way Glass" Rule: Function lopala code global variables chadavagaladu, kaani global script local function scope lopala chudaledu.'
        ]
    },
    'py-m8-l6': {
        explanation:
            'Konni saarlu function ki exact ga enni arguments vastayo teliyadu. Python `*args` mariyu `**kwargs` tho arbitrary number of arguments handle cheyyanistundi. `*args` extra positional arguments anni oka tuple lo pack chestundi, `**kwargs` extra keyword arguments anni oka dictionary lo pack chestundi.',
        keyPoints: [
            '`*args` extra positional arguments ni oka tuple lo collect chestundi. (`*` important, `args` ane peru convention matrame).',
            '`**kwargs` extra keyword arguments ni oka dictionary lo collect chestundi. (`**` important, `kwargs` ane peru convention matrame).',
            'Rendu kalisi use chesappudu order strictly ila undali: standard arguments, tarvata `*args`, tarvata `**kwargs`.'
        ]
    }
};
