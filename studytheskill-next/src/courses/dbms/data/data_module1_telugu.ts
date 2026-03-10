import { Topic } from '../../../types';

export const module1Telugu: Record<string, any> = {
    't1-0': {
        title: 'DBMS ante entante?',
        definition: 'Think cheyandi: DBMS ante mee data ki oka "Smart Librarian" lanti vadu. Files ni oka pedda kuppa laaga padeyakunda, ee software vati ni neat ga organize chesi, protect chesi, meeku kavalasinappudu correct ga istundi.',
        why: 'Idi lekunda, manam data ni simple text files lo save chese vallam. Problem enti ante? Adi oka pedda confusion! Data duplicate ayyedi, miss ayyedi, leda tappu ga save ayyedi. DBMS ee chaos ni strict rules tho fix chestundi.',
        example: 'Oka School Registry ni oohinchukondi. Adi just files ayite, iddaru teachers oke sari oka student marks update chestunte, okari data inkokaru overwrite chese pramadam undi. DBMS a conflict ni aputhundi.',
        story: `Deep ga veldam.
            
        DBMS kante mundu, computers **File Systems** (mee laptop lo folders laaga) vadevi. Oka bank File System vadithe, meeru money withdraw chesina prathi sari, oka program manual ga text file open chesi, mee balance chadivi, change chesi, save cheyalsi vachedi.
        
        Kani save chestunna *correct exact time* ki power pothe? File corrupt ayipovachu, mee money gayab ayipovachu!
        
        **DBMS** user ki mariyu data ki madhya untundi. Idi *motham* transaction jarigithe ne save chestundi, lekapothe *asalu* emi jaraganattu cancel chestundi (Deenine Atomicity antaru). Idi vandala mandini oke sari system crash avvakunda access cheyanistundi. Idi kevalam storage box kaadu; idi oka highly intelligent guard.`,
        revisionHook: 'DBMS = The Smart Librarian'
    },
    't1-1': {
        title: 'Data Abstraction & Independence',
        definition: 'Idi complex vishayalanu dachipette kala. System meeku simple interface (car dashboard laaga) chupistundi, kani lopala unna messy wires mariyu gears (engine) ni dachipettestundi.',
        why: 'Idi manaki freedom istundi! Manam lopala hard drives marchachu leda data ela store avtundo marchachu, kani bayata vadu apps ki emi ibbandi undadu.',
        example: 'Meeru car nadipetappudu, steering wheel (View Level) matrame vadutaru. Fuel injection (Physical Level) ela pani chestundo meeku teliyalsina avasaram ledu.',
        story: `Oka car drive chestunnatlu oohinchukondi.
        
        **View Level (Meeru):** Meeru steering wheel, pedals, mariyu speedometer chustaru. Engine ela pani chestundo meeku anavasaram; meeku just drive cheyadam kaval, anthe.
        
        **Logical Level (Mechanic):** Mechanic ki parts ela connect ayyayo telusu—engine transmission ki, adi wheels ki. Variki car yokka *structure* ardam avtundi.
        
        **Physical Level (Engineer):** Engineer ki metal yokka quality, fuel combustion temperature, mariyu hard drive lo bits ela store avtayo telusu.
        
        **Data Independence** ante meeru engine (Physical) ni marchina, steering wheel (View) ni marchalsina avasaram ledu. Meeru mobile app code ni rewrite cheyakunda database hard drive ni upgrade cheyachu!`,
        revisionHook: 'Physical = Hard Disk | Logical = Structure | View = User Access'
    },
    't1-2': {
        title: 'Schema vs Instance',
        definition: 'Schema ante Blueprint leda Plan—idi chala arudu ga marutundi. Instance ante aa particular time lo unna data snapshot—idi eppudu marutu untundi.',
        why: 'Illu kata mundu meeku oka solid plan (Schema) kavali, kani lopala unna vasthuvulu (Instance) roju marachu.',
        example: 'Oka classroom oohinchukondi. Khali benches mariyu "30 students max" ane rule Schema. Ippudu akkada kurchunna pillalu Instance.',
        story: `Illu kata mundu meeku oka solid plan (Schema) kavali, kani lopala unna vasthuvulu (Instance) roju marachu.
        
        **Schema** ante Blueprint. "Kitchen ikkada undali, bedroom akkada undali" ani cheptundi. Okasari illu kattaka, meeru roju kitchen ni marcharu kada. Schema anedi **static** (arudu ga marutundi).
        
        **Instance** ante lopala unna furniture mariyu manushulu. Ee roju sofa undachu; next week danini marchachu. Oka nimisham kitchen lo 5 members undachu; next nimisham khali ga undachu. Instance anedi **dynamic** (eppudu marutu untundi).
        
        Database lo, \`CREATE TABLE Student...\` anedi Schema. Ippudu unna student names list (rows) anedi Instance.`,
        revisionHook: 'Schema = Blueprint (Fixed) | Instance = Snapshot (Changing)'
    },
    't1-3': {
        title: 'Types of Databases',
        definition: 'Anni databases okela undavu. Konni strict ga mariyu organized ga untayi (Relational), inkonni flexible ga untayi (NoSQL).',
        why: 'Different jobs ki different tools kavali. Paper cut cheyadaniki hammer vadaru kada. Alage, manaki unna data ni batti database ni select chesukovali.',
        example: 'Relational: Phone book laantidi (Name, Number). NoSQL: Scrapbook laantidi (Photos, notes, stickers combined).',
        story: `Manaki inni rakalu enduku unnayi?
        
        **Relational (SQL)** databases oka Excel sheet leda filing cabinet laantivi. Pratidaniki oka place undali. Meeru student ki "Phone Number" add cheyali ante, *prathi* student row ki "Phone Number" column vastundi, vallaki phone lekapoyina sare. Banks ki idi chala manchidi endukante accuracy mukhyam.
        
        **NoSQL** databases oka scrapbook laantivi. Oka student ki photo pettachu. Inkokariki note rayachu. Inkoka student ki ticket stub antinchachu. Andariki oke structure undalsina avasaram ledu. Social media ki idi chala baguntundi, endukante akkada oka post lo text, inkokati lo video, inkoti lo location tag untayi.
        
        **Distributed** databases a scrapbook ni mukkalu chesi vere vere illallo (servers) dachipettadam laantidi. Oka illu kalipoyina, meeku vere daggara copies untayi!`,
        revisionHook: 'SQL = Tables/Rules | NoSQL = Flexible/Documents'
    },
    't1-4': {
        title: 'DBMS Architecture',
        definition: 'User database ki ela connect avtaro idi vivaristundi. Idi direct ga na? Leda madhyalo evaraina unnara?',
        why: 'Pedda systems ni organize cheyadaniki idi help avtundi. Simple app ki, meeru direct ga connect avvochu. Banking app ki, meeku security layers (middlemen) kavali.',
        example: '1-Tier: Intlo Vanta (Meeru + Kitchen). 2-Tier: Buffet (Meeru direct ga food tesukuntaru). 3-Tier: Restaurant (Meeru -> Waiter -> Kitchen).',
        story: `Manam **Restaurant Model** ni detail ga chuddam:
        
        **1-Tier (Cooking at Home):** Meeru user, mariyu kitchen (database) akkade undi. Meere vegetables cut chesukuntaru. Idi fast, kani meeru tappu chesthe, kitchen kalipotundi. (Example: MS Access mee PC lo vadadam).
        
        **2-Tier (Buffet):** Data ready ga untundi (server lo), kani meeru (client) velli direct ga tesukuntaru. Order cheyadam kante idi fast, kani restaurant ki portions meeda control takkuva untundi. Client daggara chala logic untundi. (Example: Old banking apps).
        
        **3-Tier (Fine Dining):** Meeru (Client) table daggara kurchuntaru. Meeru **Waiter (Application Server)** ki em kavalo cheptaru. Waiter **Kitchen (Database)** ki velli, ingredients unnayo ledo check chesi, vandi, techi istaru. Meeru stove ni asalu touch cheyaru. Security ki idi chala mukhyam—waiter meeru katti (knives) dongilinchakunda chustaru!`,
        revisionHook: '1-Tier = Local | 2-Tier = Direct | 3-Tier = Web/Secure'
    },
    't1-5': {
        title: 'Database Users',
        definition: 'Database tho vere vere manushulu vere vere vidhaluga pani chestaru. Kondaru danini kadataru, kondaru manage chestaru, chala mandi just vadutaru.',
        why: 'Roles telisthe permissions ivvadam easy avtundi. Regular user tables ni delete cheyakunda chudali kada!',
        example: 'DBA: Landlord (Keys anni valla daggare untayi). Programmer: Builder (Doors tayaru chestaru). Naive User: Tenant (Doors vadutaru).',
        story: `Database lo evaru em chestaru?
        
        **DBA (Database Administrator)** andariki boss laantivaru. Vallu **Building Manager** laaga. Evariki keys ivvalo vallu decide chestaru, plumbing (performance) fix chestaru, mariyu building kulipokunda (backups) chustaru.
        
        **Application Programmer** vacchesi **Architect/Builder**. Vallu rooms ela undalo design chestaru mariyu doors (forms/interfaces) kadataru. App vade SQL queries vallu rastaru, kani hard drives ni vallu manage cheyaru.
        
        **Naive User** vacchesi **Tenant (Addedar)**. Vallu just lopala vachi, sofa lo kurchoni, TV chustaru. Building ela kattaro leda plumbing ela pani chestundo vallaki anavasaram. Vallu just "Buy Now" click chestaru, adi pani cheyali ani expect chestaru.`,
        revisionHook: 'DBA = Boss | Programmer = Builder | User = User'
    }
};
