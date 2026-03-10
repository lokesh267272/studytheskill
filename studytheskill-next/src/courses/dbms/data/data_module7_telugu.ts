import { Topic } from '../../../types';

export const module7Telugu: Record<string, Topic> = {
    't7-1': {
        id: 't7-1',
        title: 'Inner, Left, Right, Full Joins (Tables Kalapadam)',
        slug: 'inner-left-right-full-joins-telugu',
        definition: 'Tables ni kalapadame Joins. Inner Join match ayinavi istundi. Left Join left lo unnanni istundi. Full Join annee istundi.',
        why: 'Data split ayyi untundi kabatti, manam kavalsinappudu kalipi chudali.',
        example: 'Inner: Library card unna students matrame. Left: Andaru students, card unna lekapoyina.',
        story: `Joins anevi **Puzzle Pieces** laantivi.
        
        Rendu tables unte (Students, Library Cards):
        
        1. **Inner Join (The Perfect Match):** Puzzle pieces correct ga set ayithe ne teeesukuntam. (Only Students WITH Cards).
        
        2. **Left Join (The "My Side" Bias):** Naa daggara unna pieces (Left Table) annee table meeda pedatha. Pakkana (Right Table) match ayithe ok, lekapothe kali (NULL) ga vadilestam. (All Students, even if they have NO card).
        
        3. **Right Join (The "Other Side" Bias):** Opposite to Left. Right side pieces annee pedatha.
        
        4. **Full Outer Join (The Hoarder):** Naa pieces, nee pieces, annee table meeda padesi kalipeddam. Match ayinavi kalustayi, lenivi vidiga untayi.`,
        revisionHook: 'Inner=Sets lo Common Area',
    }
};
