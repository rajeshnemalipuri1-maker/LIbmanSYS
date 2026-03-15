/* UniLibrary — Database (localStorage) */
const DB = (() => {
  const K={books:'ul_bk',students:'ul_st',librarians:'ul_lb',admins:'ul_ad',loans:'ul_ln',reservations:'ul_rv',settings:'ul_cfg',sess:'ul_s',v:'ul_v5'};
  const get=k=>JSON.parse(localStorage.getItem(k)||'[]');
  const set=(k,d)=>{localStorage.setItem(k,JSON.stringify(d));return d};
  const gO=k=>JSON.parse(localStorage.getItem(k)||'null');
  const sO=(k,d)=>{localStorage.setItem(k,JSON.stringify(d));return d};
  const uid=p=>p+Date.now().toString(36).slice(-5).toUpperCase();
  const td=()=>new Date().toISOString().slice(0,10);
  const addDays=(d,n)=>{const dt=new Date(d);dt.setDate(dt.getDate()+n);return dt.toISOString().slice(0,10)};

  // Book images from Unsplash
  const IMGS={
    'BK-001':'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?w=400&h=280&fit=crop',
    'BK-002':'https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=280&fit=crop',
    'BK-003':'https://images.unsplash.com/photo-1509228468518-4d2b20d07802?w=400&h=280&fit=crop',
    'BK-004':'https://images.unsplash.com/photo-1532012197267-da84d127e765?w=400&h=280&fit=crop',
    'BK-005':'https://images.unsplash.com/photo-1512820790803-83ca734da794?w=400&h=280&fit=crop',
    'BK-006':'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=400&h=280&fit=crop',
    'BK-007':'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?w=400&h=280&fit=crop',
    'BK-008':'https://images.unsplash.com/photo-1543002588-bfa74002ed7e?w=400&h=280&fit=crop',
    'BK-009':'https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?w=400&h=280&fit=crop',
    'BK-010':'https://images.unsplash.com/photo-1495640388908-05fa85288e61?w=400&h=280&fit=crop',
    'BK-011':'https://images.unsplash.com/photo-1635070041078-e363dbe005cb?w=400&h=280&fit=crop',
    'BK-012':'https://images.unsplash.com/photo-1589998059171-988d887df646?w=400&h=280&fit=crop',
    'BK-013':'https://images.unsplash.com/photo-1550399105-c4db5fb85c18?w=400&h=280&fit=crop',
    'BK-014':'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=280&fit=crop',
    'BK-015':'https://images.unsplash.com/photo-1516979187457-637abb4f9353?w=400&h=280&fit=crop',
    'BK-016':'https://images.unsplash.com/photo-1422207049116-cfaf69531072?w=400&h=280&fit=crop',
    'BK-017':'https://images.unsplash.com/photo-1461749280684-dccba630e2f6?w=400&h=280&fit=crop',
    'BK-018':'https://images.unsplash.com/photo-1509266272358-7701da638078?w=400&h=280&fit=crop',
    'BK-019':'https://images.unsplash.com/photo-1455390582262-044cdead277a?w=400&h=280&fit=crop',
    'BK-020':'https://images.unsplash.com/photo-1421986527537-888d998cdb74?w=400&h=280&fit=crop',
    'BK-021':'https://images.unsplash.com/photo-1497633762265-9d179a990aa6?w=400&h=280&fit=crop',
    'BK-022':'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=400&h=280&fit=crop',
    'BK-023':'https://images.unsplash.com/photo-1491841550275-ad7854e35ca6?w=400&h=280&fit=crop',
    'BK-024':'https://images.unsplash.com/photo-1478737270197-e2dc1b327e81?w=400&h=280&fit=crop',
    'BK-025':'https://images.unsplash.com/photo-1553729459-efe14ef6055d?w=400&h=280&fit=crop',
    'BK-026':'https://images.unsplash.com/photo-1507842217343-583bb2dfa81?w=400&h=280&fit=crop',
    'BK-027':'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=400&h=280&fit=crop',
    'BK-028':'https://images.unsplash.com/photo-1529148482759-b35b25c5f217?w=400&h=280&fit=crop',
    'BK-029':'https://images.unsplash.com/photo-1568667256549-094345857637?w=400&h=280&fit=crop',
    'BK-030':'https://images.unsplash.com/photo-1476275466078-4007374efbbe?w=400&h=280&fit=crop',
    'BK-031':'https://images.unsplash.com/photo-1545987796-200677ee1011?w=400&h=280&fit=crop',
    'BK-032':'https://images.unsplash.com/photo-1518770660439-4636190af475?w=400&h=280&fit=crop',
    'BK-033':'https://images.unsplash.com/photo-1567016376408-0226e4d0c1ea?w=400&h=280&fit=crop',
    'BK-034':'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400&h=280&fit=crop',
    'BK-035':'https://images.unsplash.com/photo-1505682634904-d7c8d95cdc50?w=400&h=280&fit=crop',
    'BK-036':'https://images.unsplash.com/photo-1434030216411-0b793f4b4173?w=400&h=280&fit=crop',
    'BK-037':'https://images.unsplash.com/photo-1488190211105-8b0e65b80b4e?w=400&h=280&fit=crop',
    'BK-038':'https://images.unsplash.com/photo-1512486130939-2c4f79935e4f?w=400&h=280&fit=crop',
    'BK-039':'https://images.unsplash.com/photo-1600267204026-85c3cc8e96cd?w=400&h=280&fit=crop',
    'BK-040':'https://images.unsplash.com/photo-1567016526105-22da7c13161a?w=400&h=280&fit=crop',
  };

  const BOOKS=[
    {id:'BK-001',title:'Clean Code',author:'Robert C. Martin',isbn:'978-0132350884',category:'Computer Science',shelf:'4A-12',copies:5,available:3,borrows:342,year:2008,desc:'A handbook of agile software craftsmanship. Learn to write clean, readable, maintainable code.',publisher:'Prentice Hall'},
    {id:'BK-002',title:'Atomic Habits',author:'James Clear',isbn:'978-0735211292',category:'Self Help',shelf:'2B-08',copies:8,available:0,borrows:289,year:2018,desc:'An easy and proven way to build good habits and break bad ones.',publisher:'Avery'},
    {id:'BK-003',title:'Introduction to Algorithms',author:'Thomas Cormen',isbn:'978-0262033848',category:'Computer Science',shelf:'12C-01',copies:12,available:7,borrows:256,year:2022,desc:'The definitive textbook for algorithms courses at universities worldwide.',publisher:'MIT Press'},
    {id:'BK-004',title:'Deep Learning',author:'Ian Goodfellow',isbn:'978-0262035613',category:'AI & ML',shelf:'7D-15',copies:3,available:0,borrows:198,year:2016,desc:'The definitive textbook on deep learning, covering all aspects of the field.',publisher:'MIT Press'},
    {id:'BK-005',title:'The Design of Everyday Things',author:'Don Norman',isbn:'978-0465050659',category:'Design',shelf:'3A-22',copies:6,available:4,borrows:176,year:2013,desc:'A powerful primer on how design serves as communication between object and user.',publisher:'Basic Books'},
    {id:'BK-006',title:'Design Patterns',author:'Gang of Four',isbn:'978-0201633610',category:'Computer Science',shelf:'5B-03',copies:4,available:0,borrows:234,year:1994,desc:'Reusable solutions to commonly occurring problems in software design.',publisher:'Addison-Wesley'},
    {id:'BK-007',title:'The Pragmatic Programmer',author:'Andrew Hunt',isbn:'978-0135957059',category:'Computer Science',shelf:'4A-15',copies:5,available:2,borrows:198,year:2019,desc:'From journeyman to master programmer — practical advice for software developers.',publisher:'Addison-Wesley'},
    {id:'BK-008',title:'Thinking, Fast and Slow',author:'Daniel Kahneman',isbn:'978-0374533557',category:'Psychology',shelf:'9E-07',copies:7,available:4,borrows:187,year:2011,desc:'Nobel laureate Kahneman reveals two systems that drive the way we think.',publisher:'Farrar, Straus and Giroux'},
    {id:'BK-009',title:'Sapiens',author:'Yuval Noah Harari',isbn:'978-0062316097',category:'History',shelf:'8F-11',copies:9,available:5,borrows:212,year:2015,desc:'A brief history of humankind from the Stone Age to the modern day.',publisher:'HarperCollins'},
    {id:'BK-010',title:'Zero to One',author:'Peter Thiel',isbn:'978-0804139021',category:'Business',shelf:'6C-04',copies:6,available:3,borrows:165,year:2014,desc:'Notes on startups, or how to build the future.',publisher:'Crown Business'},
    {id:'BK-011',title:'The Feynman Lectures on Physics',author:'Richard Feynman',isbn:'978-0465023820',category:'Science',shelf:'11G-02',copies:4,available:2,borrows:142,year:2011,desc:'Feynman\'s legendary three-volume set covering all of undergraduate physics.',publisher:'Basic Books'},
    {id:'BK-012',title:'Educated',author:'Tara Westover',isbn:'978-0399590504',category:'Literature',shelf:'1H-09',copies:5,available:3,borrows:133,year:2018,desc:'A memoir about a young woman who grows up in a survivalist family and goes on to earn a PhD from Cambridge.',publisher:'Random House'},
    {id:'BK-013',title:'Python Crash Course',author:'Eric Matthes',isbn:'978-1718502703',category:'Computer Science',shelf:'4B-06',copies:10,available:6,borrows:221,year:2023,desc:'A hands-on, project-based introduction to programming.',publisher:'No Starch Press'},
    {id:'BK-014',title:'Cracking the Coding Interview',author:'Gayle McDowell',isbn:'978-0984782857',category:'Computer Science',shelf:'4C-01',copies:8,available:2,borrows:268,year:2015,desc:'189 programming questions and solutions.',publisher:'CareerCup'},
    {id:'BK-015',title:'The Lean Startup',author:'Eric Ries',isbn:'978-0307887894',category:'Business',shelf:'6D-03',copies:5,available:4,borrows:134,year:2011,desc:'How today\'s entrepreneurs use continuous innovation to create radically successful businesses.',publisher:'Crown Business'},
    {id:'BK-016',title:'Dune',author:'Frank Herbert',isbn:'978-0441013593',category:'Literature',shelf:'1A-05',copies:6,available:3,borrows:145,year:1965,desc:'Set on the desert planet Arrakis, Dune is the story of the boy Paul Atreides.',publisher:'Ace Books'},
    {id:'BK-017',title:'Clean Architecture',author:'Robert C. Martin',isbn:'978-0134494166',category:'Computer Science',shelf:'4A-18',copies:4,available:2,borrows:176,year:2017,desc:'A craftsman\'s guide to software structure and design.',publisher:'Prentice Hall'},
    {id:'BK-018',title:'The 7 Habits of Highly Effective People',author:'Stephen Covey',isbn:'978-1982137274',category:'Self Help',shelf:'2C-11',copies:7,available:0,borrows:156,year:2020,desc:'Powerful lessons in personal change.',publisher:'Simon & Schuster'},
    {id:'BK-019',title:'Guns, Germs, and Steel',author:'Jared Diamond',isbn:'978-0393354324',category:'History',shelf:'8G-14',copies:4,available:2,borrows:112,year:1997,desc:'The fates of human societies.',publisher:'Norton'},
    {id:'BK-020',title:'The Art of War',author:'Sun Tzu',isbn:'978-1599869773',category:'History',shelf:'8A-01',copies:8,available:6,borrows:98,year:500,desc:'An ancient Chinese military treatise on strategy and tactics.',publisher:'Chiron Academic Press'},
    {id:'BK-021',title:'JavaScript: The Good Parts',author:'Douglas Crockford',isbn:'978-0596517748',category:'Computer Science',shelf:'4D-09',copies:6,available:4,borrows:187,year:2008,desc:'Unearthing the excellence in JavaScript.',publisher:"O'Reilly"},
    {id:'BK-022',title:'Structure and Interpretation',author:'Harold Abelson',isbn:'978-0262510875',category:'Computer Science',shelf:'4A-21',copies:5,available:3,borrows:134,year:1996,desc:'SICP — the classic MIT intro to programming and computation.',publisher:'MIT Press'},
    {id:'BK-023',title:'The Alchemist',author:'Paulo Coelho',isbn:'978-0062315007',category:'Literature',shelf:'1B-14',copies:9,available:7,borrows:201,year:1988,desc:'A fable about following your dream.',publisher:'HarperCollins'},
    {id:'BK-024',title:'Rich Dad Poor Dad',author:'Robert Kiyosaki',isbn:'978-1612680194',category:'Business',shelf:'6B-07',copies:7,available:4,borrows:178,year:1997,desc:'What the rich teach their kids about money that the poor and middle class do not.',publisher:'Plata Publishing'},
    {id:'BK-025',title:'Hooked',author:'Nir Eyal',isbn:'978-1591847786',category:'Business',shelf:'6E-02',copies:5,available:3,borrows:123,year:2014,desc:'How to build habit-forming products.',publisher:'Portfolio'},
    {id:'BK-026',title:'Database System Concepts',author:'Silberschatz, Korth',isbn:'978-0078022159',category:'Computer Science',shelf:'5A-10',copies:8,available:5,borrows:198,year:2019,desc:'Comprehensive introduction to the field of database systems.',publisher:'McGraw Hill'},
    {id:'BK-027',title:'Computer Networks',author:'Andrew Tanenbaum',isbn:'978-0132126953',category:'Computer Science',shelf:'5C-04',copies:6,available:3,borrows:167,year:2010,desc:'Tanenbaum\'s comprehensive guide to computer networking.',publisher:'Pearson'},
    {id:'BK-028',title:'Operating System Concepts',author:'Silberschatz et al.',isbn:'978-1119800361',category:'Computer Science',shelf:'5B-12',copies:7,available:4,borrows:189,year:2018,desc:'The "Dinosaur Book" — the definitive OS textbook.',publisher:'Wiley'},
    {id:'BK-029',title:'Discrete Mathematics',author:'Kenneth Rosen',isbn:'978-0073383095',category:'Mathematics',shelf:'10A-03',copies:10,available:7,borrows:145,year:2018,desc:'A complete introduction to discrete mathematics for computer science.',publisher:'McGraw Hill'},
    {id:'BK-030',title:'Linear Algebra',author:'Gilbert Strang',isbn:'978-1733146630',category:'Mathematics',shelf:'10B-05',copies:8,available:5,borrows:132,year:2016,desc:'Introduction to Linear Algebra by MIT\'s legendary professor.',publisher:'Wellesley-Cambridge'},
    {id:'BK-031',title:'Artificial Intelligence: A Modern Approach',author:'Russell & Norvig',isbn:'978-0134610993',category:'AI & ML',shelf:'7A-08',copies:5,available:1,borrows:213,year:2020,desc:'The leading textbook in AI courses worldwide.',publisher:'Pearson'},
    {id:'BK-032',title:'The Innovator\'s Dilemma',author:'Clayton Christensen',isbn:'978-1633691780',category:'Business',shelf:'6F-11',copies:4,available:2,borrows:109,year:1997,desc:'When new technologies cause great firms to fail.',publisher:'Harvard Business Review'},
    {id:'BK-033',title:'1984',author:'George Orwell',isbn:'978-0451524935',category:'Literature',shelf:'1C-02',copies:10,available:8,borrows:188,year:1949,desc:'A dystopian social science fiction novel and cautionary tale.',publisher:'Signet Classic'},
    {id:'BK-034',title:'Meditations',author:'Marcus Aurelius',isbn:'978-0812968255',category:'Philosophy',shelf:'9A-01',copies:6,available:5,borrows:134,year:180,desc:'Personal writings of the Roman Emperor and philosopher.',publisher:'Modern Library'},
    {id:'BK-035',title:'The Power of Habit',author:'Charles Duhigg',isbn:'978-0812981605',category:'Self Help',shelf:'2D-06',copies:7,available:4,borrows:156,year:2012,desc:'Why we do what we do in life and business.',publisher:'Random House'},
    {id:'BK-036',title:'Calculus: Early Transcendentals',author:'James Stewart',isbn:'978-1285741550',category:'Mathematics',shelf:'10C-07',copies:12,available:8,borrows:167,year:2015,desc:'The most widely used calculus text in the world.',publisher:'Cengage Learning'},
    {id:'BK-037',title:'The Great Gatsby',author:'F. Scott Fitzgerald',isbn:'978-0743273565',category:'Literature',shelf:'1D-08',copies:8,available:6,borrows:121,year:1925,desc:'A story of the fabulously wealthy Jay Gatsby and his love for Daisy Buchanan.',publisher:'Scribner'},
    {id:'BK-038',title:'System Design Interview',author:'Alex Xu',isbn:'978-1736049112',category:'Computer Science',shelf:'4E-07',copies:6,available:0,borrows:234,year:2020,desc:'An insider\'s guide to system design interviews.',publisher:'Independently Published'},
    {id:'BK-039',title:'Probability and Statistics',author:'Sheldon Ross',isbn:'978-0123948113',category:'Mathematics',shelf:'10D-02',copies:9,available:6,borrows:143,year:2014,desc:'Introduction to Probability Models, widely used in engineering.',publisher:'Academic Press'},
    {id:'BK-040',title:'The Kite Runner',author:'Khaled Hosseini',isbn:'978-1594631931',category:'Literature',shelf:'1E-11',copies:7,available:5,borrows:165,year:2003,desc:'A sweeping story of family, friendship, betrayal and redemption.',publisher:'Riverhead Books'},
  ];

  const STUDENTS=[
    // CS Branch
    {id:'STU-2401',name:'Ananya Sharma',email:'ananya@uni.edu',pass:'ananya123',roll:'Y23CS001',branch:'Computer Science',year:2,phone:'+91 9876543210',addr:'Hostel A-204',joined:'2023-08-01',status:'active',borrowed:3,maxBooks:3,overdue:1,fines:75,role:'student'},
    {id:'STU-2402',name:'Rahul Patel',email:'rahul@uni.edu',pass:'rahul123',roll:'Y23CS002',branch:'Computer Science',year:2,phone:'+91 9765432101',addr:'Hostel B-112',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2403',name:'Priya Nair',email:'priya@uni.edu',pass:'priya123',roll:'Y23CS003',branch:'Computer Science',year:2,phone:'+91 9654321012',addr:'Day Scholar',joined:'2023-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2404',name:'Arjun Mehta',email:'arjun@uni.edu',pass:'arjun123',roll:'Y23CS004',branch:'Computer Science',year:2,phone:'+91 9543210123',addr:'Hostel C-307',joined:'2023-08-01',status:'active',borrowed:0,maxBooks:3,overdue:0,fines:15,role:'student'},
    {id:'STU-2405',name:'Kavya Reddy',email:'kavya@uni.edu',pass:'kavya123',roll:'Y23CS005',branch:'Computer Science',year:2,phone:'+91 9432101234',addr:'Hostel A-110',joined:'2023-08-01',status:'active',borrowed:3,maxBooks:3,overdue:2,fines:120,role:'student'},
    {id:'STU-2406',name:'Vikram Singh',email:'vikram@uni.edu',pass:'vikram123',roll:'Y22CS001',branch:'Computer Science',year:3,phone:'+91 9321012345',addr:'Hostel B-305',joined:'2022-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2407',name:'Divya Kumar',email:'divya@uni.edu',pass:'divya123',roll:'Y22CS002',branch:'Computer Science',year:3,phone:'+91 9210123456',addr:'Day Scholar',joined:'2022-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    // CD Branch (CS Data Science)
    {id:'STU-2408',name:'Rohan Verma',email:'rohan@uni.edu',pass:'rohan123',roll:'Y23CD001',branch:'Data Science',year:2,phone:'+91 9109876543',addr:'Hostel D-201',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2409',name:'Sneha Iyer',email:'sneha@uni.edu',pass:'sneha123',roll:'Y23CD002',branch:'Data Science',year:2,phone:'+91 9098765432',addr:'Hostel E-103',joined:'2023-08-01',status:'active',borrowed:3,maxBooks:3,overdue:1,fines:40,role:'student'},
    {id:'STU-2410',name:'Kiran Rao',email:'kiran@uni.edu',pass:'kiran123',roll:'Y23CD003',branch:'Data Science',year:2,phone:'+91 8987654321',addr:'Hostel A-402',joined:'2023-08-01',status:'active',borrowed:0,maxBooks:3,overdue:0,fines:0,role:'student'},
    // EC Branch (Electronics)
    {id:'STU-2411',name:'Aditya Sharma',email:'aditya@uni.edu',pass:'aditya123',roll:'Y23EC001',branch:'Electronics',year:2,phone:'+91 8876543210',addr:'Hostel B-215',joined:'2023-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2412',name:'Meera Pillai',email:'meera@uni.edu',pass:'meera123',roll:'Y23EC002',branch:'Electronics',year:2,phone:'+91 8765432109',addr:'Day Scholar',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:25,role:'student'},
    {id:'STU-2413',name:'Sanjay Gupta',email:'sanjay@uni.edu',pass:'sanjay123',roll:'Y22EC001',branch:'Electronics',year:3,phone:'+91 8654321098',addr:'Hostel C-118',joined:'2022-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    // CM Branch (CS Mathematics)
    {id:'STU-2414',name:'Lakshmi Krishnan',email:'lakshmi@uni.edu',pass:'lakshmi123',roll:'Y23CM001',branch:'CS Mathematics',year:2,phone:'+91 8543210987',addr:'Hostel D-304',joined:'2023-08-01',status:'active',borrowed:3,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2415',name:'Nikhil Joshi',email:'nikhil@uni.edu',pass:'nikhil123',roll:'Y23CM002',branch:'CS Mathematics',year:2,phone:'+91 8432109876',addr:'Hostel B-407',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    // CO Branch (CS Optimization)
    {id:'STU-2416',name:'Pooja Agarwal',email:'pooja@uni.edu',pass:'pooja123',roll:'Y23CO001',branch:'CS Optimization',year:2,phone:'+91 8321098765',addr:'Hostel E-205',joined:'2023-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:50,role:'student'},
    {id:'STU-2417',name:'Abhishek Das',email:'abhishek@uni.edu',pass:'abhishek123',roll:'Y23CO002',branch:'CS Optimization',year:2,phone:'+91 8210987654',addr:'Day Scholar',joined:'2023-08-01',status:'active',borrowed:0,maxBooks:3,overdue:0,fines:0,role:'student'},
    // CB Branch (Cognitive & Brain Science)
    {id:'STU-2418',name:'Shreya Nair',email:'shreya@uni.edu',pass:'shreya123',roll:'Y23CB001',branch:'Cognitive Science',year:2,phone:'+91 9876501234',addr:'Hostel A-309',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:1,fines:30,role:'student'},
    {id:'STU-2419',name:'Varun Menon',email:'varun@uni.edu',pass:'varun123',roll:'Y23CB002',branch:'Cognitive Science',year:2,phone:'+91 9765012345',addr:'Hostel B-208',joined:'2023-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    // EE Branch (Electrical)
    {id:'STU-2420',name:'Ishaan Chandra',email:'ishaan@uni.edu',pass:'ishaan123',roll:'Y23EE001',branch:'Electrical Engineering',year:2,phone:'+91 9654012345',addr:'Hostel C-412',joined:'2023-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2421',name:'Deepa Subramaniam',email:'deepa@uni.edu',pass:'deepa123',roll:'Y23EE002',branch:'Electrical Engineering',year:2,phone:'+91 9543012345',addr:'Day Scholar',joined:'2023-08-01',status:'active',borrowed:0,maxBooks:3,overdue:0,fines:10,role:'student'},
    {id:'STU-2422',name:'Manish Tiwari',email:'manish@uni.edu',pass:'manish123',roll:'Y22EE001',branch:'Electrical Engineering',year:3,phone:'+91 9432012345',addr:'Hostel D-106',joined:'2022-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    // Y24 batch (1st year)
    {id:'STU-2423',name:'Riya Kapoor',email:'riya@uni.edu',pass:'riya123',roll:'Y24CS001',branch:'Computer Science',year:1,phone:'+91 9321012345',addr:'Hostel E-301',joined:'2024-08-01',status:'active',borrowed:1,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2424',name:'Aarav Mathur',email:'aarav@uni.edu',pass:'aarav123',roll:'Y24CS002',branch:'Computer Science',year:1,phone:'+91 9210034567',addr:'Hostel A-105',joined:'2024-08-01',status:'active',borrowed:2,maxBooks:3,overdue:0,fines:0,role:'student'},
    {id:'STU-2425',name:'Nandini Bose',email:'nandini@uni.edu',pass:'nandini123',roll:'Y24CD001',branch:'Data Science',year:1,phone:'+91 9109876001',addr:'Hostel B-302',joined:'2024-08-01',status:'suspended',borrowed:0,maxBooks:3,overdue:0,fines:200,role:'student'},
  ];

  const LIBRARIANS=[
    {id:'LIB-01',name:'Dr. Priya Sharma',email:'librarian@uni.edu',pass:'librarian123',phone:'+91 9876543211',dept:'Main Library',shift:'Mon–Fri 8AM–5PM',joined:'2018-06-01',status:'active',role:'librarian'},
    {id:'LIB-02',name:'Rajesh Kumar',email:'rajesh.lib@uni.edu',pass:'rajesh123',phone:'+91 9765432102',dept:'Reference Section',shift:'Mon–Sat 10AM–7PM',joined:'2020-03-15',status:'active',role:'librarian'},
    {id:'LIB-03',name:'Ananya Menon',email:'ananya.lib@uni.edu',pass:'ananya123',phone:'+91 9654321013',dept:'Digital Resources',shift:'Tue–Sat 12PM–9PM',joined:'2021-09-01',status:'active',role:'librarian'},
  ];

  const ADMINS=[
    {id:'ADM-01',name:'Prof. V. Ramachandran',email:'admin@uni.edu',pass:'admin123',phone:'+91 9988776655',dept:'Library Administration',role:'admin'},
  ];

  const LOANS_SEED=[
    {id:'LN-001',bookId:'BK-001',studentId:'STU-2401',libId:'LIB-01',borrowed:'2026-03-08',due:'2026-03-22',returned:null,renewed:false,fine:0,status:'active'},
    {id:'LN-002',bookId:'BK-002',studentId:'STU-2401',libId:'LIB-01',borrowed:'2026-03-04',due:'2026-03-18',returned:null,renewed:false,fine:0,status:'due_soon'},
    {id:'LN-003',bookId:'BK-003',studentId:'STU-2401',libId:'LIB-02',borrowed:'2026-02-24',due:'2026-03-10',returned:null,renewed:false,fine:25,status:'overdue'},
    {id:'LN-004',bookId:'BK-006',studentId:'STU-2402',libId:'LIB-01',borrowed:'2026-03-01',due:'2026-03-15',returned:null,renewed:false,fine:0,status:'due_soon'},
    {id:'LN-005',bookId:'BK-004',studentId:'STU-2409',libId:'LIB-02',borrowed:'2026-02-20',due:'2026-03-06',returned:null,renewed:false,fine:40,status:'overdue'},
    {id:'LN-006',bookId:'BK-038',studentId:'STU-2405',libId:'LIB-03',borrowed:'2026-02-15',due:'2026-03-01',returned:null,renewed:false,fine:70,status:'overdue'},
    {id:'LN-007',bookId:'BK-007',studentId:'STU-2406',libId:'LIB-01',borrowed:'2026-03-10',due:'2026-03-24',returned:null,renewed:false,fine:0,status:'active'},
    {id:'LN-008',bookId:'BK-008',studentId:'STU-2408',libId:'LIB-02',borrowed:'2026-03-05',due:'2026-03-19',returned:null,renewed:false,fine:0,status:'active'},
    {id:'LN-009',bookId:'BK-013',studentId:'STU-2403',libId:'LIB-01',borrowed:'2026-03-12',due:'2026-03-26',returned:null,renewed:false,fine:0,status:'active'},
  ];

  const RVNS_SEED=[
    {id:'RV-001',bookId:'BK-006',studentId:'STU-2401',date:'2026-03-10',status:'ready',pickup_by:'2026-03-16 5:00 PM',queue:0,note:''},
    {id:'RV-002',bookId:'BK-008',studentId:'STU-2401',date:'2026-03-11',status:'in_queue',pickup_by:null,queue:2,note:''},
    {id:'RV-003',bookId:'BK-002',studentId:'STU-2402',date:'2026-03-09',status:'ready',pickup_by:'2026-03-17 5:00 PM',queue:0,note:''},
    {id:'RV-004',bookId:'BK-004',studentId:'STU-2405',date:'2026-03-12',status:'in_queue',pickup_by:null,queue:1,note:''},
  ];

  const DEFAULT_SETTINGS={finePerDay:5,maxBorrowDays:14,maxBooksPerStudent:3,reservationHoldHours:24,dueDateReminders:true,overdueAlerts:true,reservationReady:true,fineNotifications:true};

  function init(){
    if(localStorage.getItem(K.v))return;
    set(K.books,BOOKS);set(K.students,STUDENTS);set(K.librarians,LIBRARIANS);set(K.admins,ADMINS);
    set(K.loans,LOANS_SEED);set(K.reservations,RVNS_SEED);sO(K.settings,DEFAULT_SETTINGS);
    localStorage.setItem(K.v,'1');
  }
  function reset(){Object.values(K).forEach(k=>localStorage.removeItem(k));init();location.reload()}

  const auth={
    login(id,pw){
      const all=[...get(K.admins),...get(K.librarians),...get(K.students)];
      const u=all.find(x=>(x.email===id||x.roll===id)&&x.pass===pw);
      if(!u)return null;
      const sess={id:u.id,name:u.name,email:u.email,role:u.role,roll:u.roll||null,branch:u.branch||null};
      sO(K.sess,sess);return u;
    },
    logout(){localStorage.removeItem(K.sess)},
    sess(){return gO(K.sess)},
    guard(role){
      const s=gO(K.sess);
      if(!s){location.href=rp()+'auth/login.html';return null}
      if(role&&s.role!==role){
        const r={admin:'admin/dashboard.html',librarian:'librarian/dashboard.html',student:'student/dashboard.html'};
        location.href=rp()+(r[s.role]||'auth/login.html');return null;
      }
      return s;
    }
  };

  const books={
    all(){return get(K.books)},
    find(id){return get(K.books).find(b=>b.id===id)},
    search(q,cat){
      let l=get(K.books);
      if(q){const ql=q.toLowerCase();l=l.filter(b=>b.title.toLowerCase().includes(ql)||b.author.toLowerCase().includes(ql)||b.isbn.includes(q)||b.shelf.toLowerCase().includes(ql))}
      if(cat&&cat!=='all')l=l.filter(b=>b.category===cat);
      return l;
    },
    add(d){const l=get(K.books);const b={id:'BK-'+String(l.length+1).padStart(3,'0'),borrows:0,...d,available:+d.copies};l.push(b);set(K.books,l);return b},
    update(id,d){const l=get(K.books);const i=l.findIndex(b=>b.id===id);if(i<0)return;l[i]={...l[i],...d};set(K.books,l);return l[i]},
    del(id){set(K.books,get(K.books).filter(b=>b.id!==id))},
    cats(){return['all',...new Set(get(K.books).map(b=>b.category))].sort()},
    img(id){return IMGS[id]||`https://images.unsplash.com/photo-1481627834876-b7833e8f5570?w=400&h=280&fit=crop`},
  };

  const students={
    all(){return get(K.students)},
    find(id){return get(K.students).find(s=>s.id===id)},
    update(id,d){const l=get(K.students);const i=l.findIndex(s=>s.id===id);if(i<0)return;l[i]={...l[i],...d};set(K.students,l);return l[i]},
    del(id){set(K.students,get(K.students).filter(s=>s.id!==id))},
  };

  const librarians={
    all(){return get(K.librarians)},
    find(id){return get(K.librarians).find(l=>l.id===id)},
    update(id,d){const l=get(K.librarians);const i=l.findIndex(x=>x.id===id);if(i<0)return;l[i]={...l[i],...d};set(K.librarians,l);return l[i]},
  };

  const loans={
    all(){return get(K.loans)},
    active(){return get(K.loans).filter(l=>!l.returned)},
    forStudent(sid){return get(K.loans).filter(l=>l.studentId===sid&&!l.returned)},
    overdue(){
      const now=new Date();
      return get(K.loans).filter(l=>!l.returned&&new Date(l.due)<now);
    },
    create(bookId,studentId,libId){
      const l=get(K.loans);
      const cfg=gO(K.settings)||DEFAULT_SETTINGS;
      const ln={id:uid('LN'),bookId,studentId,libId,borrowed:td(),due:addDays(td(),cfg.maxBorrowDays),returned:null,renewed:false,fine:0,status:'active'};
      l.push(ln);set(K.loans,l);
      books.update(bookId,{available:Math.max(0,(books.find(bookId)?.available||1)-1)});
      students.update(studentId,{borrowed:(students.find(studentId)?.borrowed||0)+1});
      return ln;
    },
    return(id){
      const l=get(K.loans);const i=l.findIndex(x=>x.id===id);if(i<0)return;
      l[i].returned=td();l[i].status='returned';set(K.loans,l);
      const bk=books.find(l[i].bookId);
      if(bk)books.update(bk.id,{available:Math.min(bk.copies,bk.available+1)});
      const st=students.find(l[i].studentId);
      if(st)students.update(st.id,{borrowed:Math.max(0,st.borrowed-1)});
      return l[i];
    },
    renew(id){
      const l=get(K.loans);const i=l.findIndex(x=>x.id===id);if(i<0)return;
      const cfg=gO(K.settings)||DEFAULT_SETTINGS;
      l[i].due=addDays(l[i].due,cfg.maxBorrowDays);l[i].renewed=true;
      l[i].status='active';set(K.loans,l);return l[i];
    },
    clearFine(id){const l=get(K.loans);const i=l.findIndex(x=>x.id===id);if(i<0)return;l[i].fine=0;set(K.loans,l);return l[i]},
  };

  const reservations={
    all(){return get(K.reservations)},
    forStudent(sid){return get(K.reservations).filter(r=>r.studentId===sid)},
    create(bookId,studentId){
      const l=get(K.reservations);
      if(l.find(r=>r.bookId===bookId&&r.studentId===studentId&&r.status!=='cancelled'))return null;
      const queuePos=l.filter(r=>r.bookId===bookId&&r.status==='in_queue').length+1;
      const r={id:uid('RV'),bookId,studentId,date:td(),status:'in_queue',pickup_by:null,queue:queuePos,note:''};
      l.push(r);set(K.reservations,l);return r;
    },
    cancel(id){const l=get(K.reservations);const i=l.findIndex(r=>r.id===id);if(i<0)return;l[i].status='cancelled';set(K.reservations,l);return l[i]},
    confirm(id){const l=get(K.reservations);const i=l.findIndex(r=>r.id===id);if(i<0)return;l[i].status='confirmed';set(K.reservations,l);return l[i]},
  };

  const cfg={
    get(){return gO(K.settings)||DEFAULT_SETTINGS},
    set(d){sO(K.settings,{...cfg.get(),...d})},
  };

  const stats=()=>{
    const b=get(K.books),s=get(K.students),l=get(K.loans),r=get(K.reservations);
    const now=new Date();
    return{
      totalVolumes:b.reduce((sum,x)=>sum+x.copies,0),
      totalBooks:b.length,
      activeStudents:s.filter(x=>x.status==='active').length,
      totalStudents:s.length,
      circulating:l.filter(x=>!x.returned).length,
      overdueCount:l.filter(x=>!x.returned&&new Date(x.due)<now).length,
      totalFines:l.filter(x=>!x.returned&&x.fine>0).reduce((s,x)=>s+x.fine,0),
      pendingReservations:r.filter(x=>x.status==='ready').length,
    };
  };

  function rp(){const p=window.location.pathname;return(p.includes('/admin/')||p.includes('/librarian/')||p.includes('/student/')||p.includes('/auth/'))?'../':'./'}
  function fmtDate(d){return d?new Date(d).toLocaleDateString('en-IN',{day:'2-digit',month:'short',year:'numeric'}):'—'}
  function daysUntil(d){return Math.ceil((new Date(d)-new Date())/864e5)}
  function daysOver(d){return Math.max(0,-daysUntil(d))}
  function loanStatus(loan){
    if(loan.returned)return{label:'Returned',cls:'b-slate'};
    const n=daysUntil(loan.due);
    if(n<0)return{label:'OVERDUE',cls:'b-red'};
    if(n<=3)return{label:'DUE SOON',cls:'b-amber'};
    return{label:'ACTIVE',cls:'b-dark'};
  }
  function bookStatus(b){
    if(b.available===0)return{label:'BORROWED',cls:'b-slate'};
    return{label:'AVAILABLE',cls:'b-green'};
  }
  function catClass(cat){
    const m={'Computer Science':'cat-cs','AI & ML':'cat-ai','Design':'cat-des','Business':'cat-biz','Science':'cat-sci','History':'cat-hist','Literature':'cat-lit','Mathematics':'cat-math','Self Help':'cat-self','Psychology':'cat-psy','Philosophy':'cat-psy'};
    return m[cat]||'b-slate';
  }

  init();
  return{auth,books,students,librarians,loans,reservations,cfg,stats,reset,rp,fmtDate,daysUntil,daysOver,loanStatus,bookStatus,catClass};
})();
