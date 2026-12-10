/* Set 2 — strict 10-topic blueprint (4 Qs per topic = 40). Q37–Q40 Hashing are bonus: not seen in RRB PYQs.
   Format: o = [option text, Hinglish reason]; a = index of the correct option (0-based). */
window.QUIZ_SETS = window.QUIZ_SETS || [];
window.QUIZ_SETS.push({
  id: "set2",
  title: "Set 2 · All 10 Topics",
  subtitle: "Har topic se 4 sawal: Schema, Metadata, Keys, Hierarchy, Cache, Buffer, ACID, Indexing, Hashing",
  blurb: "Q37 se Q40 (Hashing) bonus hain: RRB ke purane papers me abhi tak nahi aaye, par concept clear rahega.",
  questions: [
    /* ---------- Schema ---------- */
    { id: "s2q01", topic: "Schema", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule",
      q: "The overall design or logical structure of a database is called its ______.",
      o: [
        ["Schema", "Sahi! Schema = database ka blueprint: kaun si tables, kaun se columns, unke data types aur keys. Yeh DDL (CREATE) se banta hai."],
        ["Instance", "Galat. Instance = kisi ek moment par database me pada actual data, design nahi."],
        ["Record", "Galat. Record = table ki ek row (ek vyakti/cheez ki poori jaankari)."],
        ["Tuple", "Galat. Tuple = record ka hi doosra naam (ek row)."],
        ["Domain", "Galat. Domain = kisi column ki allowed values ka set."]
      ], a: 0,
      tip: "Schema = naksha, Instance = naksha bhar ke rakha gaya asli data." },

    { id: "s2q02", topic: "Schema", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule", fixed: true,
      q: "How many levels of data abstraction are defined in the ANSI/SPARC architecture of DBMS?",
      o: [
        ["2", "Galat. Do nahi, teen levels hain: Physical, Logical aur View."],
        ["3", "Sahi! 3 levels: Physical (Internal), Logical (Conceptual) aur View (External). Isliye ise 'Three-Schema Architecture' bhi kehte hain."],
        ["4", "Galat. 4 levels nahi hote. DBMS architecture me 3 levels hain."],
        ["5", "Galat. 5 levels nahi hote. DBMS architecture me 3 levels hain."],
        ["6", "Galat. 6 levels nahi hote. DBMS architecture me 3 levels hain."]
      ], a: 1 },

    { id: "s2q03", topic: "Schema", lvl: "PO", src: "Standard DBMS concept (3-level architecture)",
      q: "The ability to change the schema at one level without having to change the schema at the next higher level is called ______.",
      o: [
        ["Data independence", "Sahi! Data independence. Jaise data ko naye hard disk par shift kiya (physical change), phir bhi users ki tables aur queries waise hi chalti rahein. Do types: Physical aur Logical data independence."],
        ["Data redundancy", "Galat. Redundancy = data ka bekaar repeat hona."],
        ["Data integrity", "Galat. Integrity = data ka sahi aur valid rehna (rules ke through)."],
        ["Data mining", "Galat. Data mining = bade data me patterns dhoondhna."],
        ["Data security", "Galat. Data security = data ko unauthorised logon se bachana (password, permissions)."]
      ], a: 0 },

    { id: "s2q04", topic: "Schema", lvl: "Clerk", src: "RRB PYQ pattern (Guidely Q87–Q88)",
      q: "Which of the following is NOT a level of data abstraction in DBMS?",
      o: [
        ["Physical level", "Galat. Physical level ek asli level hai (sabse neeche, storage details)."],
        ["Logical level", "Galat. Logical level ek asli level hai (beech me, poore DB ka structure)."],
        ["View level", "Galat. View level ek asli level hai (sabse upar, user ka view)."],
        ["Network level", "Sahi! 'Network level' koi abstraction level nahi hai. (Network ek database MODEL ka naam hai, level ka nahi. Confuse mat hona.)"],
        ["None of these", "Galat, kyunki Network level hi woh option hai jo level nahi hai."]
      ], a: 3 },

    /* ---------- Metadata ---------- */
    { id: "s2q05", topic: "Metadata", lvl: "Clerk", src: "Testbook (adapted)",
      q: "Details such as a column's name, its data type (e.g. Integer) and its maximum size are examples of ______.",
      o: [
        ["Metadata", "Sahi! Column ka naam, data type, size: yeh sab data ke BAARE me jaankari hai, isliye metadata hai."],
        ["Instance", "Galat. Instance actual stored values hain (jaise Age = 25), unka description nahi."],
        ["Redundant data", "Galat. Redundant data = repeat hua data."],
        ["Raw data", "Galat. Raw data = bina process kiya hua asli data (jaise marks ki list). Column ki details raw data nahi."],
        ["Encrypted data", "Galat. Encrypted data = secret code me badla hua data. Yahan kuch encrypt nahi hua."]
      ], a: 0 },

    { id: "s2q06", topic: "Metadata", lvl: "Clerk", src: "Testbook (concept)",
      q: "Which statement best describes metadata?",
      o: [
        ["Data that describes other data", "Sahi! Metadata = data about data. Jaise library card par book ka naam, lekhak, shelf number: yeh book ke baare me data hai."],
        ["Data that has been deleted from the database", "Galat. Delete hua data metadata nahi kehlata."],
        ["Data that is kept in cache memory", "Galat. Cache me koi bhi data ho sakta hai. Jagah se metadata tay nahi hota."],
        ["Duplicate copies of the same data", "Galat. Duplicate copies = redundancy."],
        ["Data that has been converted into secret code", "Galat. Yeh encryption hai."]
      ], a: 0 },

    { id: "s2q07", topic: "Metadata", lvl: "PO", src: "Testbook (notes)",
      q: "When a CREATE TABLE or ALTER TABLE command is executed, where does the DBMS record the new structure details?",
      o: [
        ["Data dictionary", "Sahi! DDL command chalte hi DBMS table ki nayi definition (columns, types, constraints) Data Dictionary me update kar deta hai."],
        ["Cache memory", "Galat. Cache hardware memory hai jo temporary data rakhti hai, permanent structure record nahi."],
        ["Recycle Bin", "Galat. Recycle Bin Windows me delete ki gayi files rakhta hai."],
        ["Clipboard", "Galat. Clipboard copy/cut kiya hua content temporary rakhta hai (Ctrl+C / Ctrl+V)."],
        ["ROM", "Galat. ROM me sirf permanent startup instructions hote hain. Usme DBMS kuch likh nahi sakta."]
      ], a: 0 },

    { id: "s2q08", topic: "Metadata", lvl: "PO", src: "Testbook (adapted)",
      q: "Which of the following is NOT metadata stored in a data dictionary?",
      o: [
        ["Names of the tables", "Galat. Table names metadata hain, yeh data dictionary me stored hote hain."],
        ["Data types of the columns", "Galat. Column data types metadata hain, yeh data dictionary me stored hote hain."],
        ["Constraints such as PRIMARY KEY", "Galat. Constraints (keys, NOT NULL) bhi metadata hain, data dictionary me stored hote hain."],
        ["Access privileges of users", "Galat. Kis user ko kya permission hai, yeh bhi metadata hai aur data dictionary me rehta hai."],
        ["A customer's actual home address", "Sahi! Customer ka asli address actual DATA hai (instance ka hissa), data ke baare me data nahi. Data dictionary me sirf yeh hoga ki 'Address' column text type ka hai."]
      ], a: 4 },

    /* ---------- Primary key ---------- */
    { id: "s2q09", topic: "Primary Key", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule",
      q: "Can a primary key column contain a NULL value?",
      o: [
        ["No, never", "Sahi! Primary key kabhi NULL nahi ho sakti (Entity Integrity rule). Jo record pehchanne ka zariya hai, woh khali kaise ho sakta hai?"],
        ["Yes, always", "Galat. NULL allow karne se record pehchana hi nahi ja sakega."],
        ["Yes, but only one NULL is allowed", "Galat. Ek NULL allow karna kuch DBMS me UNIQUE key ka behaviour hai, primary key ka nahi."],
        ["Only in MS Access", "Galat. Yeh rule har RDBMS me same hai. MS Access me bhi primary key khaali nahi ho sakti."],
        ["Only if the column is numeric", "Galat. Column ka type (number/text) matter nahi karta. Primary key kabhi NULL nahi hoti."]
      ], a: 0 },

    { id: "s2q10", topic: "Primary Key", lvl: "Clerk", src: "Testbook (Keys)",
      q: "A primary key made up of two or more columns together is called a ______.",
      o: [
        ["Composite key", "Sahi! Jab ek column akela record pehchanne ke liye kaafi na ho, to 2+ columns milakar key banti hai: Composite key. Jaise (Class + Roll_No)."],
        ["Foreign key", "Galat. Foreign key doosri table se link karti hai."],
        ["Alternate key", "Galat. Alternate key = candidate key jo primary nahi bani."],
        ["Secondary key", "Galat. Secondary key searching/indexing ke liye hoti hai."],
        ["Unique key", "Galat. Unique key duplicate rokti hai. 'Kai columns se bani' iski definition nahi."]
      ], a: 0,
      tip: "Composite = 'mila-jula'. Ek se kaam na chale to do columns milao." },

    { id: "s2q11", topic: "Primary Key", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (Keys)",
      q: "A candidate key that is NOT chosen as the primary key is called a(n) ______.",
      o: [
        ["Alternate key", "Sahi! Maan lo Student table me Roll_No aur Aadhaar_No dono unique hain (dono candidate keys). Roll_No ko primary chuna, to Aadhaar_No alternate key ban gayi."],
        ["Foreign key", "Galat. Foreign key doosri table ki primary key ko refer karti hai."],
        ["Super key", "Galat. Super key = koi bhi column set jo record uniquely pehchane (candidate key + extra columns bhi). Yeh 'na chuni gayi' key ka naam nahi."],
        ["Composite key", "Galat. Composite = kai columns se bani key."],
        ["None of these", "Galat, kyunki sahi answer (Alternate key) options me hai."]
      ], a: 0,
      tip: "Candidate keys me se ek = Primary, baaki sab = Alternate." },

    { id: "s2q12", topic: "Primary Key", lvl: "Clerk", src: "Standard DBMS concept",
      q: "How many primary keys can a single table have?",
      o: [
        ["Only one", "Sahi! Ek table me sirf EK primary key hoti hai. (Woh kai columns se bani ho sakti hai, yaani composite, par key ek hi kehlayegi.)"],
        ["Exactly two", "Galat. Do primary keys nahi ho sakti. Primary sirf ek hoti hai."],
        ["Unlimited", "Galat. Unique ya foreign keys kai ho sakti hain, primary sirf ek."],
        ["One for each column", "Galat. Har column ki apni primary key nahi hoti. Poori table ki ek hi primary key hoti hai."],
        ["None of these", "Galat, kyunki sahi answer (Only one) options me hai."]
      ], a: 0 },

    /* ---------- Foreign key ---------- */
    { id: "s2q13", topic: "Foreign Key", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule",
      q: "A foreign key in one table refers to the ______ of another table.",
      o: [
        ["Primary key", "Sahi! Foreign key doosri (parent) table ki primary key (ya unique key) ko refer karti hai."],
        ["Data dictionary", "Galat. Data dictionary metadata store karti hai. Foreign key usko refer nahi karti."],
        ["Index", "Galat. Index searching fast karne ka structure hai. Foreign key index ko point nahi karti."],
        ["Instance", "Galat. Instance = poore database ka current data. Foreign key ek specific key column ko refer karti hai."],
        ["None of these", "Galat, kyunki sahi answer (Primary key) options me hai."]
      ], a: 0 },

    { id: "s2q14", topic: "Foreign Key", lvl: "Clerk", src: "Testbook (Referential integrity)",
      q: "The table that contains the foreign key is called the ______.",
      o: [
        ["Child (referencing) table", "Sahi! Jis table me foreign key hai woh CHILD (referencing) table hai, woh parent par depend karti hai. Jaise ORDERS (child) → CUSTOMERS (parent)."],
        ["Parent (referenced) table", "Galat. Parent (referenced) table woh hai jiski PRIMARY key ko refer kiya ja raha hai."],
        ["System table", "Galat. System tables DBMS ki apni tables hain (jaise data dictionary)."],
        ["Temporary table", "Galat. Temporary table kuch der ke liye banti hai aur session khatam hote hi hat jati hai."],
        ["Virtual table (view)", "Galat. View ek virtual table hai jo query se banti hai. Foreign key ki definition se iska lena-dena nahi."]
      ], a: 0 },

    { id: "s2q15", topic: "Foreign Key", lvl: "PO", src: "Testbook (concept)",
      q: "Can a foreign key column contain duplicate values?",
      o: [
        ["Yes, many rows can have the same foreign key value", "Sahi! Ek customer ke kai orders ho sakte hain, isliye ORDERS table me ek hi Customer_ID kai baar aa sakti hai. Unique hona primary key ke liye zaroori hai, foreign key ke liye nahi."],
        ["No, never", "Galat. Yeh rule primary key ka hai. Foreign key me duplicates normal hain (one-to-many relationship)."],
        ["Only if the values are NULL", "Galat. NULL aur duplicate alag cheezein hain. Foreign key me duplicate values bina NULL ke bhi allowed hain."],
        ["Only in MS Access", "Galat. Yeh har RDBMS me same hai."],
        ["Only when the table is empty", "Galat. Khali table me to koi value hi nahi, yeh option bematlab hai."]
      ], a: 0 },

    { id: "s2q16", topic: "Foreign Key", lvl: "PO", src: "Testbook (adapted)",
      q: "In an ORDERS table, Customer_ID is a foreign key referring to the CUSTOMERS table. What happens if you try to insert an order with a Customer_ID that does not exist in CUSTOMERS?",
      o: [
        ["The insert is rejected because it violates referential integrity", "Sahi! DBMS aisa order save nahi karega jiska customer exist hi nahi karta, warna referential integrity ka rule toot jata."],
        ["A new customer is automatically created in CUSTOMERS", "Galat. DBMS khud se parent record nahi banata."],
        ["The order is saved and the CUSTOMERS table is deleted", "Galat. Insert fail hone par koi table delete nahi hoti."],
        ["The whole database is rolled back to the previous day", "Galat. Sirf yeh ek galat insert reject hota hai. Poora database pichhle din par nahi jaata."],
        ["The order is saved normally without any error", "Galat. Foreign key constraint hone par galat value bina error ke save nahi hoti."]
      ], a: 0 },

    /* ---------- Hierarchy in DB ---------- */
    { id: "s2q17", topic: "Hierarchy in DB", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (DB models)",
      q: "In a hierarchical database, the topmost record that has no parent is called the ______.",
      o: [
        ["Root", "Sahi! Tree ka sabse upar wala node Root kehlata hai. Iska koi parent nahi hota."],
        ["Leaf", "Galat. Leaf sabse neeche ka record hai jiska koi child nahi hota."],
        ["Child", "Galat. Child ke upar hamesha ek parent hota hai. Topmost record child nahi."],
        ["Tuple", "Galat. Tuple relational table ki row ka naam hai."],
        ["Foreign key", "Galat. Foreign key relational model me tables jodti hai. Tree ke top node ka naam nahi."]
      ], a: 0,
      tip: "Ped ki tarah: Root (jad) upar, Leaf (patte) neeche. Database tree ulta hota hai." },

    { id: "s2q18", topic: "Hierarchy in DB", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (DB models)",
      q: "Which database model allows a child record to have more than one parent (graph-like structure)?",
      o: [
        ["Network model", "Sahi! Network model me records graph ki tarah jude hote hain. Ek child ke kai parents ho sakte hain (many-to-many)."],
        ["Hierarchical model", "Galat. Hierarchical me har child ka sirf EK parent hota hai."],
        ["Relational model", "Galat. Relational model parent-child pointers nahi, tables aur keys use karta hai."],
        ["Flat-file model", "Galat. Flat file = ek simple single table/text file. Koi parent-child structure nahi."],
        ["None of these", "Galat, kyunki sahi answer (Network model) options me hai."]
      ], a: 0 },

    { id: "s2q19", topic: "Hierarchy in DB", lvl: "PO", src: "Standard DBMS concept",
      q: "Which of the following is a limitation of the hierarchical database model?",
      o: [
        ["It cannot directly represent many-to-many relationships", "Sahi! Ek child ka sirf ek parent ho sakta hai, isliye many-to-many (jaise students ↔ courses) dikhana mushkil hai. Data repeat karna padta hai."],
        ["It stores data only in tables of rows and columns", "Galat. Tables relational model ki pehchaan hai."],
        ["It has no parent-child relationships", "Galat. Parent-child relationship hi hierarchical model ki pehchaan hai."],
        ["It allows a child to have many parents", "Galat. Yeh network model ki khasiyat hai, hierarchical ki nahi."],
        ["It can only be used through SQL commands", "Galat. SQL relational databases ki language hai. Hierarchical model (jaise IBM IMS) SQL par based nahi tha."]
      ], a: 0 },

    { id: "s2q20", topic: "Hierarchy in DB", lvl: "PO", src: "RRB PYQ pattern + BankersAdda Capsule",
      q: "Which is the correct order of DBMS architecture levels, from the user down to the storage?",
      o: [
        ["External → Conceptual → Internal", "Sahi! User (External/View) → poora logical structure (Conceptual) → disk storage (Internal/Physical). Upar se neeche."],
        ["Internal → Conceptual → External", "Galat. Yeh ulta order hai: storage se user ki taraf."],
        ["Conceptual → External → Internal", "Galat. User ke sabse paas External level hai, Conceptual nahi."],
        ["External → Internal → Conceptual", "Galat. Conceptual (beech wala) level External aur Internal ke BEECH me aata hai."],
        ["Internal → External → Conceptual", "Galat. Internal sabse neeche (storage) hai, user ke paas nahi."]
      ], a: 0,
      tip: "User upar, disk neeche: External (user) → Conceptual (beech) → Internal (disk)." },

    /* ---------- Caching ---------- */
    { id: "s2q21", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ (Guidely Q26, SRAM)",
      q: "Cache memory is generally made of ______.",
      o: [
        ["SRAM", "Sahi! Cache SRAM (Static RAM) se bani hoti hai: bahut fast, refresh ki zaroorat nahi, par mehengi. Isliye cache size chhota hota hai."],
        ["DRAM", "Galat. DRAM sasta aur slow hai. Yeh main memory (RAM sticks) me use hota hai."],
        ["ROM", "Galat. ROM read-only aur non-volatile hai. Cache me baar-baar naya data likha jata hai."],
        ["Magnetic disk", "Galat. Magnetic disk (hard disk) bahut slow hai, cache ke liye bilkul nahi."],
        ["EPROM", "Galat. EPROM ek ROM type hai jise UV light se mitakar dobara likha ja sakta hai. Cache me use nahi hota."]
      ], a: 0 },

    { id: "s2q22", topic: "Caching & Memory", lvl: "Clerk", src: "PracticeMock 2026 (concept)",
      q: "Cache memory is placed between the ______.",
      o: [
        ["CPU and main memory (RAM)", "Sahi! Cache CPU aur RAM ke beech hoti hai, taaki CPU ko baar-baar slow RAM tak na jaana pade."],
        ["RAM and hard disk", "Galat. CPU cache RAM aur hard disk ke beech nahi hoti. Woh CPU ke bilkul paas hoti hai."],
        ["Keyboard and CPU", "Galat. Keyboard ek input device hai. Cache memory input devices ke liye nahi hoti."],
        ["Monitor and printer", "Galat. Yeh dono output devices hain. Inke beech cache nahi hoti."],
        ["Hard disk and pen drive", "Galat. Yeh dono storage devices hain. Cache CPU ke paas hoti hai."]
      ], a: 0 },

    { id: "s2q23", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ pattern (Guidely Q34)",
      q: "Which of the following memories is volatile (loses its data when the power is switched off)?",
      o: [
        ["Cache memory", "Sahi! Cache (SRAM) volatile hai. Power off hote hi data khatam."],
        ["ROM", "Galat. ROM non-volatile hai, data hamesha rehta hai."],
        ["Hard disk", "Galat. Hard disk non-volatile hai. Files power off ke baad bhi rehti hain."],
        ["Pen drive (flash memory)", "Galat. Pen drive (flash memory) non-volatile hai."],
        ["CD-ROM", "Galat. CD-ROM non-volatile hai."]
      ], a: 0 },

    { id: "s2q24", topic: "Caching & Memory", lvl: "PO", src: "RRB PYQ pattern (memory hierarchy)",
      q: "Which of the following shows memories in the correct order from FASTEST to SLOWEST?",
      o: [
        ["Registers → Cache → RAM → Hard disk", "Sahi! Registers (CPU ke andar) sabse fast, phir Cache, phir RAM, aur Hard disk sabse slow. Jitna CPU ke paas, utna fast, mehenga aur chhota."],
        ["Cache → Registers → RAM → Hard disk", "Galat. Registers CPU ke andar hote hain, isliye Cache se bhi fast hain."],
        ["RAM → Cache → Registers → Hard disk", "Galat. Registers, Cache aur RAM me RAM sabse slow hai."],
        ["Hard disk → RAM → Cache → Registers", "Galat. Yeh slowest se fastest ka order hai, yaani ulta."],
        ["Registers → RAM → Cache → Hard disk", "Galat. Cache RAM se fast hai, isliye RAM se pehle aayegi."]
      ], a: 0,
      tip: "Jitna CPU ke paas, utna fast: Registers (CPU ke andar) → Cache (CPU ke bagal me) → RAM → Hard disk (sabse door)." },

    /* ---------- Buffering ---------- */
    { id: "s2q25", topic: "Buffering", lvl: "Clerk", src: "Standard computer awareness (OS & Buffering)",
      q: "Storing print jobs temporarily so that the CPU can continue other work while the printer prints them one by one is called ______.",
      o: [
        ["Spooling", "Sahi! SPOOL = Simultaneous Peripheral Operations On-Line. Print jobs ek queue (buffer) me rakhe jaate hain aur printer unhe ek-ek karke print karta hai. CPU free rehta hai."],
        ["Booting", "Galat. Booting = computer start hona aur OS load hona."],
        ["Formatting", "Galat. Formatting = disk ko use ke liye taiyaar karna (purana data mit jata hai)."],
        ["Caching", "Galat. Caching = baar-baar use hone wale data ko fast memory me rakhna, taaki dobara jaldi mile. Print queue ka naam spooling hai."],
        ["Compiling", "Galat. Compiling = program ke high-level code ko machine code me badalna."]
      ], a: 0 },

    { id: "s2q26", topic: "Buffering", lvl: "Clerk", src: "PracticeMock 2026 (Buffering, concept)",
      q: "Why is a buffer used between a fast device (like the CPU) and a slow device (like a printer)?",
      o: [
        ["To handle the speed difference between the two devices", "Sahi! CPU bahut fast aur printer/disk slow hote hain. Buffer beech me data rok kar rakhta hai, taaki fast device ko slow device ka intezaar na karna pade."],
        ["To store data permanently", "Galat. Buffer temporary hota hai. Permanent storage hard disk/SSD ka kaam hai."],
        ["To increase the screen resolution", "Galat. Screen resolution graphics card/monitor ki setting hai, buffer ka kaam nahi."],
        ["To remove viruses from the data", "Galat. Virus hatana antivirus software ka kaam hai."],
        ["To compress files to save space", "Galat. File compress karna ZIP/RAR jaise tools ka kaam hai."]
      ], a: 0 },

    { id: "s2q27", topic: "Buffering", lvl: "Clerk", src: "Standard computer awareness",
      q: "While watching an online video, the player downloads a few seconds of the video in advance before playing it. This is called ______.",
      o: [
        ["Buffering", "Sahi! Video ka agla hissa pehle se buffer me load ho jata hai, taaki internet thoda slow ho to bhi video na ruke. Isiliye 'Buffering...' likha aata hai."],
        ["Booting", "Galat. Booting computer start hone ki process hai."],
        ["Formatting", "Galat. Formatting disk ko taiyaar karna (aur data mitana) hai."],
        ["Defragmentation", "Galat. Defragmentation hard disk par bikhre file ke tukdon ko ek jagah jodna hai."],
        ["Compiling", "Galat. Compiling program ko machine code me badalna hai."]
      ], a: 0 },

    { id: "s2q28", topic: "Buffering", lvl: "PO", src: "Testbook (Storage Manager notes)",
      q: "In a DBMS, the area of main memory that holds copies of the disk blocks (pages) currently being used is called the ______.",
      o: [
        ["Buffer (buffer pool)", "Sahi! DBMS disk se data ke blocks laakar main memory ke buffer pool me rakhta hai. Buffer Manager isko sambhalta hai."],
        ["Data dictionary", "Galat. Data dictionary metadata store karti hai, disk blocks ki copies nahi."],
        ["Log file", "Galat. Log file changes ka record hai (recovery ke liye)."],
        ["Index", "Galat. Index searching fast karne ka structure hai, memory area nahi."],
        ["Schema", "Galat. Schema database ka design hai, memory area nahi."]
      ], a: 0 },

    /* ---------- ACID & transactions ---------- */
    { id: "s2q29", topic: "SQL & Transactions", lvl: "Clerk", src: "Standard DBMS concept (ACID is not in the 2025 RRB capsule)",
      q: "Which ACID property ensures that a transaction is 'all or nothing', i.e. either all its steps happen or none of them do?",
      o: [
        ["Atomicity", "Sahi! Atomicity = poora ya kuch nahi. Bank transfer me paise ek account se kat gaye par doosre me nahi pahunche: aisa adhoora kaam Atomicity hone nahi deti."],
        ["Consistency", "Galat. Consistency ka matlab hai transaction ke baad database rules ke hisaab se sahi (valid) state me rahe."],
        ["Isolation", "Galat. Isolation = ek saath chal rahe transactions ek doosre ke kaam me dakhal na dein."],
        ["Durability", "Galat. Durability = commit hone ke baad changes permanent rahein, power failure par bhi."],
        ["Availability", "Galat. Availability ACID ka hissa hi nahi hai."]
      ], a: 0,
      tip: "ACID: Atomicity (sab ya kuch nahi), Consistency (sahi state), Isolation (alag-alag), Durability (tikau)." },

    { id: "s2q30", topic: "SQL & Transactions", lvl: "PO", src: "Standard DBMS concept (ACID)",
      q: "Which ACID property ensures that once a transaction is committed, its changes remain saved even after a power failure?",
      o: [
        ["Durability", "Sahi! Durability = tikau. COMMIT hone ke baad data permanent hai: light chali jaye ya system crash ho, change nahi khoyega."],
        ["Atomicity", "Galat. Atomicity 'sab ya kuch nahi' batati hai, crash ke baad data bachne ki guarantee nahi."],
        ["Isolation", "Galat. Isolation ek saath chal rahe transactions ko ek doosre se alag rakhti hai."],
        ["Consistency", "Galat. Consistency database ko valid state me rakhti hai. Power failure ke baad bachna Durability hai."],
        ["Redundancy", "Galat. Redundancy ACID ka hissa nahi, yeh data ka repeat hona hai."]
      ], a: 0 },

    { id: "s2q31", topic: "SQL & Transactions", lvl: "Clerk", src: "RRB PYQ pattern (Guidely Q41)",
      q: "Which SQL command undoes the changes of the current transaction that have not yet been committed?",
      o: [
        ["ROLLBACK", "Sahi! ROLLBACK = Undo. Uncommitted changes hata kar database ko pichhli committed state me le aata hai."],
        ["COMMIT", "Galat. COMMIT changes ko permanent save karta hai, undo nahi."],
        ["DELETE", "Galat. DELETE rows hatata hai. Isse pichhle changes undo nahi hote."],
        ["DROP", "Galat. DROP poori table/database mita deta hai (DDL)."],
        ["GRANT", "Galat. GRANT permission deta hai (DCL)."]
      ], a: 0 },

    { id: "s2q32", topic: "SQL & Transactions", lvl: "PO", src: "BankersAdda 2025 RRB Capsule (SQL)",
      q: "COMMIT, ROLLBACK and SAVEPOINT belong to which category of SQL commands?",
      o: [
        ["TCL", "Sahi! TCL = Transaction Control Language: transactions ko save (COMMIT), undo (ROLLBACK) ya checkpoint (SAVEPOINT) karne ke liye."],
        ["DDL", "Galat. DDL structure banata/badalta hai: CREATE, ALTER, DROP, TRUNCATE."],
        ["DML", "Galat. DML data badalta hai: INSERT, UPDATE, DELETE."],
        ["DCL", "Galat. DCL permissions sambhalta hai: GRANT, REVOKE."],
        ["DQL", "Galat. DQL data padhta hai: SELECT."]
      ], a: 0 },

    /* ---------- Indexing ---------- */
    { id: "s2q33", topic: "Indexing", lvl: "Clerk", src: "Testbook (Indexing, basic)",
      q: "A database index is most similar to ______.",
      o: [
        ["the index at the back of a book, which helps find a topic quickly", "Sahi! Jaise book ke index me topic dhoondh kar seedha page number par jaate ho, waise hi database index se DBMS seedha record tak pahunchta hai."],
        ["the cover page of a book", "Galat. Cover page sirf book ka naam/pehchaan batata hai, kuch dhoondhne me madad nahi karta."],
        ["the preface of a book", "Galat. Preface (bhoomika) lekhak ki introduction hai, search tool nahi."],
        ["the author's biography", "Galat. Lekhak ki jaankari ka search se koi lena-dena nahi."],
        ["the publisher's address", "Galat. Publisher ka address bhi search me madad nahi karta."]
      ], a: 0 },

    { id: "s2q34", topic: "Indexing", lvl: "PO", src: "Standard DBMS concept (basic)",
      q: "What is the main disadvantage of creating too many indexes on a table?",
      o: [
        ["INSERT, UPDATE and DELETE become slower and more storage is used", "Sahi! Har naya record daalne/badalne par DBMS ko saare indexes bhi update karne padte hain. Isliye likhna (write) slow hota hai aur extra disk space lagta hai."],
        ["All SELECT queries always become slower", "Galat. Index se searching (SELECT) to aksar FAST hoti hai. Yahi uska fayda hai."],
        ["The data in the table gets deleted", "Galat. Index banane se data delete nahi hota."],
        ["The primary key stops working", "Galat. Index primary key ko kharab nahi karta. Primary key par to aksar khud index hota hai."],
        ["The table can no longer be opened", "Galat. Zyada indexes se table band nahi hoti, bas likhne ki speed par asar padta hai."]
      ], a: 0 },

    { id: "s2q35", topic: "Indexing", lvl: "PO", src: "Testbook (Data Dictionary notes)",
      q: "Information about which indexes exist on which tables is stored in the ______.",
      o: [
        ["Data dictionary", "Sahi! Indexes bhi metadata hain. Unki details (kaunsa index, kis column par) Data Dictionary me rehti hain."],
        ["Transaction log", "Galat. Transaction log data ke changes ka record rakhta hai."],
        ["Buffer", "Galat. Buffer temporary memory area hai. Wahan permanent record nahi rakha jaata."],
        ["Print spool", "Galat. Print spool printer ke liye jobs ki queue hai."],
        ["BIOS", "Galat. BIOS computer start karne ka program hai."]
      ], a: 0 },

    { id: "s2q36", topic: "Indexing", lvl: "PO", src: "MS Access (standard feature)",
      q: "In MS Access, setting a field's 'Indexed' property to 'Yes (No Duplicates)' means ______.",
      o: [
        ["the field cannot have duplicate values, and searching on it becomes faster", "Sahi! 'Yes (No Duplicates)' us field par index banata hai (search fast) aur repeat values nahi aane deta. Primary key field me yahi setting hoti hai."],
        ["the field becomes hidden in Datasheet View", "Galat. Indexed property se field hide nahi hota."],
        ["the field is deleted from the table", "Galat. Indexed property field ko delete nahi karti."],
        ["the field automatically becomes a foreign key", "Galat. Foreign key Relationships window se banti hai, Indexed property se nahi."],
        ["the table becomes read-only", "Galat. Indexed property table ko read-only nahi banati."]
      ], a: 0 },

    /* ---------- Hashing (bonus: not seen in RRB PYQs) ---------- */
    { id: "s2q37", topic: "Hashing (Bonus)", lvl: "PO", bonus: true, src: "Bonus: not seen in RRB PYQs",
      q: "In a database, hashing is a technique of ______.",
      o: [
        ["converting a key directly into a storage address using a function, for fast searching", "Sahi! Hashing me ek hash function key (jaise Account No) ko seedha address me badal deta hai. Record wahin milta hai, poori table nahi padhni padti."],
        ["sorting records in alphabetical order", "Galat. Sorting records ko kram me lagata hai. Hashing koi order nahi banata."],
        ["making a backup copy of the database", "Galat. Backup alag process hai."],
        ["printing data faster", "Galat. Printing se hashing ka koi sambandh nahi."],
        ["deleting duplicate records automatically", "Galat. Hashing duplicates nahi hatata."]
      ], a: 0 },

    { id: "s2q38", topic: "Hashing (Bonus)", lvl: "PO", bonus: true, src: "Bonus: not seen in RRB PYQs",
      q: "The function that converts a search key into a storage address is called a ______.",
      o: [
        ["Hash function", "Sahi! Hash function key leta hai aur ek address/bucket number deta hai. Jaise: address = Account_No mod 10."],
        ["Aggregate function", "Galat. Aggregate functions (SUM, AVG, COUNT) kai rows par calculation karte hain."],
        ["Recursive function", "Galat. Recursive function apne aap ko hi call karta hai. Yeh programming ka concept hai."],
        ["Primary function", "Galat. 'Primary function' koi standard term nahi hai."],
        ["Trigger", "Galat. Trigger ek program hai jo INSERT/UPDATE/DELETE hone par apne aap chal jaata hai."]
      ], a: 0 },

    { id: "s2q39", topic: "Hashing (Bonus)", lvl: "PO", bonus: true, src: "Bonus: not seen in RRB PYQs",
      q: "When two different keys produce the same hash address, it is called a ______.",
      o: [
        ["Collision", "Sahi! Do alag keys ka ek hi address aana Collision kehlata hai. (Iske solutions RRB level par nahi puchhe jaate.)"],
        ["Deadlock", "Galat. Deadlock tab hota hai jab do transactions ek doosre ke resource ka intezaar karte hue atak jaate hain."],
        ["Redundancy", "Galat. Redundancy = data ka repeat hona."],
        ["Rollback", "Galat. Rollback = transaction ko undo karna."],
        ["Cache hit", "Galat. Cache hit = CPU ko data cache me mil jaana."]
      ], a: 0 },

    { id: "s2q40", topic: "Hashing (Bonus)", lvl: "PO", bonus: true, src: "Bonus: not seen in RRB PYQs",
      q: "Hashing is most useful for which type of search?",
      o: [
        ["Exact-match search, e.g. finding the record where Account_No = 10245", "Sahi! Hashing exact key se seedha address nikalta hai, isliye 'barabar' (=) wali search me sabse fast hai."],
        ["Range search, e.g. all salaries between ₹20,000 and ₹40,000", "Galat. Hashing values ko kram (order) me nahi rakhta, isliye range search ke liye achha nahi. Iske liye sorted index better hai."],
        ["Showing all records in sorted order", "Galat. Hash addresses random jaise hote hain, sorted order nahi milta."],
        ["Finding the maximum value in a column", "Galat. MAX dhoondhne ke liye saari values dekhni padti hain. Hashing madad nahi karta."],
        ["Searching names that start with 'Ra'", "Galat. Pattern search ('Ra' se shuru) exact key nahi hai, isliye hashing kaam nahi aata."]
      ], a: 0 }
  ]
});
