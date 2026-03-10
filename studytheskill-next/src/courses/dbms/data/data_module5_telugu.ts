
export const module5Telugu: Record<string, any> = {
    't5-1': {
        title: 'ACID Properties',
        definition: 'ACID anedi database yokka safety contract. Atomicity, Consistency, Isolation, Durability. Power poyina mee data safe ga undatani idi guarantee istundi.',
        why: 'Money send chesinappudu, mee account nundi cut ayyi, avtali valaki cheru. Madhyalo control pothe, money gayab avvakudadu.',
        example: 'Bank Transfer: "Debit A, Credit B". Atomicity rule: Rendu jaragali, leda emi jaragakudadu. Sagam pani jaragakudadu.',
        story: `Bank Transfer ni "Teleportation" la oohinchukondi.
        
        **Atomicity (All or Nothing):** Money A nundi gayab ayyi B lo prathyaksham avvali. Madhyalo 'hyperspace' lo money miss avvakudadu. Teleport pani cheyakapothe, money malli A daggare undali.
        
        **Consistency (Rules):** Meeku unna balance kante ekkuva pampaleru. Database rules (Laws) ni follow avvalsinde.
        
        **Isolation (Privacy):** Iddaru oke sari oke note ni lagithe, adi chinigipokudadu. Okari tarvata okaru (Queue) ravali.
        
        **Durability (Saved Forever):** Okasari transfer confirm ayite, bank meeda asteroid padina sare, aa record safe ga (hard disk lo) undali.`,
        revisionHook: 'ACID = Safe Transactions'
    },
    't5-2': {
        title: 'Transaction States',
        definition: 'Transaction lifecycle: Active (Working) -> Partially Committed (Done but not saved) -> Committed (Saved Forever). Leda Fails -> Aborted (Undo).',
        why: 'Manam "Rollback" (undo) cheyala leda "Commit" (save) cheyala ani telusukovadaniki ee states vadataru.',
        example: 'Shopping: Cart (Active) -> Checkout (Partial) -> Success (Committed). Payment Fail -> Cancel (Aborted).',
        story: `Online Shopping ni teesukundam.
        
        **Active:** Meeru inka items select chestunnaru. Connection open ga undi.
        
        **Partially Committed:** Meeru "Pay Now" kottaru. Money cut ayindi, kani inka bill raledu. Process inka 'limbo' lo undi.
        
        **Committed:** Order Confirmed. Email vachesindi. Ippudu phone switch off chesina parledu.
        
        **Failed:** Meeru "Pay" kottaru kani internet poyindi.
        
        **Aborted:** System fail ayinattu gurthinchi, money ni malli account lo vesestundi (Rollback).`,
        revisionHook: 'Active -> Partial -> Committed'
    }
};
