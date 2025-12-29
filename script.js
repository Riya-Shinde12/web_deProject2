// Show page
function showPage(pageId) {
    let sections = document.querySelectorAll("section");
    sections.forEach(section => {
        section.style.display = "none";
    });
    document.getElementById(pageId).style.display = "block";
}

// Login
function loginUser(event) {
    event.preventDefault();
    alert("Login successful!");
    showPage("home");
}

// Register
function registerUser(event) {
    event.preventDefault();
    alert("Registration successful!");
    showPage("home");
}

// ---------- COURSES ----------

const courseData = {
    html: {
        title: "HTML & CSS",
        desc: "Learn website structure and styling.",
        
        mainPoints: [
            {name: "HTML Tags", info: "HTML tags define elements on a webpage. Example: <h1>, <p>, <a>."},
            {name: "Forms", info: "Forms allow user input. Example: <input>, <select>, <textarea>."},
            {name: "CSS Styling", info: "CSS styles HTML elements. Example: color, font-size, layout."},
            {name: "Responsive Design", info: "Responsive design ensures website works on all devices using media queries."}
        ],
        detailedPoints: [
            "HTML document structure",
            "Headings, paragraphs, text formatting",
            "Lists, tables, images",
            "Forms and input elements",
            "CSS selectors and properties",
            "Box model: margin, padding, border",
            "Flexbox and grid layouts",
            "Navigation bar creation",
            "Transitions and hover effects",
            "Responsive design principles"
        ]
    },

    java: {
        title: "Java Programming",
        desc: "Learn object-oriented programming using Java.",
        
        mainPoints: [
            {name: "Classes & Objects", info: "Classes define objects; objects are instances of classes."},
            {name: "Inheritance", info: "Inheritance allows a class to inherit properties of another class."},
            {name: "Exceptions", info: "Exceptions handle errors during program execution."},
            {name: "File I/O", info: "File I/O allows Java to read and write files."}
        ],
        detailedPoints: [
            "Java syntax and data types",
            "Operators and control structures",
            "Classes and objects",
            "Inheritance and polymorphism",
            "Interfaces and abstract classes",
            "Exception handling",
            "File I/O operations",
            "Packages and imports",
            "Basic GUI with Swing",
            "Simple Java projects"
        ]
    },

    python: {
        title: "Python Programming",
        desc: "Learn Python from beginner to advanced.",
       
        mainPoints: [
            {name: "Syntax", info: "Python syntax is simple and readable."},
            {name: "Data Types", info: "Python supports int, float, str, list, tuple, set, dict."},
            {name: "Functions", info: "Functions are reusable blocks of code, defined using def."},
            {name: "Modules", info: "Modules are Python files that can be imported for use."}
        ],
        detailedPoints: [
            "Python installation and IDE setup",
            "Variables and data types",
            "Operators and expressions",
            "Conditional statements",
            "Loops (for, while)",
            "Functions and parameters",
            "Lists, tuples, sets, dictionaries",
            "File handling",
            "Modules and packages",
            "Exception handling",
            "Object-oriented programming",
            "Python libraries (NumPy, Pandas)",
            "Working with JSON and CSV",
            "Basic projects"
        ]
    }
};

// ---------------- Functions ----------------

// Open course
function openCourse(course) {
    const data = courseData[course];

    document.getElementById("courseList").style.display = "none";
    document.getElementById("courseDetails").style.display = "block";
    document.getElementById("detailedCourse").style.display = "none";
    document.getElementById("pointDetails").style.display = "none";

    document.getElementById("courseTitle").innerText = data.title;
    document.getElementById("courseDesc").innerText = data.desc;
    document.getElementById("courseImg").src = data.img;

    let ul = document.getElementById("mainPoints");
    ul.innerHTML = "";
    data.mainPoints.forEach((point, index) => {
        let li = document.createElement("li");
        li.innerHTML = `<span class="link" onclick="showPointDetail('${course}', ${index})">${point.name}</span>`;
        ul.appendChild(li);
    });
}

// Show main point detail
function showPointDetail(course, index) {
    const point = courseData[course].mainPoints[index];

    document.getElementById("courseDetails").style.display = "none";
    document.getElementById("pointDetails").style.display = "block";

    document.getElementById("pointTitle").innerText = point.name;
    document.getElementById("pointDesc").innerText = point.info;
}

// Back to main points
function backToCourseDetails() {
    document.getElementById("pointDetails").style.display = "none";
    document.getElementById("courseDetails").style.display = "block";
}

// Show full detailed course
function showDetailedCourse() {
    const title = document.getElementById("courseTitle").innerText;
    let data;
    for (let key in courseData) {
        if (courseData[key].title === title) {
            data = courseData[key];
            break;
        }
    }
    document.getElementById("courseDetails").style.display = "none";
    document.getElementById("detailedCourse").style.display = "block";

    document.getElementById("detailedTitle").innerText = data.title;

    let ul = document.getElementById("detailedPoints");
    ul.innerHTML = "";
    data.detailedPoints.forEach(point => {
        let li = document.createElement("li");
        li.innerText = point;
        ul.appendChild(li);
    });
}

// Back to course list
function backToCourses() {
    document.getElementById("courseList").style.display = "block";
    document.getElementById("courseDetails").style.display = "none";
    document.getElementById("detailedCourse").style.display = "none";
    document.getElementById("pointDetails").style.display = "none";
}

// Get elements
const getStartedBtn = document.getElementById('getStartedBtn');
const homeInfo = document.getElementById('homeInfo');
const closeInfoBtn = document.getElementById('closeInfoBtn');

// Show info when Get Started clicked
getStartedBtn.addEventListener('click', () => {
    homeInfo.style.display = 'block';
    homeInfo.scrollIntoView({ behavior: 'smooth' });
});

// Close info box
closeInfoBtn.addEventListener('click', () => {
    homeInfo.style.display = 'none';
});
