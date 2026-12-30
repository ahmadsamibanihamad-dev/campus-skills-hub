// all the data here is fake (made up names, prices and reviews)
const CATEGORIES = {
  tutoring: "Tutoring",
  languages: "Languages",
  design: "Design",
  photography: "Photography",
  cv: "CV support"
};

// days in the availability table. friday is off
const DAYS = [
  { key: "sun", label: "Sunday" },
  { key: "mon", label: "Monday" },
  { key: "tue", label: "Tuesday" },
  { key: "wed", label: "Wednesday" },
  { key: "thu", label: "Thursday" },
  { key: "sat", label: "Saturday" }
];

// getDay() gives 0 for sunday ... 6 for saturday
const DAY_KEYS = ["sun", "mon", "tue", "wed", "thu", "fri", "sat"];

// start times for each part of the day
const TIME_SLOTS = {
  morning: ["09:00", "10:00", "11:00"],
  evening: ["16:00", "17:00", "18:00", "19:00"]
};

// price = JOD per hour (0 means no money), credits = per hour (0 means not accepted)
// booked = weekly slots that are already taken
const providers = [
  {
    id: 1,
    name: "Rami Nasser",
    avatar: "images/avatar-rami.svg",
    title: "Fourth-year Computer Science student",
    skill: "Java programming and UI design",
    categories: ["tutoring", "design"],
    courses: ["CS 101"],
    mode: "both",
    price: 3,
    credits: 1,
    rating: 4.7,
    reviewCount: 12,
    learningOnly: true,
    about: "I explain programming step by step and help you understand your own code. I can also show you how to plan a clean user interface before you build it.",
    skills: ["Java programming basics (CS 101)", "Object-oriented programming concepts", "HTML and CSS for beginners", "UI design and wireframing with Figma"],
    available: { sun: ["evening"], mon: ["evening"], tue: ["morning", "evening"], wed: ["evening"] },
    booked: ["mon 18:00"],
    reviews: [
      { text: "Rami made me trace my loop until I found the mistake myself.", by: "Second-year IT student", rating: 5 },
      { text: "Helpful feedback on my wireframes.", by: "Third-year Business student", rating: 4 }
    ]
  },
  {
    id: 2,
    name: "Sara Haddad",
    avatar: "images/avatar-sara.svg",
    title: "Third-year English Literature student",
    skill: "English conversation practice",
    categories: ["languages"],
    courses: ["ENG 101"],
    mode: "online",
    price: 0,
    credits: 1,
    rating: 4.9,
    reviewCount: 21,
    learningOnly: false,
    about: "Relaxed conversation sessions to help you speak with more confidence before presentations and interviews.",
    skills: ["Everyday conversation", "Presentation practice", "Pronunciation tips", "Vocabulary for university life"],
    available: { sun: ["evening"], mon: ["evening"], tue: ["evening"], wed: ["evening"], thu: ["evening"] },
    booked: ["sun 16:00", "wed 17:00"],
    reviews: [
      { text: "I finally spoke for ten minutes without switching to Arabic.", by: "First-year Engineering student", rating: 5 },
      { text: "Friendly and patient. Great before my presentation.", by: "Second-year Pharmacy student", rating: 5 }
    ]
  },
  {
    id: 3,
    name: "Omar Khalil",
    avatar: "images/avatar-omar.svg",
    title: "Third-year Mathematics student",
    skill: "Calculus 1 and 2 tutoring",
    categories: ["tutoring"],
    courses: ["MATH 101", "MATH 102"],
    mode: "inperson",
    price: 4,
    credits: 1,
    rating: 4.8,
    reviewCount: 18,
    learningOnly: true,
    about: "I enjoy explaining calculus step by step with many practice examples. We solve problems together so that you can solve the next one on your own.",
    skills: ["Calculus 1 (MATH 101): limits and derivatives", "Calculus 2 (MATH 102): integration techniques and series", "Exam revision with practice problems", "Study Circle sessions for small groups"],
    available: { sun: ["evening"], tue: ["morning", "evening"], thu: ["evening"] },
    booked: ["tue 17:00"],
    reviews: [
      { text: "Omar did not give me the answer. He made me try each integration step until I found my own mistake.", by: "Second-year Engineering student", rating: 5 },
      { text: "Clear revision of series before my exam. The session started on time.", by: "First-year Computer Science student", rating: 5 },
      { text: "We booked as a Study Circle of three and shared the cost. I would have liked a longer session.", by: "Third-year Business student", rating: 4 }
    ]
  },
  {
    id: 4,
    name: "Dana Yousef",
    avatar: "images/avatar-dana.svg",
    title: "Second-year Graphic Design student",
    skill: "Poster and logo design with Canva and Figma",
    categories: ["design"],
    courses: [],
    mode: "online",
    price: 0,
    credits: 1,
    rating: 4.6,
    reviewCount: 9,
    learningOnly: false,
    about: "I teach the basics of layout, colour and type so that you can design your own club posters and presentation slides.",
    skills: ["Poster layout", "Logo basics", "Colour and typography", "Canva and Figma tools"],
    available: { tue: ["morning"], thu: ["morning"] },
    booked: ["tue 10:00"],
    reviews: [
      { text: "My club poster looked professional after one session.", by: "Second-year Law student", rating: 5 },
      { text: "Good tips about fonts and spacing.", by: "First-year IT student", rating: 4 }
    ]
  },
  {
    id: 5,
    name: "Laith Mansour",
    avatar: "images/avatar-laith.svg",
    title: "Fourth-year Journalism student",
    skill: "Photography basics and photo editing",
    categories: ["photography"],
    courses: [],
    mode: "inperson",
    price: 5,
    credits: 0,
    rating: 4.5,
    reviewCount: 7,
    learningOnly: false,
    about: "Hands-on sessions around campus. Bring any camera or a phone and learn how light, framing and simple edits change a photo.",
    skills: ["Camera settings", "Composition and light", "Portrait practice", "Basic editing"],
    available: { mon: ["evening"], sat: ["evening"] },
    booked: ["sat 16:00"],
    reviews: [
      { text: "I learned more in one walk around campus than from many videos.", by: "Third-year Arts student", rating: 5 },
      { text: "Useful, but the price is higher than others.", by: "Second-year Science student", rating: 4 }
    ]
  },
  {
    id: 6,
    name: "Noor Al-Zoubi",
    avatar: "images/avatar-noor.svg",
    title: "Fifth-year Industrial Engineering student",
    skill: "CV and LinkedIn profile review",
    categories: ["cv"],
    courses: [],
    mode: "online",
    price: 0,
    credits: 0,
    rating: 4.9,
    reviewCount: 25,
    learningOnly: false,
    about: "Volunteer CV reviews. I show you what recruiters look for and you rewrite your own CV during the session.",
    skills: ["CV structure", "Describing projects and skills", "LinkedIn profile", "Common mistakes"],
    available: { sun: ["morning"], wed: ["morning"] },
    booked: ["sun 09:00"],
    reviews: [
      { text: "Clear advice and I fixed my CV the same day.", by: "Fourth-year IT student", rating: 5 },
      { text: "Honest feedback, and it is free.", by: "Third-year Accounting student", rating: 5 }
    ]
  },
  {
    id: 7,
    name: "Lucia Romero",
    avatar: "images/avatar-lucia.svg",
    title: "Exchange student from Spain",
    skill: "Spanish and Arabic language exchange",
    categories: ["languages"],
    courses: [],
    mode: "online",
    price: 0,
    credits: 0,
    rating: 4.7,
    reviewCount: 6,
    learningOnly: false,
    about: "A free hour-for-hour exchange. We speak Spanish for half of the session and Arabic for the other half.",
    skills: ["Spanish for beginners", "Everyday Spanish conversation", "Arabic practice partner"],
    available: { mon: ["morning"], wed: ["evening"], sat: ["morning"] },
    booked: [],
    reviews: [
      { text: "A fun way to start Spanish and help someone with Arabic.", by: "Second-year Languages student", rating: 5 },
      { text: "Good exchange. Connection problems once.", by: "First-year Business student", rating: 4 }
    ]
  },
  {
    id: 8,
    name: "Hala Qasem",
    avatar: "images/avatar-hala.svg",
    title: "Third-year Physics student",
    skill: "Physics 1 tutoring",
    categories: ["tutoring"],
    courses: ["PHYS 101"],
    mode: "inperson",
    price: 3,
    credits: 1,
    rating: 4.6,
    reviewCount: 11,
    learningOnly: true,
    about: "We start from the idea behind each law and then practise problems until the method is clear.",
    skills: ["Physics 1 (PHYS 101): mechanics", "Units and vectors", "Problem-solving method", "Exam revision"],
    available: { sun: ["morning"], mon: ["evening"], wed: ["evening"] },
    booked: ["mon 16:00"],
    reviews: [
      { text: "Free-body diagrams finally make sense.", by: "First-year Engineering student", rating: 5 },
      { text: "Good practice problems before the midterm.", by: "First-year Science student", rating: 4 }
    ]
  },
  {
    id: 9,
    name: "Yousef Darwish",
    avatar: "images/avatar-yousef.svg",
    title: "Fourth-year Statistics student",
    skill: "Statistics and Excel",
    categories: ["tutoring"],
    courses: ["STAT 101"],
    mode: "online",
    price: 2,
    credits: 0,
    rating: 4.4,
    reviewCount: 8,
    learningOnly: true,
    about: "Short online sessions on the statistics topics students ask about most, with examples in Excel.",
    skills: ["Statistics (STAT 101): mean, variance and probability", "Charts and tables in Excel", "Reading a data set"],
    available: { tue: ["evening"], thu: ["morning", "evening"] },
    booked: ["thu 18:00"],
    reviews: [
      { text: "Simple explanations and a fair price.", by: "Second-year Business student", rating: 4 },
      { text: "The Excel examples helped with my own lab data.", by: "Second-year Nursing student", rating: 5 }
    ]
  },
  {
    id: 10,
    name: "Tala Obeidat",
    avatar: "images/avatar-tala.svg",
    title: "Third-year Arabic Language student",
    skill: "Arabic conversation for exchange students",
    categories: ["languages"],
    courses: [],
    mode: "both",
    price: 0,
    credits: 1,
    rating: 4.8,
    reviewCount: 14,
    learningOnly: false,
    about: "Practical Jordanian Arabic for daily life on campus: greetings, food, transport and class vocabulary.",
    skills: ["Everyday Jordanian Arabic", "Reading signs and menus", "Listening practice"],
    available: { sun: ["evening"], tue: ["evening"], thu: ["morning"] },
    booked: ["tue 16:00"],
    reviews: [
      { text: "I could order lunch in Arabic after two sessions.", by: "Exchange student", rating: 5 },
      { text: "Very patient with beginners.", by: "Exchange student", rating: 5 }
    ]
  },
  {
    id: 11,
    name: "Kareem Saleh",
    avatar: "images/avatar-kareem.svg",
    title: "Third-year Media student",
    skill: "Video editing and portrait photography",
    categories: ["photography", "design"],
    courses: [],
    mode: "both",
    price: 4,
    credits: 0,
    rating: 4.3,
    reviewCount: 5,
    learningOnly: false,
    about: "Learn to cut a short video for a club event or to take a clean portrait for your CV.",
    skills: ["Editing a short video", "Sound and titles", "Portrait lighting"],
    available: { wed: ["morning"], thu: ["evening"], sat: ["evening"] },
    booked: [],
    reviews: [
      { text: "Our club video was ready in one evening.", by: "Second-year IT student", rating: 4 },
      { text: "Good portrait tips for my CV photo.", by: "Fourth-year Law student", rating: 5 }
    ]
  },
  {
    id: 12,
    name: "Reem Abu Zaid",
    avatar: "images/avatar-reem.svg",
    title: "Fifth-year Pharmacy student",
    skill: "Interview practice and cover letters",
    categories: ["cv"],
    courses: [],
    mode: "inperson",
    price: 0,
    credits: 0,
    rating: 4.7,
    reviewCount: 10,
    learningOnly: false,
    about: "Volunteer mock interviews. You answer real questions and we discuss how to improve each answer.",
    skills: ["Mock interview", "Common interview questions", "Cover letter structure"],
    available: { mon: ["morning"], thu: ["evening"] },
    booked: ["thu 17:00"],
    reviews: [
      { text: "The mock interview made the real one much easier.", by: "Fifth-year Engineering student", rating: 5 },
      { text: "Useful advice on my cover letter.", by: "Fourth-year Business student", rating: 4 }
    ]
  },
  {
    id: 13,
    name: "Majd Haddadin",
    avatar: "images/avatar-majd.svg",
    title: "Fourth-year Software Engineering student",
    skill: "UI design and Figma prototyping",
    categories: ["design"],
    courses: [],
    mode: "online",
    price: 3,
    credits: 1,
    rating: 4.5,
    reviewCount: 9,
    learningOnly: false,
    about: "From a paper sketch to a clickable prototype. I show the method and you design your own screens.",
    skills: ["Wireframes", "Figma components", "Clickable prototypes", "Design feedback"],
    available: { sun: ["evening"], wed: ["morning", "evening"] },
    booked: ["wed 18:00"],
    reviews: [
      { text: "I learned how to plan screens before coding.", by: "Third-year IT student", rating: 5 },
      { text: "Clear, but the session went fast.", by: "Second-year Computer Science student", rating: 4 }
    ]
  },
  {
    id: 14,
    name: "Jana Khoury",
    avatar: "images/avatar-jana.svg",
    title: "Third-year Accounting student",
    skill: "Accounting principles tutoring",
    categories: ["tutoring"],
    courses: ["ACC 101"],
    mode: "both",
    price: 3,
    credits: 0,
    rating: 4.6,
    reviewCount: 13,
    learningOnly: true,
    about: "Journal entries and financial statements explained with small, realistic examples.",
    skills: ["Accounting principles (ACC 101)", "Journal entries", "Trial balance and statements", "Exam revision"],
    available: { mon: ["morning", "evening"], tue: ["evening"], sat: ["morning"] },
    booked: ["mon 17:00"],
    reviews: [
      { text: "Debits and credits are finally clear.", by: "First-year Business student", rating: 5 },
      { text: "Good examples and fair price.", by: "Second-year Economics student", rating: 4 }
    ]
  }
];
