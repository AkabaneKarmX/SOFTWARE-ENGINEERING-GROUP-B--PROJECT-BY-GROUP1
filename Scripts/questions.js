// Question Database
// This is where we'll putting the questions if we decide to use this
// It follows this order { id: S/N, subject: "subject_name", q: "The questions", options: ["values", "In", "The", "Form", "Of", "An", "Array"], answer: "in index form", difficulty: "What level of difficulty it falls under"} 

const QuestionsDB = [
    // --- STEM (Science, Tech, Math) ---
    { id: 1, subject: "Science", q: "What is the chemical symbol for Gold?", options: ["Au", "Ag", "Fe", "Hg"], answer: 0, difficulty: "Easy" },
    { id: 2, subject: "Science", q: "Which planet is known as the Red Planet?", options: ["Venus", "Jupiter", "Mars", "Saturn"], answer: 2, difficulty: "Easy" },
    { id: 3, subject: "Math", q: "What is the square root of 144?", options: ["10", "11", "12", "13"], answer: 2, difficulty: "Easy" },
    { id: 4, subject: "Tech", q: "What does HTML stand for?", options: ["Hyper Text Preprocessor", "Hyper Text Markup Language", "Hyper Tool Multi Language", "Home Tool Markup Language"], answer: 1, difficulty: "Easy" },
    { id: 5, subject: "Science", q: "What is the hardest natural substance on Earth?", options: ["Iron", "Diamond", "Quartz", "Granite"], answer: 1, difficulty: "Medium" },
    { id: 6, subject: "Math", q: "Solve: 15 + (5 x 2)", options: ["30", "40", "25", "100"], answer: 2, difficulty: "Medium" },
    { id: 7, subject: "Tech", q: "Which company developed the Windows OS?", options: ["Apple", "Google", "IBM", "Microsoft"], answer: 3, difficulty: "Easy" },
    { id: 8, subject: "Science", q: "What gas do plants absorb from the atmosphere?", options: ["Oxygen", "Carbon Dioxide", "Nitrogen", "Helium"], answer: 1, difficulty: "Medium" },
    { id: 9, subject: "Math", q: "What is the value of Pi to two decimal places?", options: ["3.14", "3.41", "3.12", "3.21"], answer: 0, difficulty: "Medium" },
    { id: 10, subject: "Tech", q: "What does CPU stand for?", options: ["Central Process Unit", "Central Processing Unit", "Computer Personal Unit", "Control Panel Unit"], answer: 1, difficulty: "Medium" },
    { id: 11, subject: "Science", q: "The atomic number of Carbon is:", options: ["4", "6", "8", "12"], answer: 1, difficulty: "Hard" },
    { id: 12, subject: "Math", q: "What is 20% of 150?", options: ["20", "25", "30", "35"], answer: 2, difficulty: "Medium" },
    { id: 13, subject: "Tech", q: "Which language is used for styling web pages?", options: ["HTML", "CSS", "Python", "Java"], answer: 1, difficulty: "Easy" },
    { id: 14, subject: "Science", q: "How many bones are in the adult human body?", options: ["206", "208", "210", "212"], answer: 0, difficulty: "Hard" },
    { id: 15, subject: "Math", q: "What is the next prime number after 7?", options: ["9", "10", "11", "13"], answer: 2, difficulty: "Hard" },
    
    // --- ENGLISH & GENERAL KNOWLEDGE ---
    { id: 16, subject: "English", q: "Identify the noun: 'The cat sleeps.'", options: ["The", "cat", "sleeps", "None"], answer: 1, difficulty: "Easy" },
    { id: 17, subject: "GK", q: "Who painted the Mona Lisa?", options: ["Van Gogh", "Picasso", "Da Vinci", "Michelangelo"], answer: 2, difficulty: "Medium" },
    { id: 18, subject: "English", q: "Antonym of 'Happy':", options: ["Joyful", "Sad", "Excited", "Glad"], answer: 1, difficulty: "Easy" },
    { id: 19, subject: "GK", q: "What is the capital of France?", options: ["Berlin", "Madrid", "Rome", "Paris"], answer: 3, difficulty: "Easy" },
    { id: 20, subject: "English", q: "Past tense of 'Run':", options: ["Runned", "Ran", "Running", "Rans"], answer: 1, difficulty: "Easy" },
    { id: 21, subject: "GK", q: "Which continent is known as the 'Dark Continent'?", options: ["Asia", "Africa", "South America", "Europe"], answer: 1, difficulty: "Medium" },
    { id: 22, subject: "English", q: "Synonym for 'Beautiful':", options: ["Ugly", "Pretty", "Bad", "Dark"], answer: 1, difficulty: "Easy" },
    { id: 23, subject: "GK", q: "How many continents are there?", options: ["5", "6", "7", "8"], answer: 2, difficulty: "Easy" },
    { id: 24, subject: "English", q: "Find the adjective: 'Red car'.", options: ["Red", "Car", "The", "Is"], answer: 0, difficulty: "Easy" },
    { id: 25, subject: "GK", q: "Who invented the telephone?", options: ["Edison", "Bell", "Tesla", "Einstein"], answer: 1, difficulty: "Hard" },

    // --- MIXED BAG (Filling to 50) ---
    { id: 26, subject: "Science", q: "H2O is the formula for:", options: ["Salt", "Sugar", "Water", "Air"], answer: 2, difficulty: "Easy" },
    { id: 27, subject: "Math", q: "Degrees in a circle:", options: ["180", "90", "360", "100"], answer: 2, difficulty: "Easy" },
    { id: 28, subject: "Tech", q: "1024 Megabytes equals:", options: ["1 KB", "1 GB", "1 TB", "1 PB"], answer: 1, difficulty: "Medium" },
    { id: 29, subject: "English", q: "Correct spelling:", options: ["Recieve", "Receive", "Riceive", "Receve"], answer: 1, difficulty: "Hard" },
    { id: 30, subject: "GK", q: "Currency of Japan:", options: ["Yuan", "Won", "Yen", "Dollar"], answer: 2, difficulty: "Medium" },
    { id: 31, subject: "Science", q: "Speed of light is approx:", options: ["300k km/s", "150k km/s", "100k km/s", "500k km/s"], answer: 0, difficulty: "Hard" },
    { id: 32, subject: "Math", q: "7 squared is:", options: ["14", "49", "21", "56"], answer: 1, difficulty: "Medium" },
    { id: 33, subject: "Tech", q: "Who is the founder of Facebook?", options: ["Jobs", "Gates", "Zuckerberg", "Musk"], answer: 2, difficulty: "Easy" },
    { id: 34, subject: "English", q: "Plural of 'Mouse':", options: ["Mouses", "Mice", "Mouse", "Mices"], answer: 1, difficulty: "Medium" },
    { id: 35, subject: "GK", q: "Largest Ocean:", options: ["Atlantic", "Indian", "Arctic", "Pacific"], answer: 3, difficulty: "Easy" },
    { id: 36, subject: "Science", q: "Newton's First Law is about:", options: ["Gravity", "Inertia", "Action-Reaction", "Heat"], answer: 1, difficulty: "Hard" },
    { id: 37, subject: "Math", q: "Roman numeral for 10:", options: ["V", "X", "L", "C"], answer: 1, difficulty: "Easy" },
    { id: 38, subject: "Tech", q: "Which is an Output device?", options: ["Keyboard", "Mouse", "Monitor", "Scanner"], answer: 2, difficulty: "Easy" },
    { id: 39, subject: "English", q: "Which is a conjunction?", options: ["And", "Run", "Blue", "Table"], answer: 0, difficulty: "Medium" },
    { id: 40, subject: "GK", q: "Tallest mountain in the world:", options: ["K2", "Everest", "Fuji", "Kilimanjaro"], answer: 1, difficulty: "Easy" },
    { id: 41, subject: "Science", q: "Powerhouse of the cell:", options: ["Nucleus", "Ribosome", "Mitochondria", "Plasma"], answer: 2, difficulty: "Medium" },
    { id: 42, subject: "Math", q: "Triangle with equal sides:", options: ["Isosceles", "Scalene", "Equilateral", "Right"], answer: 2, difficulty: "Medium" },
    { id: 43, subject: "Tech", q: "Standard port for HTTP:", options: ["21", "80", "443", "25"], answer: 1, difficulty: "Hard" },
    { id: 44, subject: "English", q: "Prefix 'Pre-' means:", options: ["After", "Before", "During", "Under"], answer: 1, difficulty: "Medium" },
    { id: 45, subject: "GK", q: "National Bird of USA:", options: ["Eagle", "Hawk", "Sparrow", "Owl"], answer: 0, difficulty: "Easy" },
    { id: 46, subject: "Science", q: "Center of an atom:", options: ["Electron", "Proton", "Nucleus", "Orbit"], answer: 2, difficulty: "Easy" },
    { id: 47, subject: "Math", q: "Sum of angles in a triangle:", options: ["180", "360", "90", "270"], answer: 0, difficulty: "Easy" },
    { id: 48, subject: "Tech", q: "Main circuit board of a PC:", options: ["Motherboard", "Hard Drive", "RAM", "PSU"], answer: 0, difficulty: "Medium" },
    { id: 49, subject: "English", q: "Verb form of 'Beautiful':", options: ["Beauty", "Beautify", "Beautifully", "Beaut"], answer: 1, difficulty: "Hard" },
    { id: 50, subject: "GK", q: "World's largest desert:", options: ["Sahara", "Gobi", "Antarctic", "Kalahari"], answer: 2, difficulty: "Hard" }
];