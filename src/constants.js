// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import sassLogo from './assets/tech_logo/sass.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import angularLogo from './assets/tech_logo/angular.png';
import reduxLogo from './assets/tech_logo/redux.png';
import nextjsLogo from './assets/tech_logo/nextjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import materialuiLogo from './assets/tech_logo/materialui.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import springbootLogo from './assets/tech_logo/springboot.png';
import nodejsLogo from './assets/tech_logo/nodejs.png';
import expressjsLogo from './assets/tech_logo/express.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import mongodbLogo from './assets/tech_logo/mongodb.png';
import firebaseLogo from './assets/tech_logo/firebase.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import postmanLogo from './assets/tech_logo/postman.png';
import mcLogo from './assets/tech_logo/mc.png';
import figmaLogo from './assets/tech_logo/figma.png';
import netlifyLogo from './assets/tech_logo/netlify.png';
import vercelLogo from './assets/tech_logo/vercel.png';
import postgreLogo from './assets/tech_logo/postgre.png';
import csharpLogo from './assets/tech_logo/csharp.png';

// Experience Section Logo's
import pumoLogo from './assets/company_logo/pumo.png';


// Education Section Logo's
import srmLogo from './assets/education_logo/srm.jpg';
import skascLogo from './assets/education_logo/skasc.jpg';
import kvmhssLogo from './assets/education_logo/kvmhss.jpg';

// Project Section Logo's
import smartBikeLogo from './assets/work_logo/Smart_Bike_Care_System.png';
import tfcLogo from './assets/work_logo/TFC.png';
import foodDeliveryLogo from './assets/work_logo/food_app.png';
import travelLogo from './assets/work_logo/ai_travel.png';
import crudLogo from './assets/work_logo/CRUD_Bootstrap.png';
import reactCrudLogo from './assets/work_logo/React_CRUD.png';
// import cmLogo from './assets/work_logo/cm.png';
// import imagesearchLogo from './assets/work_logo/image_search.png';
// import removebgLogo from './assets/work_logo/remove_bg.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
      { name: 'Material UI', logo: materialuiLogo },
      // { name: 'Redux', logo: reduxLogo },

      // { name: 'Angular', logo: angularLogo },
      // { name: 'SASS', logo: sassLogo },
      // { name: 'Next JS', logo: nextjsLogo },
      // { name: 'Tailwind CSS', logo: tailwindcssLogo },
      // { name: 'GSAP', logo: gsapLogo },    

    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'Springboot', logo: springbootLogo },
      { name: 'MySQL', logo: mysqlLogo },
      { name: 'Node JS', logo: nodejsLogo },
      { name: 'Firebase', logo: firebaseLogo },


      // { name: 'Express JS', logo: expressjsLogo },
      // { name: 'MongoDB', logo: mongodbLogo },
      // { name: 'PostgreSQL', logo: postgreLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'Java', logo: javaLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      // { name: 'Python', logo: pythonLogo },
      // { name: 'C', logo: cLogo },
      // { name: 'C++', logo: cppLogo },
      // { name: 'C-Sharp', logo: csharpLogo },
      // { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Postman', logo: postmanLogo },
      { name: 'Vercel', logo: vercelLogo },
      { name: 'Netlify', logo: netlifyLogo },
      { name: 'Figma', logo: figmaLogo },
      // { name: 'Compass', logo: mcLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: pumoLogo,
    role: "Java Fullstack Developer Intern",
    company: "Pumo Technovation",
    date: "1st April 2026 - 31st October 2026",
    desc: "Developed and maintained web applications using Java Full Stack technologies. Worked on frontend development using HTML, CSS, JavaScript, and React JS. Implemented backend functionality using Java, Spring Boot, and RESTful APIs. Worked with MySQL for database management, performed CRUD operations, and collaborated with team members to develop responsive and scalable web applications.",
    skills: [
      "Java",
      "Spring Boot",
      "Spring MVC",
      "Hibernate",
      "JDBC",
      "MySQL",
      "HTML",
      "CSS",
      "JavaScript",
      "React JS",
      "REST APIs",
      "Git",
      "GitHub",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: srmLogo,
    school: "SRM Institute of Science and Technology, Kattankulathur,Chennai",
    date: "July 2025 - Apr 2027",
    grade: "9.41 CGPA",
    desc: "Currently pursuing a Master of Computer Applications (MCA) at SRM Institute of Science and Technology. Developing strong knowledge in programming, software development, and computer science fundamentals. Learning subjects such as Java Programming, Data Structures, Database Management Systems, Web Technologies, Software Engineering, and Cloud Computing. Gaining practical experience through academic projects and hands-on development using Java, Spring Boot, React JS, and MySQL.",
    degree: "Master of Computer Applications - MCA",
  },
  {
    id: 1,
    img: skascLogo,
    school: "Sri Krishna Arts and Science College, Coimbatore",
    date: "July 2022 - Apr 2025",
    grade: "82.1%",
    desc: "Completed a Bachelor of Computer Applications (BCA) at Sri Krishna Arts and Science College, Coimbatore. Gained a strong foundation in programming, computer applications, and software development. Studied subjects including Java Programming, Data Structures, Database Management Systems, Web Technologies, Computer Networks, and Software Engineering. Developed problem-solving and programming skills through practical assignments, academic projects, and hands-on learning.",
    degree: "Bachelor of Computer Applications - BCA",
  },
  {
    id: 2,
    img: kvmhssLogo,
    school: "Kongu Vellalar Matriculation Hr Sec School, Vellakovil,Tiruppur",
    date: "Apr 2017 - March 2018",
    grade: "66.5%",
    desc: "Completed Class XII at Kongu Vellalar Matriculation Higher Secondary School, Vellakovil, Tiruppur, under the Tamil Nadu State Board. Studied Physics, Chemistry, and Mathematics (PCM) along with Computer Science. Developed a strong foundation in mathematical concepts, analytical thinking, and computer science fundamentals.",
    degree: "State Board(XII) - PCM with Computer Science",
  },
  {
    id: 3,
    img: kvmhssLogo,
    school: "Kongu Vellalar Matriculation Hr Sec School, Vellakovil,Tiruppur",
    date: "june 2019 - March 2020",
    grade: "86.2%",
    desc: "Completed Class X at Kongu Vellalar Matriculation Higher Secondary School, Vellakovil, Tiruppur, under the Tamil Nadu State Board. Gained a strong foundation in Mathematics, Science, English, and other core subjects. Developed problem-solving, analytical thinking, and basic computer knowledge.",
    degree: "State Board(X)",
  },
];

export const projects = [
  {
    id: 0,
    title: "Smart Bike Care System",
    description:
      "A full-stack web application designed to help bike owners manage their vehicle information and maintenance activities efficiently. Users can register their bikes, track service history, monitor odometer readings, receive maintenance reminders, estimate bike health, and manage important vehicle documents. Developed using React JS for the frontend, Java Spring Boot for backend services, and MySQL for database management, with REST APIs for seamless communication.",
    image: smartBikeLogo,
    tags: [
      "React JS",
      "Java",
      "Spring Boot",
      "MySQL",
      "Hibernate",
      "REST APIs",
      "HTML",
      "CSS",
      "JavaScript",
      "Google Maps API"
    ],
    github: "https://github.com/manojs11/smart-bike-care",
    webapp: "https://smartbikecare.vercel.app/",
  },
  {
    id: 1,
    title: "TFC Nation - Restaurant Website",
    description:
      "Developed a responsive restaurant website to showcase food products, services, company information, and contact details. Designed Home, About Us, Products, Services, and Contact sections using HTML5 and CSS3 with a clean and user-friendly layout. Implemented responsive styling, intuitive navigation, attractive images, product details, and service information to provide a smooth browsing experience.",
    image: tfcLogo,
    tags: [
      "HTML5",
      "CSS3",
      "Responsive Web Design"
    ],
    github: "https://github.com/manojs11/TFC_Nation",
    webapp: "https://tfc-nation123.vercel.app/",
  },
  {
    id: 2,
    title: "Food Delivery App",
    description:
      "A food delivery web application designed to provide users with a convenient online food ordering experience. The application focuses on browsing food items, exploring menus, managing cart items, and providing a smooth and user-friendly interface. Developed with a focus on responsive design, interactive components, and an intuitive user experience.",
    image: foodDeliveryLogo,
    tags: [
      "React JS",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Responsive Web Design"
    ],
    github: "https://github.com/manojs11/Food-delivery-application",
    webapp: "https://food-delivery-app-123.vercel.app/",
  },
  {
    id: 3,
    title: "User Management System - React CRUD Application",
    description:
      "Developed a responsive user management application using React JS to perform CRUD (Create, Read, Update, and Delete) operations. Implemented dynamic data handling using React Hooks and integrated REST APIs using Axios to manage user records. Designed reusable components and an interactive user interface to add, view, update, and delete user information efficiently. Deployed the application on Vercel for online access.",
    image: reactCrudLogo,
    tags: [
      "React JS",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Axios",
      "REST APIs",
      "React Hooks",
      "Vite",
      "Vercel"
    ],
    github: "https://github.com/manojs11/CRUD_Application_React.js_and_Node.js",
    webapp: "https://react-crud-frontend-123.vercel.app/",
  },
  {
    id: 4,
    title: "AI Travel Planning Assistant",
    description:
      "Developed an AI-powered mobile application using React Native to simplify trip planning and generate personalized travel itineraries. Implemented itinerary generation, route planning, and personalized travel recommendations based on user preferences and requirements. Integrated AI-powered suggestions to help users explore destinations and organize their trips efficiently, providing a smooth and user-friendly travel planning experience.",
    image: travelLogo,
    tags: [
      "React Native",
      "JavaScript",
      "Expo",
      "Firebase",
      "Firestore",
      "Google Maps API",
      "Gemini AI"
    ],
    github: "https://github.com/manojs11/AI-Integrated-Travel-Planner",
    webapp: "",
  },
  {
    id: 5,
    title: "User Management System - CRUD Application",
    description:
      "Developed a responsive user management application using HTML5, CSS3, Bootstrap 5, and Vanilla JavaScript. Implemented CRUD (Create, Read, Update, and Delete) operations to manage user records efficiently. Used JavaScript Local Storage for data persistence and added image upload functionality to store and display user profile images. Designed an interactive interface with Bootstrap tables, modals, and forms for seamless user data management.",
    image: crudLogo,
    tags: [
      "HTML5",
      "CSS3",
      "Bootstrap 5",
      "JavaScript",
      "Local Storage",
      "CRUD Operations"
    ],
    github: "https://github.com/manojs11/Bootstrap_Crud_Operation",
    webapp: "https://bootstrapcrudoperation.vercel.app/",
  }
];  