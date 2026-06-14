import smartshop from "./images/SmartShop.jpg";
import shopmate from "./images/Shopmate.jpg";
import moodsync from "./images/moodSync.jpg";
import excellence from "./images/projectexcellence.jpg";

export const projects = [
    {
        id: 1,
        title: "SmartShop",

        image: smartshop,

        description:
            "Amazon-inspired full-stack e-commerce platform built using React.js, Tailwind CSS, Spring Boot, Hibernate, JPA and MySQL. Users can browse products, manage carts, authenticate securely and place orders through a responsive interface.",

        tech: [
            "React.js",
            "Tailwind CSS",
            "Spring Boot",
            "Hibernate",
            "JPA",
            "MySQL",
            "REST API",
            "GitHub",
        ],

        features: [
            "Secure User Authentication",
            "Product Catalog Management",
            "Shopping Cart",
            "Order Processing",
            "Responsive Design",
            "REST API Integration",
            "Database Management",
            "Admin Product Control",
        ],

        github:
            "https://github.com/shwetaPatmase/SmartShop",
    },

    {
        id: 2,
        title: "ShopMate",

        image: shopmate,

        description:
            "Java Full Stack E-Commerce Application developed using Spring Boot, Hibernate, JPA, JSP and MySQL for efficient product, customer and order management.",

        tech: [
            "Java",
            "Spring Boot",
            "Hibernate",
            "JPA",
            "JSP",
            "MySQL",
            "MVC",
        ],

        features: [
            "Customer Management",
            "Product Management",
            "Billing System",
            "Shopping Cart",
            "Authentication Module",
            "Order Tracking",
            "Database Integration",
            "Admin Dashboard",
        ],

        github:
            "https://github.com/shwetaPatmase/shopmateSystem-project/tree/main/shopmate_424",
    },

    {
        id: 3,
        title: "MoodSync Music",

        image: moodsync,

        description:
            "Spotify-inspired music recommendation platform that suggests songs according to user mood and emotional preferences, creating a personalized listening experience.",

        tech: [
            "React.js",
            "Spring Boot",
            "MySQL",
            "Tailwind CSS",
            "REST API",
        ],

        features: [
            "Mood-Based Song Recommendation",
            "Personalized Playlist",
            "Music Category Filtering",
            "Modern Responsive UI",
            "User Preference Analysis",
            "Music Dashboard",
            "Dynamic Recommendations",
        ],

        github:
            "https://github.com/shwetaPatmase/moodSync",
    },

    {
        id: 4,
        title: "Project Excellence Navigator",

        image: excellence,

        description:
            "Project management platform designed for educational institutions with duplicate project detection, task allocation and workflow tracking.",

        tech: [
            "HTML",
            "CSS",
            "JavaScript",
            "C#",
            ".NET",
            "MySQL",
        ],

        features: [
            "Duplicate Abstract Detection",
            "30% Similarity Validation",
            "Task Assignment",
            "Project Monitoring",
            "Faculty Dashboard",
            "Student Dashboard",
            "Deadline Tracking",
            "Workflow Management",
        ],

        github:
            "https://github.com/shwetaPatmase/Project-Excellence-Navigator",
    },
];