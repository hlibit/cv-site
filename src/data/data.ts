import type { ContactDataEntity, CVEntityMap, ProjectsDataEntity, } from "../types";

import { TechIconsList } from "./icons";

export const CV_URL = "https://drive.google.com/file/d/1D8Ip7WyaGVvwyPvIKu1C-wMmRjj7TI7W/view?usp=sharing"

export const CV_DATA: CVEntityMap = {
    education: {
        title: "My Education",
        description: "My achievements...",
        data: [
            {
                id: 0,
                year: "2019-2023",
                title: "Automated Mechatronic Systems",
                place: "KPI, Bachelor's",
            },
            {
                id: 1,
                year: "2023-2024",
                title: "Automated Mechatronic Systems",
                place: "KPI, Master's",
            },
            {
                id: 2,
                year: "2023-2023",
                title: "The Ultimate React Course 2023",
                place: "Online Course, udemy",
            },
            {
                id: 3,
                year: "2022-2023",
                title: "Full-Stack Developer",
                place: "Online Course,IT Step Academy",
            },

        ],
    },
    technologies: {
        title: "Technologies",
        description: "Technology stack...",
        data: [
            { title: "React", imageElement: TechIconsList.React },
            { title: "Vite", imageElement: TechIconsList.Vite },
            { title: "Pixi.JS", imageElement: TechIconsList.Pixi },
            { title: "MobX", imageElement: TechIconsList.MobX },
            { title: "JavaScript", imageElement: TechIconsList.Js },
            { title: "TypesScript", imageElement: TechIconsList.TS },
            { title: "Redux", imageElement: TechIconsList.Redux },
            { title: "React Query", imageElement: TechIconsList.Reactquery },
            { title: "HTML 5", imageElement: TechIconsList.HTML5 },
            { title: "CSS 3", imageElement: TechIconsList.CSS },
            { title: "SCSS/SASS", imageElement: TechIconsList.SCSS },
            { title: "Tailwind CSS", imageElement: TechIconsList.Tailwind },
            { title: "Styled Compon-s", imageElement: TechIconsList.Styled },
            { title: "MongoDb", imageElement: TechIconsList.MongoDb },
            { title: "PostgreSQL", imageElement: TechIconsList.PostgreSql },
            { title: "NodeJs", imageElement: TechIconsList.NodeJs },

        ],
    },
    skills: {
        title: "Skills",
        description: "Core skills I use at work.",
        data: {
            soft: [
                "Problem Solving",
                "Willingness to Learn",
                "Stress Resilience",
                "Time Management",
                "Adaptability",
                "Teamwork",
                "Critical Thinking",
                "Active Listening",
                "Creative Approach",
            ]
            ,
            hard: [
                "React.ts",
                "Vite",
                "React Query & Redux",
                "JavaScript (ES6+)",
                "HTMl 5 & CSS 3",
                "Tailwind CSS",
                "Styled Components",
                "MongoDB & PostgreSQL",
                "Node.js & Express.js",
            ],
        }
    },
    me: {
        title: "About Me",
        description: "Briefly about me and my motivation.",
        data: [
            {
                label: "Name",
                value: "Hlib Mazaiev",
            },
            {
                label: "Age",
                value: "24",
            },
            {
                label: "Studying IT",
                value: "4+ years",
            },
            {
                label: "Work Experience",
                value: "2+ years",
            },
            {
                label: "Citizenship",
                value: "Ukraine",
            },
            {
                label: "Languages",
                value: "English [B2], Ukrainian, German [A2]",
            },
        ],
    },

}


export const CONTACTS_DATA: ContactDataEntity = {
    phone: {
        label: "Phone",
        data: '+38 (067) 376 02 82',
        href: "tel:+380673760282",
        iconKey: "FaPhoneAlt"
    },
    mail: {
        label: "Email",
        data: "hlibm2001@gmail.com",
        href: "mailto:hlibm2001@gmail.com",
        iconKey: "IoMail"
    },
    "adress": {
        label: "Address",
        data: "Ukraine, Kyiv",
        iconKey: "FaLocationDot"
    }
}

export const PROJECTS_DATA: ProjectsDataEntity = [
    {
        title: "IGaming",
        description:
            "Some games I worked on as a developer or team member...",
        techStack: "Raact.TS, Pixi.JS, MobX, Spine and more..",
        links: {
            github: null,
        },
        imageUrls: [
            "photosProjects/game_1.webp",
            "photosProjects/game_2.webp",
            "photosProjects/game_3.webp"
        ],
    },
    {
        title: "React Pizza",
        description:
            "Project for ordering pizza online. Features: add pizza to cart, price calculation, view order by ID, geolocation...",
        techStack: "React.js, Tailwind CSS, Redux, React Router ",
        links: {
            github: "https://github.com/hlibit/pizza-proj-react",
        },
        imageUrls: [
            "photosProjects/pizza_1.webp",
            "photosProjects/pizza_2.webp",
        ],
    },

    {
        title: "Mini Hotel",
        description:
            "Commercial website project for a mini-hotel. Features: overview of services, rooms and prices, theme and language switch, gallery with image enlargement, scroll-to-top button...",
        techStack: "React.js, React Router, MUI",
        links: {
            github: null,
            site: "https://harmony-hotel.kyiv.ua/",
        },
        imageUrls: [
            "photosProjects/hotel_1.webp",
            "photosProjects/hotel_2.webp",
            "photosProjects/hotel_3.webp",
        ],
    },

    {
        title: "Training App",
        description:
            "Full-stack workout application with backend-focused development, implementing CRUD operations for profiles and workouts, authentication.",
        techStack:
            "React.js, Express.js, MUI, React Router, MongoDb",
        links: {
            github: "https://github.com/hlibit/training-site",
        },
        imageUrls: [
            "photosProjects/training_1.webp",
            "photosProjects/training_2.webp",
            "photosProjects/training_3.webp",
            "photosProjects/training_4.webp",
        ],
    },

    {
        title: "Booking App",
        description:
            "Project for booking rooms. Features: add, edit, delete rooms, bookings, staff, theme switch, dashboard statistics, authentication.",
        techStack:
            "React.js, Styled Components, React Router, React Query, React Hook Forms, supabase, recharts",
        links: {
            github: "https://github.com/hlibit/the-wild-oasis",
        },
        imageUrls: [
            "photosProjects/booking_1.webp",
            "photosProjects/booking_2.webp",
            "photosProjects/booking_3.webp",
            "photosProjects/booking_4.webp",
        ],
    },
]