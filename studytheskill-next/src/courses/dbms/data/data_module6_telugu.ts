
export const module6Telugu: Record<string, any> = {
    't6-1': {
        title: 'Select, Where, Order By',
        definition: 'Ivi SQL lo basic tools. SELECT columns ni tistundi, WHERE rows ni filter chestundi, ORDER BY datani sort chestundi.',
        why: 'Data ni vetakadaniki ivi avasaram. "Naaku 90 marks kante ekkuva vachina students kaval, adi kuda rank wise ga" ani adagadaniki ivi vadataru.',
        example: 'SELECT Name FROM Students WHERE Age > 18 ORDER BY Grade;',
        story: `Meeru Pizza order chestunnaru anukondi.
        
        **SELECT (Columns):** Meeku motham box, bill, cover vadd. Meeku kevalam "Pizza mukka (Slice)" mariyu "Toppings" kavali.
        
        **FROM (Table):** Meeru Waiter ki cheppali 'eh kitchen' nundi tevalo (Italian Kitchen nundi, Sushi Bar nundi kaadu).
        
        **WHERE (Rows):** Meeku *anni* pizzas vaddu. Kevalam "Topping = Pepperoni" unna pizzas matrame kavali.
        
        **ORDER BY (Sort):** Waiter pizzas testunnaru. Meeku peddavi mundu kaval? Leda vedi vi munda? Leda cheap vi munda?`,
        revisionHook: 'SELECT cols FROM table WHERE criteria'
    },
    't6-2': {
        title: 'Group By vs Having',
        definition: 'GROUP BY anedi rows ni buckets (Groups) laaga chestundi. HAVING anedi aa buckets ni filter chestundi.',
        why: 'Meeru Average calculate cheyakamunde daanini check cheyaleru. Anduke HAVING avasaram—idi results (summary) meeda pani chestundi, WHERE emo raw data meeda pani chestundi.',
        example: '`GROUP BY Department` chesi average salary kanukkondi. Tarvata `HAVING AVG > 5000` petti rich departments ni select cheyandi.',
        story: `Battalu utiki, arabettaka madata pedtunnaru anukondi.
        
        **WHERE (Filter):** Mundu, chala maisina socks ni padeseyandi. Asalu vatini group kuda cheyoddu. Ikkade filter chesesyandi.
        
        **GROUP BY (Buckets):** Ippudu manchi battalanu kuppalu (piles) ga cheyandi: "Shirts", "Pants", "Socks".
        
        **HAVING (Filter Groups):** Ippudu kuppalanu chudandi. "Naaku 5 items kante takkuva unna kuppalu vaddu" ani meeru anachu. Ikkada meeru okko shirt ni chudatledu, motham kuppani (group) chustunnaru.
        
        Summary: WHERE items ni filter chestundi. HAVING groups ni filter chestundi.`,
        revisionHook: 'WHERE = Items | HAVING = Groups'
    }
};
