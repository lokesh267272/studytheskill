import { Topic } from '../../../types';

export const module8Telugu: Record<string, Topic> = {
    't8-1': {
        id: 't8-1',
        title: 'Clustered vs Non-Clustered (Indexing)',
        slug: 'clustered-non-clustered-indexing',
        definition: 'Index anedi shortcut lantidi. Clustered Index ante pustakam lo page numbers order lo undadam. Non-Clustered ante venaka unna index page lantidi.',
        why: 'Prathi sari mottam vetikithe time waste. Index unte direct ga kavalsina chotiki vellochu.',
        example: 'Clustered = Dictionary (Words A-Z untayi). Non-Clustered = Text book index (Topic -> Page No).',
        story: `Indexing anedi **Textbook** laantidi.
        
        **Clustered Index:** Idi Book yokka *Physical Order*. Page 1 tarwatha Page 2 vastundi. 
        Oka book ni okela arrange cheyagalam (Page numberwise). Anduke table ki **Only One** Clustered Index untundi.
        
        **Non-Clustered Index:** Idi book venaka unna **Index Page**.
        "Database" ane word ekkada undi? Page 10, 45, 90 lo undi.
        Ikkada data (words) A-Z order lo untayi, kani actual book lo topics verela untayi.
        Indulo manam "Topic chusi -> Page Number telusukuni -> Actual Page ki vellali".`,
        revisionHook: 'Clustered=Original Book | Non-Clustered=Reference List',
    }
};
