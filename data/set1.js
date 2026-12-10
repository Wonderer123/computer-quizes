/* Set 1 — RRB-weighted blueprint (40 Qs). Hashing intentionally left out: not seen in RRB PYQs.
   Format: o = [option text, Hinglish reason]; a = index of the correct option (0-based).
   Options are shuffled at run time ("None of these" / "All of these" always stay last; fixed:true = no shuffle). */
window.QUIZ_SETS = window.QUIZ_SETS || [];
window.QUIZ_SETS.push({
  id: "set1",
  title: "Set 1 · RRB Pattern Mock",
  subtitle: "Weighted like the real exam: Schema, Keys, Cache, Metadata, Transactions",
  blurb: "More questions on topics that have actually appeared in RRB papers. No Hashing, since it hasn't appeared in RRB papers.",
  questions: [
    /* ---------- Batch 1: Schema & 3-level architecture ---------- */
    { id: "s1q01", topic: "Schema", lvl: "Clerk", src: "RRB PYQ (Guidely Q84), typo fixed",
      q: "_______ are the actual data contained in the database at a particular point of time.",
      o: [
        ["Schema", "Galat. Schema database ka design/structure hota hai (kaun si tables, kaun se columns). Yeh actual data nahi, sirf naksha hai."],
        ["Data mining", "Galat. Data mining ka matlab hai bahut bade data me se patterns ya useful information nikalna. Yeh stored data ka naam nahi hai."],
        ["Instances", "Sahi! Kisi ek particular time par database me jo actual data pada hai use Instance kehte hain. Naya record add ya delete hote hi instance badal jata hai."],
        ["Information", "Galat. Information = processed, meaningful data. Lekin 'ek particular time par stored data' ka technical naam Instance hai."],
        ["None of these", "Galat, kyunki sahi answer (Instances) options me diya hua hai."]
      ], a: 2,
      tip: "Schema = ghar ka naksha (design). Instance = abhi ghar me jo saaman rakha hai (data). Naksha kabhi-kabhi badalta hai, saaman roz." },

    { id: "s1q02", topic: "Schema", lvl: "Clerk", src: "RRB PYQ (Guidely Q87)",
      q: "Which level defines how the data is actually stored and organised on the storage medium?",
      o: [
        ["Physical level", "Sahi! Physical (Internal) level sabse neeche ka level hai. Data hard disk par kis format me, kis file me, kaise store hai, yeh yahi level batata hai."],
        ["Logical level", "Galat. Logical level batata hai KYA data store hai (tables, columns, relationships). Disk par KAISE rakha hai, woh nahi."],
        ["View level", "Galat. View level sabse upar ka level hai, jahan user ko sirf uske kaam ka data dikhta hai. Storage ki details yahan chhupi rehti hain."],
        ["Conceptual level", "Galat. Conceptual level = Logical level ka hi doosra naam. Yeh bhi 'kya data hai' batata hai, 'kaise stored hai' nahi."],
        ["None of these", "Galat, kyunki sahi answer (Physical level) options me hai."]
      ], a: 0,
      tip: "Physical = physically disk par kaise rakha hai. Neeche se upar: Physical → Logical → View." },

    { id: "s1q03", topic: "Schema", lvl: "Clerk", src: "RRB PYQ (Guidely Q88)",
      q: "Which level of data abstraction defines what type of data is stored in the database and the relationships among the data?",
      o: [
        ["Internal level", "Galat. Internal level = Physical level. Yeh batata hai data disk par KAISE store hai, KYA store hai woh nahi."],
        ["Physical level", "Galat. Physical level storage ki details (files, blocks) batata hai, data ka type aur relationships nahi."],
        ["View level", "Galat. View level sirf user ka chhota sa hissa dikhata hai, poore database ka structure nahi batata."],
        ["Logical level", "Sahi! Logical (Conceptual) level batata hai database me KYA data hai: kaun si tables, kaun se columns, unke data types aur tables ke beech relationships."],
        ["None of these", "Galat, kyunki sahi answer (Logical level) options me hai."]
      ], a: 3,
      tip: "Logical = KYA (what). Physical = KAISE (how). View = user ko KITNA dikhe." },

    { id: "s1q04", topic: "Schema", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (SQL)",
      q: "Which category of SQL commands is used to define or change the schema (structure) of a database, for example CREATE and ALTER?",
      o: [
        ["DML", "Galat. DML (Data Manipulation Language) table ke andar ke DATA ko badalta hai: INSERT, UPDATE, DELETE. Structure nahi badalta."],
        ["DDL", "Sahi! DDL = Data Definition Language. CREATE, ALTER, DROP, TRUNCATE jaise commands table/database ka structure (schema) banate ya badalte hain."],
        ["DCL", "Galat. DCL (Data Control Language) permissions dene/lene ke liye hai: GRANT aur REVOKE."],
        ["TCL", "Galat. TCL (Transaction Control Language) transactions sambhalta hai: COMMIT, ROLLBACK, SAVEPOINT."],
        ["DQL", "Galat. DQL (Data Query Language) sirf data padhne ke liye hai: SELECT. Isse structure nahi badalta."]
      ], a: 1,
      tip: "DDL: D for Definition → structure. DML: M for Manipulation → data. DCL: C for Control → permission." },

    { id: "s1q05", topic: "Schema", lvl: "PO", src: "BankersAdda 2025 RRB Capsule (Schema vs Instance)",
      q: "Which of the following statements about schema and instance is correct?",
      o: [
        ["The schema changes frequently, while the instance rarely changes", "Galat, yeh ulta hai. Schema (design) bahut kam badalta hai, jabki instance (data) roz badalta hai."],
        ["The instance changes frequently, while the schema rarely changes", "Sahi! Har INSERT/UPDATE/DELETE se instance badal jata hai, lekin schema (tables ka design) tabhi badalta hai jab koi structure change kare."],
        ["Both schema and instance never change", "Galat. Data to roz add/delete hota hai, isliye instance badalta hi rehta hai."],
        ["Schema and instance mean the same thing", "Galat. Schema = structure/design, Instance = us structure me pada actual data. Dono alag hain."],
        ["The schema stores the actual data of the database", "Galat. Actual data instance me hota hai. Schema sirf batata hai ki data kis form me rakha jayega."]
      ], a: 1 },

    /* ---------- Batch 2: Primary key & relational basics ---------- */
    { id: "s1q06", topic: "Primary Key", lvl: "Clerk", src: "RRB PYQ (Guidely Q83), ambiguity fixed",
      q: "Which key is chosen as the main identifier of a table, must be unique for every record and cannot contain NULL values?",
      o: [
        ["Foreign key", "Galat. Foreign key doosri table ki primary key ko refer karti hai. Isme duplicate aur NULL dono ho sakte hain."],
        ["Unique key", "Galat. Unique key bhi duplicate rokti hai, LEKIN usme NULL value allowed hoti hai. Question me 'NULL nahi ho sakta' bola hai, yeh Primary key ki pehchaan hai."],
        ["Primary key", "Sahi! Primary key har record (row) ko uniquely pehchanti hai: duplicate nahi hone deti aur NULL (khali) bhi nahi. Ek table me sirf ek primary key hoti hai."],
        ["Alternate key", "Galat. Alternate key woh candidate key hai jise primary key NAHI chuna gaya. Woh table ka main identifier nahi hoti."],
        ["None of these", "Galat, kyunki sahi answer (Primary key) options me hai."]
      ], a: 2,
      tip: "Primary key = Unique + NOT NULL. Jaise bank Account Number: na repeat hota hai, na khali hota hai." },

    { id: "s1q07", topic: "Relational Basics", lvl: "Clerk", src: "RRB PYQ (Guidely Q82)",
      q: "The characteristics (properties) of an entity are called its ________.",
      o: [
        ["Attributes", "Sahi! Entity ki properties ko attributes kehte hain. Jaise Student entity ke attributes: Roll_No, Name, Age. Table me yeh columns bante hain."],
        ["Relationship", "Galat. Relationship do entities ke beech ka connection hai, jaise Student 'enrolls in' Course."],
        ["Entity set", "Galat. Entity set = ek hi type ki saari entities ka group, jaise saare students. Yeh properties nahi hain."],
        ["Information", "Galat. Information processed data hota hai. Entity ki properties ka technical naam attributes hai."],
        ["None of these", "Galat, kyunki sahi answer (Attributes) options me hai."]
      ], a: 0,
      tip: "Entity = cheez (Student). Attribute = us cheez ki khasiyat (Name, Age)." },

    { id: "s1q08", topic: "Relational Basics", lvl: "Clerk", src: "RRB PYQ (Guidely Q86)",
      q: "The set of all possible values that an attribute can take is called its ______.",
      o: [
        ["Tuple", "Galat. Tuple = table ki ek row (ek record)."],
        ["Attribute", "Galat. Attribute = column ka naam/property (jaise Age). Uski possible values ke set ko Domain kehte hain."],
        ["Degree", "Galat. Degree = table me kitne columns (attributes) hain, woh sankhya."],
        ["Domain", "Sahi! Domain = kisi attribute ki allowed values ka set. Jaise Gender ka domain {Male, Female, Other}, ya Age ka domain 18 se 60."],
        ["None of these", "Galat, kyunki sahi answer (Domain) options me hai."]
      ], a: 3,
      tip: "Row = Tuple. Column = Attribute. Columns ki ginti = Degree. Rows ki ginti = Cardinality. Allowed values = Domain." },

    { id: "s1q09", topic: "Relational Basics", lvl: "Clerk", src: "RRB PYQ (Guidely Q7), options upgraded",
      q: "What is the term for unnecessary repetition (duplication) of the same data in a database?",
      o: [
        ["Redundancy", "Sahi! Ek hi data ko baar-baar alag jagah store karna Data Redundancy hai. Isse space waste hota hai aur data mismatch (inconsistency) ho sakta hai."],
        ["Integrity", "Galat. Integrity ka matlab hai data sahi aur bharosemand (accurate) rehna. Yeh repetition nahi hai."],
        ["Consistency", "Galat. Consistency = har jagah data ek jaisa aur sahi rehna. Redundancy badhne se consistency kharab ho sakti hai."],
        ["Normalization", "Galat. Normalization woh process hai jo redundancy KAM karta hai (badi table ko chhoti tables me todkar). Yeh repetition ka naam nahi, uska ilaaj hai."],
        ["Atomicity", "Galat. Atomicity transaction ki property hai: 'ya to poora kaam ho, ya bilkul nahi'."]
      ], a: 0 },

    { id: "s1q10", topic: "Relational Basics", lvl: "Clerk", src: "RRB PYQ (Guidely Q85)", fixed: true,
      q: "Dr. E.F. Codd, the father of the relational model, gave ______ rules that a database must follow to be called a true RDBMS.",
      o: [
        ["9", "Galat. Codd ke rules 9 nahi, 12 hain."],
        ["10", "Galat. Codd ke rules 10 nahi, 12 hain."],
        ["12", "Sahi! Inhe 'Codd's 12 Rules' kehte hain. (Numbering Rule 0 se shuru hoti hai, par naam aur exam ka answer hamesha 12 hai.)"],
        ["14", "Galat. Codd ke rules 14 nahi, 12 hain."],
        ["16", "Galat. Codd ke rules 16 nahi, 12 hain."]
      ], a: 2,
      tip: "E.F. Codd = Father of Relational Database. Codd → 12 rules (jaise saal ke 12 mahine)." },

    /* ---------- Batch 3: Foreign key & referential integrity ---------- */
    { id: "s1q11", topic: "Foreign Key", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule",
      q: "A primary key of one table that appears as a field in another table, to link the two tables, is called a ______.",
      o: [
        ["Candidate key", "Galat. Candidate key woh column(s) hain jo apni hi table ke records ko uniquely pehchan sakte hain. Yeh doosri table se link nahi karti."],
        ["Foreign key", "Sahi! Foreign key ek table ko doosri table se jodti hai. Jaise ORDERS table me Customer_ID, jo CUSTOMERS table ki primary key hai."],
        ["Super key", "Galat. Super key = koi bhi column set jo record ko uniquely pehchane (zaroorat se zyada columns bhi ho sakte hain). Iska linking se lena-dena nahi."],
        ["Composite key", "Galat. Composite key = do ya zyada columns ko milakar bani key. Yeh linking ke baare me nahi hai."],
        ["Alternate key", "Galat. Alternate key = woh candidate key jo primary key nahi chuni gayi."]
      ], a: 1,
      tip: "Foreign = 'bahar se aayi' key: doosri table ki primary key jo is table me baithi hai." },

    { id: "s1q12", topic: "Foreign Key", lvl: "PO", src: "Testbook (adapted to 5 options)",
      q: "A ______ is a key specified in a referential integrity constraint, whose values depend on a primary or unique key (parent key) of another table.",
      o: [
        ["Unique key", "Galat. Unique key apni hi table me duplicate rokti hai. Yeh kisi doosri table par depend nahi karti."],
        ["Secondary key", "Galat. Secondary key mostly searching/indexing ke liye use hoti hai, referential integrity ke liye nahi."],
        ["Foreign key", "Sahi! Foreign key ki value tabhi valid hai jab woh parent table ki primary/unique key me maujood ho. Isi rule ko referential integrity kehte hain."],
        ["Primary key", "Galat. Primary key khud 'parent key' hoti hai. Jo key us par depend karti hai woh foreign key hai."],
        ["None of these", "Galat, kyunki sahi answer (Foreign key) options me hai."]
      ], a: 2 },

    { id: "s1q13", topic: "Foreign Key", lvl: "PO", src: "Testbook (concept)",
      q: "The rule that every foreign key value must either match an existing primary key value in the referenced table or be NULL is called ______.",
      o: [
        ["Entity integrity", "Galat. Entity integrity ka rule hai ki PRIMARY key NULL nahi ho sakti. Yeh foreign key matching ka rule nahi."],
        ["Referential integrity", "Sahi! Referential integrity = foreign key kisi aise record ko 'refer' nahi kar sakti jo exist hi na kare. Isse 'orphan' (bina parent ke) records nahi bante."],
        ["Domain integrity", "Galat. Domain integrity batati hai ki column me sirf allowed type/range ki values aayen (jaise Age me text nahi)."],
        ["Data redundancy", "Galat. Redundancy = data ka bekaar repeat hona. Yeh koi rule nahi, ek problem hai."],
        ["Data independence", "Galat. Data independence = ek level ka schema badlo to upar wale level par asar na pade."]
      ], a: 1,
      tip: "Referential = refer karna. Jisko refer kar rahe ho, woh exist karna chahiye." },

    { id: "s1q14", topic: "Foreign Key", lvl: "PO", src: "Testbook (concept)",
      q: "Which option on a FOREIGN KEY automatically deletes the matching rows in the child table when a row in the parent table is deleted?",
      o: [
        ["ON DELETE CASCADE", "Sahi! CASCADE = chain reaction. Parent row delete hui to uske saare child rows bhi apne aap delete ho jate hain, taaki koi orphan record na bache."],
        ["ON DELETE SET NULL", "Galat. ON DELETE SET NULL me child rows delete NAHI hoti, bas unki foreign key value NULL (khali) ho jati hai."],
        ["DROP TABLE", "Galat. DROP TABLE poori table ko structure samet mita deta hai. Yeh foreign key ka option nahi, ek DDL command hai."],
        ["TRUNCATE TABLE", "Galat. TRUNCATE table ke SAARE rows hata deta hai (structure bachta hai). Yeh sirf matching child rows nahi hatata."],
        ["ROLLBACK", "Galat. ROLLBACK transaction ke uncommitted changes ko undo karta hai. Yeh kuch delete nahi karta."]
      ], a: 0 },

    { id: "s1q15", topic: "Foreign Key", lvl: "PO", src: "Testbook (adapted), PO stretch",
      q: "Table R2 has a foreign key that refers to the primary key of table R1. Which of these operations may violate referential integrity?\nI. Insert into R1\nII. Insert into R2\nIII. Delete from R1\nIV. Delete from R2",
      o: [
        ["Only I and II", "Galat. Insert into R1 (parent) se koi problem nahi. Naya parent aane se kisi child ka link nahi tootta."],
        ["Only II and III", "Sahi! II: R2 (child) me aisi foreign key daalo jo R1 me hai hi nahi → violation. III: R1 (parent) se woh row delete karo jise R2 refer kar raha hai → child orphan ban jata hai → violation."],
        ["Only I and IV", "Galat. Parent me insert (I) aur child se delete (IV) dono safe hain. Inse koi link nahi tootta."],
        ["Only III and IV", "Galat. III sahi hai, lekin IV (child se delete) safe hai. Child hatane se parent par koi asar nahi."],
        ["All of these", "Galat. Sirf II aur III khatarnak hain. Parent me insert aur child se delete safe operations hain."]
      ], a: 1,
      tip: "Yaad rakho: CHILD me INSERT aur PARENT se DELETE = khatra." },

    /* ---------- Batch 4: Caching & memory hierarchy ---------- */
    { id: "s1q16", topic: "Caching & Memory", lvl: "Clerk", src: "PracticeMock 2026 (RRB Clerk Mains)",
      q: "Which high-speed memory acts as a temporary buffer between the CPU and the main memory (RAM) to speed up processing?",
      o: [
        ["Virtual memory", "Galat. Virtual memory hard disk ka ek hissa hai jise RAM ki tarah use kiya jata hai jab RAM kam pad jaye. Yeh RAM se bhi slow hai."],
        ["Cache memory", "Sahi! Cache memory CPU aur RAM ke beech baithi bahut fast memory hai. Baar-baar use hone wala data/instructions isme rakhe jate hain, taaki CPU ko RAM tak na jana pade."],
        ["ROM", "Galat. ROM (Read Only Memory) me computer start karne ke permanent instructions (BIOS) hote hain. Yeh temporary buffer nahi hai."],
        ["Secondary storage", "Galat. Secondary storage (hard disk, SSD) data ko permanently rakhta hai aur RAM se bahut slow hota hai."],
        ["Flash drive", "Galat. Flash drive (pen drive) ek portable storage device hai, permanent storage ke liye. Speed badhane ke liye nahi."]
      ], a: 1,
      tip: "Cache = CPU ki jeb (pocket): jo cheez baar-baar chahiye, jeb me rakh lo." },

    { id: "s1q17", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ (Guidely Q34)",
      q: "Which of the following is a non-volatile memory?",
      o: [
        ["RAM", "Galat. RAM volatile hai: power jaate hi uska data mit jata hai."],
        ["ROM", "Sahi! ROM non-volatile hai: power band hone par bhi data bana rehta hai. Isliye BIOS jaise startup instructions ROM me rakhe jate hain."],
        ["Cache memory", "Galat. Cache memory SRAM se bani hoti hai, jo volatile hai. Power off = data gone."],
        ["Registers", "Galat. Registers CPU ke andar ki sabse fast memory hai, par volatile hai."],
        ["DRAM", "Galat. DRAM (Dynamic RAM) bhi RAM ka type hai. Volatile hai aur use baar-baar refresh karna padta hai."]
      ], a: 1,
      tip: "Volatile = 'udne wala' (power gaya, data gaya). Non-volatile: ROM, hard disk, pen drive, SSD." },

    { id: "s1q18", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ (Guidely Q26)",
      q: "SRAM keeps its data as long as power is supplied and does not need to be refreshed periodically. What does 'S' stand for in SRAM?",
      o: [
        ["Stagnant", "Galat. 'Stagnant' (ruka hua pani jaisa) koi technical term nahi hai. Sahi shabd Static hai."],
        ["Storage", "Galat. RAM khud storage hai. SRAM me 'S' ka matlab Static hai."],
        ["Simple", "Galat. SRAM simple nahi, balki DRAM se zyada complex (har bit ke liye zyada transistors) hota hai."],
        ["Static", "Sahi! SRAM = Static RAM. 'Static' kyunki data tab tak tika rehta hai jab tak power hai, refresh ki zaroorat nahi. Yeh fast aur mehenga hota hai, isliye cache me use hota hai."],
        ["None of these", "Galat, kyunki sahi answer (Static) options me hai."]
      ], a: 3,
      tip: "SRAM = Static = refresh nahi chahiye = Cache. DRAM = Dynamic = baar-baar refresh = main RAM." },

    { id: "s1q19", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ (Guidely Q5), adapted",
      q: "What is the 'access time' of a memory?",
      o: [
        ["The time taken by the memory to store or retrieve a piece of data", "Sahi! Access time = CPU ne data maanga aur memory ne de diya (ya save kar liya), is beech ka samay. Jitna kam access time, utni fast memory."],
        ["The number marked on all memory chips", "Galat. Chip par likhe number model/capacity batate hain. Access time ek samay (time) hai, number label nahi."],
        ["The clock speed of the memory", "Galat. Clock speed batati hai ki memory ek second me kitne cycles chalti hai. Yeh access time ki definition nahi hai."],
        ["The time for which the CPU stays switched on", "Galat. Computer kitni der on raha, usse access time ka koi lena-dena nahi."],
        ["None of these", "Galat, kyunki sahi definition options me hai."]
      ], a: 0 },

    { id: "s1q20", topic: "Caching & Memory", lvl: "PO", src: "Testbook (Computer Awareness)",
      q: "When the data requested by the CPU is found in the cache memory, it is called a ______.",
      o: [
        ["Cache miss", "Galat. Cache miss ulta hai: data cache me NAHI mila, ab RAM se laana padega (slow)."],
        ["Cache hit", "Sahi! Cache hit = CPU ne data maanga aur cache me mil gaya. Jitne zyada hits, utna fast computer."],
        ["Page fault", "Galat. Page fault tab hota hai jab zaroori page RAM me nahi milta aur hard disk (virtual memory) se laana padta hai."],
        ["Cache flush", "Galat. Cache flush = cache ko khaali karna ya uska data RAM me likh dena. Yeh data milna nahi hai."],
        ["Buffer overflow", "Galat. Buffer overflow = buffer me uski capacity se zyada data bhar dena. Yeh ek error/security bug hai."]
      ], a: 1,
      tip: "Hit = mil gaya (fast). Miss = nahi mila (slow)." },

    /* ---------- Batch 5: Metadata & data dictionary + buffering ---------- */
    { id: "s1q21", topic: "Metadata", lvl: "Clerk", src: "KVK Library MCQ (adapted)",
      q: "Data about data is called ______.",
      o: [
        ["Data redundancy", "Galat. Redundancy = data ka bekaar repeat hona."],
        ["Metadata", "Sahi! Metadata = 'data ke baare me data'. Jaise ek photo ka metadata: size, date, camera ka naam. Database me: column ka naam, data type, size."],
        ["Database", "Galat. Database = organised data ka collection. 'Data about data' iski definition nahi."],
        ["Instance", "Galat. Instance = kisi ek time par database me pada actual data."],
        ["Information", "Galat. Information = processed, meaningful data, data ke baare me data nahi."]
      ], a: 1,
      tip: "Meta = 'about'. Metadata = data ka bio-data." },

    { id: "s1q22", topic: "Metadata", lvl: "Clerk", src: "Testbook (adapted to 5 options)",
      q: "Which of the following is commonly used as a synonym for metadata in DBMS?",
      o: [
        ["Data dictionary", "Sahi! Data Dictionary me saara metadata rakha jata hai (table names, columns, data types, keys), isliye exam me ise metadata ka synonym maana jata hai."],
        ["Database instance", "Galat. Instance actual data hai, data ke baare me data nahi."],
        ["Database schema", "Galat. Schema database ka design hai. Schema ki details Data Dictionary me store hoti hain, lekin 'metadata ka synonym' wala standard answer Data Dictionary hai."],
        ["Data constraint", "Galat. Constraint ek rule hai (jaise NOT NULL, UNIQUE). Rules ki jaankari metadata me hoti hai, par constraint khud metadata ka synonym nahi."],
        ["None of these", "Galat, kyunki sahi answer (Data dictionary) options me hai."]
      ], a: 0 },

    { id: "s1q23", topic: "Metadata", lvl: "PO", src: "Testbook (adapted)",
      q: "Which part of a DBMS is the central store of table definitions, column data types and user access privileges?",
      o: [
        ["Log file", "Galat. Log file me transactions ka record hota hai (kisne kab kya change kiya), recovery ke liye. Table definitions nahi."],
        ["Buffer manager", "Galat. Buffer Manager disk aur main memory ke beech data laane-le jaane ka kaam karta hai."],
        ["Data file", "Galat. Data files me actual records (data) rakhe jate hain, unka description nahi."],
        ["Data dictionary", "Sahi! Data Dictionary (System Catalog) DBMS ki 'register book' hai: kaun si table, kaun se column, kaun sa data type, kis user ko kya permission."],
        ["None of these", "Galat, kyunki sahi answer (Data dictionary) options me hai."]
      ], a: 3 },

    { id: "s1q24", topic: "Metadata", lvl: "PO", src: "Testbook (notes)",
      q: "The Data Dictionary of a DBMS is also known as the ______.",
      o: [
        ["System catalog", "Sahi! Data Dictionary ko System Catalog (ya sirf catalog) bhi kehte hain. DBMS ise khud automatically maintain karta hai."],
        ["Data warehouse", "Galat. Data Warehouse bahut saare sources ka purana data analysis ke liye ek jagah jama karne wala bada system hai."],
        ["Data mart", "Galat. Data Mart = data warehouse ka chhota hissa, kisi ek department (jaise Sales) ke liye."],
        ["Transaction log", "Galat. Transaction log changes ki history rakhta hai, metadata nahi."],
        ["Cache memory", "Galat. Cache CPU ke paas ki fast hardware memory hai, DBMS ka catalog nahi."]
      ], a: 0 },

    { id: "s1q25", topic: "Buffering", lvl: "PO", src: "Testbook (Storage Manager notes)",
      q: "In a DBMS, which component of the Storage Manager brings data from the disk into main memory and decides what to keep there?",
      o: [
        ["Buffer manager", "Sahi! Buffer Manager disk se data uthakar main memory (buffer) me laata hai aur decide karta hai ki kaun sa data memory me rakhna hai. Yeh Storage Manager ka hissa hai."],
        ["Data dictionary", "Galat. Data Dictionary sirf metadata (table definitions) store karti hai. Data ko memory me laana uska kaam nahi."],
        ["DDL interpreter", "Galat. DDL Interpreter CREATE/ALTER jaise commands padhkar unki definitions Data Dictionary me record karta hai."],
        ["Transaction log", "Galat. Transaction log changes ka record rakhta hai (recovery ke liye). Data ko memory me nahi laata."],
        ["Primary key", "Galat. Primary key ek column/rule hai jo record pehchanta hai, DBMS ka koi software component nahi."]
      ], a: 0 },

    /* ---------- Batch 6: Hierarchy in DB + buffering ---------- */
    { id: "s1q26", topic: "Hierarchy in DB", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (DB models)",
      q: "In which database model is data organised in a tree-like structure of parent-child records?",
      o: [
        ["Relational model", "Galat. Relational model data ko tables (rows-columns) me rakhta hai, tree me nahi."],
        ["Network model", "Galat. Network model graph jaisa hota hai jisme ek child ke kai parents ho sakte hain. Yeh pure tree nahi hai."],
        ["Hierarchical model", "Sahi! Hierarchical model ulte ped (tree) jaisa hota hai: upar ek root, neeche branches. Har child ka sirf ek parent hota hai. Jaise company ka org chart."],
        ["Object-oriented model", "Galat. Object-oriented model data ko objects (data + methods) ke roop me rakhta hai, jaise Java/C++ me."],
        ["None of these", "Galat, kyunki sahi answer (Hierarchical model) options me hai."]
      ], a: 2,
      tip: "Hierarchical = family tree, ya folder ke andar sub-folder." },

    { id: "s1q27", topic: "Hierarchy in DB", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (concept)",
      q: "In the hierarchical database model, each child record can have ______.",
      o: [
        ["Only one parent", "Sahi! Hierarchical model me har child ka sirf EK parent hota hai (one-to-many). Ek parent ke kai children ho sakte hain."],
        ["Many parents", "Galat. Kai parents wali facility Network model me hoti hai, hierarchical me nahi."],
        ["No parent at all", "Galat. Sirf top wale root record ka koi parent nahi hota. Baaki har child ka ek parent hota hai."],
        ["Exactly two parents", "Galat. 'Exactly two parents' jaisa koi rule kisi standard model me nahi hai."],
        ["None of these", "Galat, kyunki sahi answer (Only one parent) options me hai."]
      ], a: 0 },

    { id: "s1q28", topic: "Hierarchy in DB", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (DB models)",
      q: "Which database model stores data in the form of tables (rows and columns) called relations?",
      o: [
        ["Hierarchical model", "Galat. Hierarchical model tree (parent-child) structure use karta hai, tables nahi."],
        ["Network model", "Galat. Network model records ko graph ki tarah links se jodta hai, tables me nahi rakhta."],
        ["Relational model", "Sahi! Relational model me data tables me hota hai, aur har table ko 'relation' kehte hain. MS Access, MySQL, Oracle isi model par chalte hain."],
        ["Object-oriented model", "Galat. Object-oriented model data ko objects ke roop me rakhta hai, tables me nahi."],
        ["None of these", "Galat, kyunki sahi answer (Relational model) options me hai."]
      ], a: 2,
      tip: "4 database models: Hierarchical (tree), Network (graph), Relational (table), Object-oriented (objects)." },

    { id: "s1q29", topic: "Hierarchy in DB", lvl: "PO", src: "RRB PYQ pattern (Guidely) + BankersAdda Capsule",
      q: "In the three-level (ANSI/SPARC) architecture of DBMS, which level is closest to the users and shows each user only the part of the database they need?",
      o: [
        ["External (view) level", "Sahi! External (View) level sabse upar hai. Har user ko sirf uske kaam ka data dikhta hai, jaise bank cashier ko account balance dikhta hai par employees ki salary nahi."],
        ["Conceptual level", "Galat. Conceptual (Logical) level beech ka level hai. Yeh poore database ka structure batata hai, kisi ek user ka view nahi."],
        ["Internal level", "Galat. Internal level sabse neeche hai, disk par storage ki details. Yeh user se sabse door hai."],
        ["Physical level", "Galat. Physical level = Internal level, sabse neeche. User se sabse door."],
        ["Storage level", "Galat. 'Storage level' naam ka koi alag level ANSI/SPARC architecture me nahi hai."]
      ], a: 0 },

    { id: "s1q30", topic: "Buffering", lvl: "Clerk", src: "PracticeMock 2026 (OS & Buffering, concept)",
      q: "A ______ is a temporary storage area that holds data while it is being transferred between two devices that work at different speeds, for example from computer to printer.",
      o: [
        ["Buffer", "Sahi! Buffer ek temporary 'waiting area' hai. Computer fast hai, printer slow. Computer data buffer me daal kar aage badh jata hai, printer apni speed se buffer se padhta rehta hai."],
        ["ROM", "Galat. ROM me permanent startup instructions hote hain. Usme likha nahi ja sakta, transfer ke liye use nahi hota."],
        ["Hard disk", "Galat. Hard disk permanent storage hai, devices ke beech temporary transfer area nahi."],
        ["Register", "Galat. Register CPU ke andar ki tiny memory hai jo CPU ki chal rahi calculation ka data rakhti hai."],
        ["BIOS", "Galat. BIOS ek program hai (ROM me) jo computer start karta hai. Yeh memory area nahi."]
      ], a: 0,
      tip: "Buffer = railway station ka waiting room: data thodi der rukta hai, phir aage jaata hai." },

    /* ---------- Batch 7: Transactions, SQL & ACID ---------- */
    { id: "s1q31", topic: "SQL & Transactions", lvl: "Clerk", src: "RRB PYQ (Guidely Q41)",
      q: "What is the effect of the ROLLBACK command in a transaction?",
      o: [
        ["It undoes all changes made to the database by the transaction", "Sahi! ROLLBACK current transaction ke saare (abhi tak COMMIT na hue) changes undo kar deta hai. Database wapas transaction shuru hone se pehle wali state me aa jata hai."],
        ["It undoes only the effect of the last UPDATE command", "Galat. ROLLBACK sirf aakhri command nahi, poore transaction ke saare uncommitted changes undo karta hai."],
        ["It restores the database to its state at the end of the previous day", "Galat. Pichhle din tak wapas jaana backup/restore ka kaam hai, ROLLBACK ka nahi."],
        ["It makes sure that all changes to the database are saved permanently", "Galat. Yeh COMMIT ka kaam hai: changes ko permanent karna. ROLLBACK iska ulta hai."],
        ["None of these", "Galat, kyunki sahi answer options me hai."]
      ], a: 0,
      tip: "COMMIT = Save. ROLLBACK = Undo (Ctrl+Z)." },

    { id: "s1q32", topic: "SQL & Transactions", lvl: "Clerk", src: "PracticeMock 2026 (PO & Clerk)",
      q: "In DBMS, what does the acronym SQL stand for?",
      o: [
        ["Sequential Query Language", "Galat. 'Sequential' (kram se) galat word hai. Sahi hai 'Structured'."],
        ["Structured Query Language", "Sahi! SQL = Structured Query Language: database se data nikalne, daalne aur badalne ki standard language."],
        ["Server Query Logic", "Galat. SQL me 'S' = Structured (Server nahi) aur 'L' = Language (Logic nahi)."],
        ["System Quick Language", "Galat. Yeh banaya hua naam hai. SQL = Structured Query Language."],
        ["Standard Question Logic", "Galat. 'Q' = Query aur 'L' = Language. Standard/Question/Logic teeno galat hain."]
      ], a: 1 },

    { id: "s1q33", topic: "SQL & Transactions", lvl: "Clerk", src: "BankersAdda 2024 memory-based (Q42)",
      q: "What is the primary purpose of Microsoft Access?",
      o: [
        ["Word processing", "Galat. Word processing (letter, document likhna) MS Word ka kaam hai."],
        ["Spreadsheet creation", "Galat. Spreadsheet (rows-columns me calculation) MS Excel ka kaam hai."],
        ["Database management", "Sahi! MS Access ek DBMS hai: tables, queries, forms aur reports banakar data manage karne ke liye."],
        ["Graphic design", "Galat. Graphic design ke liye Photoshop/Paint/Publisher jaise software hote hain."],
        ["Email management", "Galat. Email manage karna MS Outlook ka kaam hai."]
      ], a: 2,
      tip: "Access ke 4 main objects: Table, Query, Form, Report." },

    { id: "s1q34", topic: "SQL & Transactions", lvl: "Clerk", src: "Standard DBMS concept (TCL)",
      q: "Which SQL command permanently saves all the changes made by the current transaction?",
      o: [
        ["COMMIT", "Sahi! COMMIT transaction ke saare changes ko permanent (save) kar deta hai. COMMIT ke baad ROLLBACK se woh changes wapas nahi aate."],
        ["ROLLBACK", "Galat. ROLLBACK changes ko save nahi, UNDO karta hai."],
        ["SAVEPOINT", "Galat. SAVEPOINT transaction ke beech ek 'checkpoint' banata hai jahan tak baad me rollback kar sakte ho. Yeh permanent save nahi karta."],
        ["GRANT", "Galat. GRANT (DCL command) kisi user ko permission deta hai."],
        ["DELETE", "Galat. DELETE (DML) table se rows hatata hai. Save karne se iska koi lena-dena nahi."]
      ], a: 0 },

    { id: "s1q35", topic: "SQL & Transactions", lvl: "PO", src: "Standard DBMS concept (ACID is not in the 2025 RRB capsule)",
      q: "In the ACID properties of a database transaction, what does 'A' stand for?",
      o: [
        ["Accuracy", "Galat. Accuracy ACID ka hissa nahi hai."],
        ["Atomicity", "Sahi! A = Atomicity = 'ya to poora, ya kuch nahi'. Jaise bank transfer: ek account se paise kate to doosre me jama bhi hone chahiye. Beech me fail hua to dono undo."],
        ["Availability", "Galat. Availability (system hamesha chalu rahe) ACID me nahi aata."],
        ["Authorization", "Galat. Authorization = kis user ko kya karne ki permission hai. Yeh security ka concept hai, ACID ka nahi."],
        ["Authentication", "Galat. Authentication = user ki pehchaan verify karna (password, OTP). ACID ka hissa nahi."]
      ], a: 1,
      tip: "ACID = Atomicity, Consistency, Isolation, Durability." },

    /* ---------- Batch 8: High-yield mix ---------- */
    { id: "s1q36", topic: "Schema", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (SQL)",
      q: "Which of the following is a DDL (Data Definition Language) command?",
      o: [
        ["SELECT", "Galat. SELECT sirf data padhta hai (DQL/DML)."],
        ["INSERT", "Galat. INSERT table me nayi row daalta hai. Yeh DML hai."],
        ["CREATE", "Sahi! CREATE nayi table/database ka structure banata hai, isliye DDL command hai. Baaki DDL: ALTER, DROP, TRUNCATE, RENAME."],
        ["UPDATE", "Galat. UPDATE maujooda data badalta hai. Yeh DML hai."],
        ["GRANT", "Galat. GRANT permission deta hai. Yeh DCL hai."]
      ], a: 2 },

    { id: "s1q37", topic: "Caching & Memory", lvl: "Clerk", src: "RRB PYQ pattern (access-time questions)",
      q: "Among the following, which memory has the fastest access time?",
      o: [
        ["Hard disk", "Galat. Hard disk mechanical (ghoomti disk) hai, inme sabse slow me se ek."],
        ["RAM", "Galat. RAM fast hai, lekin Cache usse bhi fast hai."],
        ["Cache memory", "Sahi! Diye gaye options me Cache sabse fast hai. Poori list: Registers > Cache > RAM > SSD > Hard disk > CD/DVD."],
        ["SSD", "Galat. SSD hard disk se fast hai, par RAM aur Cache se kaafi slow."],
        ["Optical disc (CD/DVD)", "Galat. CD/DVD sabse slow memories me se hai."]
      ], a: 2 },

    { id: "s1q38", topic: "Indexing", lvl: "Clerk", src: "Testbook (notes, basic)",
      q: "In a database, an index is mainly used to ______.",
      o: [
        ["speed up searching and retrieval of data", "Sahi! Index ki madad se DBMS poori table padhe bina seedha required record tak pahunch jata hai, jaise book ke peeche ka index."],
        ["permanently remove duplicate records", "Galat. Index data delete nahi karta."],
        ["take a backup of the database", "Galat. Backup alag process hai. Index sirf searching fast karta hai."],
        ["encrypt the data for security", "Galat. Encryption data ko secret code me badalta hai. Index ka kaam yeh nahi."],
        ["link two tables together", "Galat. Do tables ko jodna foreign key ka kaam hai, index ka nahi."]
      ], a: 0 },

    { id: "s1q39", topic: "Indexing", lvl: "PO", src: "Testbook (Secondary key notes)",
      q: "A key that is used mainly for indexing and searching data, and not for uniquely identifying records, is called a ______.",
      o: [
        ["Primary key", "Galat. Primary key ka main kaam har record ko uniquely pehchanna hai."],
        ["Foreign key", "Galat. Foreign key tables ko jodti hai (referential integrity)."],
        ["Secondary key", "Sahi! Secondary key (jaise Customer Name ya City) se searching/indexing hoti hai. Yeh unique honi zaroori nahi: kai customers ka naam 'Ravi' ho sakta hai."],
        ["Candidate key", "Galat. Candidate key woh hai jo record ko uniquely pehchan sake. Question me 'unique nahi' wali key puchhi hai."],
        ["Composite key", "Galat. Composite key = do ya zyada columns ko milakar bani key. Iska matlab searching wali key nahi."]
      ], a: 2 },

    { id: "s1q40", topic: "SQL & Transactions", lvl: "Clerk", src: "BankersAdda 2025 RRB Capsule (SQL constraints)",
      q: "Which SQL constraint ensures that a column cannot be left empty?",
      o: [
        ["UNIQUE", "Galat. UNIQUE duplicate values rokta hai, lekin NULL (khali) allow kar deta hai."],
        ["CHECK", "Galat. CHECK ek condition lagata hai, jaise Age >= 18. Khali rehne se rokna uska kaam nahi."],
        ["DEFAULT", "Galat. DEFAULT value na dene par ek pehle se tay value daal deta hai (jaise Country = 'India'). Yeh khali rehne se rokta nahi."],
        ["NOT NULL", "Sahi! NOT NULL ka matlab: is column me value daalna zaroori hai, khali (NULL) nahi chhod sakte."],
        ["FOREIGN KEY", "Galat. FOREIGN KEY doosri table se link banata hai. Khali hone se nahi rokta."]
      ], a: 3 }
  ]
});
