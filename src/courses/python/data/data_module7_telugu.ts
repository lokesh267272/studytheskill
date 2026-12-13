export const module7Telugu: Record<string, any> = {
    'py-m7-l1': {
        explanation:
            'Python lo list ante ordered, mutable collection of items, adi multiple data types contain cheyochu. List lo elements 0 nundi index avtaayi, so meeru data sequences ni efficiently access, modify, mariyu manage cheyochu.',
        keyPoints: [
            'Lists square brackets [] vadtundi create cheyadaaniki.',
            'List items ordered ga mariyu changeable ga (mutable) untaayi.',
            'Lists lo different data types items undochu (example: integers, strings, floats).'
        ]
    },
    'py-m7-l1b': {
        explanation:
            'Python lo Lists ki chala built-in methods untaayi, avi original list ni in-place modify cheyanistaayi. `append()`, `insert()`, `pop()`, mariyu `remove()` laanti methods original list ni directly alter chestaayi, new list create cheyakunda.',
        keyPoints: [
            '.append(value): List end lo oka single element add chestundi.',
            '.insert(index, value): Specified position lo element insert chesi, migithaa elements ni right ki shift chestundi.',
            '.pop([index]): Specified index lo element remove chesi return chestundi. Index ivvakapothe, last item remove chesi return chestundi.',
            '.remove(value): List lo search chesi specified value yokka first occurrence ni remove chestundi.'
        ]
    },
    'py-m7-l2': {
        explanation:
            'Python lo tuple ante list laanti ordered collection of items, kani idi immutable. Ante okasari tuple create chesaka, daani elements change cheyalemu, add cheyalemu, leda remove cheyalemu. Tuples generally lists kante fast ga untaayi mariyu accidental modification nundi data ni protect chestaayi.',
        keyPoints: [
            'Tuples parentheses () vadtundi create cheyadaaniki.',
            'Tuple items ordered ga mariyu unchangeable ga (immutable) untaayi.',
            'Tuples lo different data types items undochu.'
        ]
    },
    'py-m7-l2b': {
        explanation:
            'Tuples Python lo immutable (ante creation tarvata change cheyalemu) kabatti, lists lo unna extensive modification methods like `append()`, `remove()`, leda `insert()` tuples lo undavu. Python tuples ki rendu built-in methods matrame istundi, strictly searching kosam: `count()` mariyu `index()`.',
        keyPoints: [
            '.count(value): Tuple lo search chesi specified value enni saarlu kanipistundo return chestundi.',
            '.index(value): Specified value yokka first occurrence ni kanukoni daani index position return chestundi.',
            'Object modify chese methods (like .append) vadite tuple meeda AttributeError vastundi.'
        ]
    },
    'py-m7-l3': {
        explanation:
            'Python lo set ante unordered collection of unique elements. Sets automatically duplicate values remove chestaayi mariyu element position leda insertion order record cheyavu. Index vadtundi set lo items access cheyalemu.',
        keyPoints: [
            'Values unte {1, 2} vaadandi. Khaali set kosam set() vaadandi. {} oka khaali dictionary. Print chesina order maaravachu.',
            'Sets automatically duplicates remove chestaayi.',
            'Set lo elements unordered, ante index numbers (like my_set[0]) vadtundi access cheyalemu.'
        ]
    },
    'py-m7-l3b': {
        explanation:
            'Sets unordered data pools kabatti, vaatini modify chese methods indices meeda depend avvavu. Elements add leda remove cheyochu, kani sets strictly uniqueness enforce chestaayi, so duplicate value intentionally add chesthe emi effect undadu. Common set methods lo `add()`, `remove()`, mariyu `clear()` untaayi.',
        keyPoints: [
            '.add(value): Pool lo ekkadaina new element add chestundi. Value already unte, emi change avvadu.',
            '.remove(value): Pool lo search chesi exact value delete chestundi. Item lekapothe KeyError raise avtundi.',
            '.clear(): Entire set ni instantly empty chesi, anni elements remove chestundi.'
        ]
    },
    'py-m7-l4': {
        explanation:
            'Python lo dictionary ante mutable, ordered (Python 3.7 nundi) collection of key-value pairs. Lists laaga numerical indices (0, 1, 2) vadakunda, dictionaries unique "keys" vadtundi specific "values" ki map chestaayi. Idi data retrieve, add, mariyu modify cheyadam incredibly fast ga chestundi.',
        keyPoints: [
            'Dictionaries curly braces {} lo key: value pairs tho create chestaru.',
            'Elements ni vaati unique key vadtundi square brackets lo access chestaru (example: my_dict["name"]).',
            'Dictionaries mutable; existing key ki re-assign chesi values update cheyochu (example: my_dict["age"] = 26).'
        ]
    },
    'py-m7-l4b': {
        explanation:
            'Dictionaries ki robust methods untaayi key-value pairs ni safely modify mariyu access cheyadaaniki, bracket notation `[]` directly depend avvakunda — adi key missing ayite program crash avvochu. Key methods lo `.update()`, `.get()`, `.pop()`, mariyu `.clear()` untaayi.',
        keyPoints: [
            '.update({key: value}): New key-value pairs merge chestundi. New data add cheyadaaniki leda existing values override cheyadaaniki useful.',
            '.get(key, [default]): Key ki value safely retrieve chestundi. Key missing ayite, crash avvakunda `None` (leda specified default) return chestundi.',
            '.pop(key): Specific key yokka value extract chesi return chestundi, aa key-value pair ni dictionary nundi delete chestundi.',
            '.clear(): Anni key-value mappings instantly remove chesi, empty dictionary `{}` result chestundi.'
        ]
    }
};
