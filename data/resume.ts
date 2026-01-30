import { Github, Linkedin, Mail, Phone } from "lucide-react";

export const DATA = {
    name: "Dineni Daundasekara",
    initials: "DD",
    url: "https://dineni-portfolio.vercel.app", // Placeholder
    location: "Colombo, Sri Lanka",
    locationLink: "https://www.google.com/maps/place/Colombo,+Sri+Lanka",
    description:
        "Software Engineer Intern with hands-on experience in Angular, React.js, and .NET Core. Passionate about building responsive web applications and scalable backend systems.",
    summary:
        "Hands-on experience in Angular, React.js, HTML, CSS, and JavaScript for building responsive web applications. Practical backend development experience using C#, ASP.NET Core, Node.js, Express.js, and Java MVC architecture, with strong exposure to RESTful API development and full-stack CRUD operations. Proficient in database management using SQL Server (SSMS) and MongoDB. Experienced in mobile application development using Flutter and Kotlin.",
    avatarUrl: "/me.png", // We will need to ask user for an image or use a placeholder
    skills: [
        "React",
        "Next.js",
        "Typescript",
        "Node.js",
        "Express.js",
        "Angular",
        "C#",
        ".NET Core",
        "Java",
        "Spring Boot",
        "Python",
        "PostgreSQL",
        "MongoDB",
        "SQL Server",
        "Flutter",
        "Kotlin",
        "Docker",
        "Git",
    ],
    navbar: [
        { href: "/", icon: null, label: "Home" },
        { href: "#about", icon: null, label: "About" },
        { href: "#experience", icon: null, label: "Experience" },
        { href: "#projects", icon: null, label: "Projects" },
        { href: "#contact", icon: null, label: "Contact" },
    ],
    contact: {
        email: "daundasekaradineni@gmail.com",
        tel: "+94752050397",
        social: {
            GitHub: {
                name: "GitHub",
                url: "https://github.com/DineniDaundasekara",
                icon: Github,
            },
            LinkedIn: {
                name: "LinkedIn",
                url: "http://www.linkedin.com/in/dineni-daundasekara-13118a345",
                icon: Linkedin,
            },
            email: {
                name: "Send Email",
                url: "mailto:daundasekaradineni@gmail.com",
                icon: Mail,
            },
            phone: {
                name: "Call Me",
                url: "tel:+94752050397",
                icon: Phone,
            },
        },
    },
    work: [
        {
            company: "Sri Lanka Telecom",
            href: "https://www.slt.lk",
            badges: [],
            location: "Colombo, Sri Lanka",
            title: "Software Engineer Intern",
            logoUrl: "/slt.png",
            start: "Aug 2025",
            end: "Present",
            description:
                "Developed enterprise-level applications using MERN stack, ASP.NET Core, and Angular, focusing on RESTful APIs, CRUD operations, and database management.",
        },
    ],
    education: [
        {
            school: "Sri Lanka Institute Of Information Technology (SLIIT)",
            href: "https://www.sliit.lk",
            degree: "BSc(Hons) in Information Technology",
            logoUrl: "/sliit.png",
            start: "2023",
            end: "2026",
        },
        {
            school: "Pushpadana Girls' College Kandy",
            href: "",
            degree: "GCE A/L - Bio Science Stream",
            logoUrl: "/school.png",
            start: "2021",
            end: "2021",
        },
    ],
    projects: [
        {
            title: "Enterprise Telecom Monitoring & Performance Management",
            href: "",
            dates: "Internship",
            active: true,
            description:
                "Alarm Monitoring System using MERN Stack and Engineers KPI Management System using Angular, .NET, and SSMS.",
            technologies: [
                "MERN Stack",
                "Angular",
                ".NET",
                "SSMS",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Swarna Bridal Wear Website",
            href: "",
            dates: "University Project",
            active: true,
            description:
                "A bridal wear website built with the MERN stack (React, Mongo DB, Express.js, Node.js).",
            technologies: [
                "React",
                "Node.js",
                "Express.js",
                "MongoDB",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Skill Hub – Skill Sharing Platform",
            href: "",
            dates: "University Project",
            active: true,
            description:
                "A skill sharing platform utilizing Java, Spring Boot, Mongo DB, Express.js, React, and Node.js.",
            technologies: [
                "Java",
                "Spring Boot",
                "React",
                "Node.js",
                "MongoDB",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Pixel-Pulse Gaming Website",
            href: "",
            dates: "University Project",
            active: true,
            description:
                "Gaming website developed with PHP and JavaScript.",
            technologies: [
                "PHP",
                "JavaScript",
                "HTML",
                "CSS",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Online Property Management System",
            href: "",
            dates: "University Project",
            active: true,
            description:
                "Property management system built with Java MVC, J2EE, and MySQL.",
            technologies: [
                "Java",
                "J2EE",
                "MySQL",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Furni-Heaven Furniture Ware Website",
            href: "",
            dates: "University Project",
            active: true,
            description:
                "Furniture website built with the MERN Stack.",
            technologies: [
                "MERN Stack",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Student Teacher Task Management App",
            href: "",
            dates: "Mobile App",
            active: true,
            description:
                "Mobile application for task management built with Flutter and Firebase.",
            technologies: [
                "Flutter",
                "Dart",
                "Firebase",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "Recipe App",
            href: "",
            dates: "Mobile App",
            active: true,
            description:
                "Recipe mobile application built with Flutter and Firebase.",
            technologies: [
                "Flutter",
                "Dart",
                "Firebase",
            ],
            links: [],
            image: "",
            video: "",
        },
        {
            title: "MY-TO-DO Mobile App",
            href: "",
            dates: "Individual | Mobile App",
            active: true,
            description:
                "To-Do list mobile application built with Kotlin, Android Studio, and Room Database.",
            technologies: [
                "Kotlin",
                "Android Studio",
                "Room Database",
            ],
            links: [],
            image: "",
            video: "",
        },
    ],
} as const;
