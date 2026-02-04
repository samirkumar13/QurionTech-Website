import { Code, Zap, Users, Globe, Bot, Smartphone, Cloud, Briefcase } from "../components/icons";

export const COMPANY_DETAILS = {
  name: 'QURION TECHNOLOGY (OPC) PRIVATE LIMITED',
  cin: 'U62020MH2024OPC430960',
  email: 'quriontechnologypvtltd@gmail.com',
  phone: '+91 70667 86417',
  address: 'Registered Office, Akola, Maharashtra, India',
};

export const navLinks = [
  { name: 'Home', path: '/' },
  { name: 'Services', path: '/services' },
  { name: 'Portfolio', path: '/portfolio' },
  { name: 'Training', path: '/training' },
  { name: 'About Us', path: '/about' },
];

export const socialLinks = [
  { platform: 'Facebook', url: '#' },
  { platform: 'Twitter', url: '#' },
  { platform: 'LinkedIn', url: '#' },
];

export const footerLinks = {
  quickLinks: [
    { name: 'Home', path: '/' },
    { name: 'Services', path: '/services' },
    { name: 'Portfolio', path: '/portfolio' },
    { name: 'Training Programs', path: '/training' },
    { name: 'About Us', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ],
  legal: [
    { name: 'Privacy Policy', path: '/privacy-policy' },
    { name: 'Refund & Cancellation Policy', path: '/refund-policy' },
    { name: 'Terms & Conditions', path: '/terms-and-conditions' },
  ],
};

export const homeContent = {
  hero: {
    headline: "Building Digital Solutions for a Smarter Future.",
    subheadline: "An MCA-registered technology company delivering software development, automation solutions, and project-based learning programs.",
    cta1: "Explore Services",
    cta2: "Training Programs",
  },
  highlights: [
    {
      icon: Code,
      title: "Software Development",
      description: "Custom web and mobile applications tailored to your business needs, built with modern technologies for scalability and performance."
    },
    {
      icon: Zap,
      title: "Automation & AI Solutions",
      description: "Streamline your operations and unlock new insights with our intelligent automation and AI-powered solutions."
    },
    {
      icon: Users,
      title: "Project-Based Learning",
      description: "Hands-on training programs designed to bridge the gap between academic knowledge and real-world industry experience for students."
    }
  ],
  learningSection: {
    title: "Learning & Development",
    description: "Our training programs are meticulously designed to provide students with practical, hands-on experience. We focus on real-world projects, guided by industry experts, to build a strong foundation for a successful career in technology. Participants gain valuable skills, develop a professional portfolio, and receive mentorship to navigate the tech landscape.",
    cta: "View Training Programs",
  },
  testimonials: [
    {
      quote: "The project-based learning program was a game-changer. I learned more in these few weeks than in an entire semester of theory.",
      name: "Abhay Kumar",
      title: "Program Participant"
    },
    {
      quote: "Qurion's team delivered a robust automation solution that has significantly improved our workflow efficiency.",
      name: "Suhash Patel",
      title: "Client"
    },
    {
      quote: "The mentors are incredibly knowledgeable and supportive, providing guidance that goes beyond the technical skills.",
      name: "Roshan Singh",
      title: "Program Participant"
    }
  ]
};

export const servicesContent = {
  title: "Our Services",
  subtitle: "We provide end-to-end technology solutions to help your business thrive in the digital age.",
  services: [
    {
      icon: Globe,
      name: "Web Application Development",
      description: "We build responsive, scalable, and secure web applications using modern frameworks like React, Node.js, and Python."
    },
    {
      icon: Bot,
      name: "AI & Automation Solutions",
      description: "Leverage the power of Artificial Intelligence to automate tasks, analyze data, and create intelligent systems for your business."
    },
    {
      icon: Smartphone,
      name: "Mobile App Development",
      description: "Cross-platform mobile applications for iOS and Android that offer a seamless user experience and robust functionality."
    },
    {
      icon: Cloud,
      name: "Cloud Deployment",
      description: "Efficiently deploy and manage your applications on leading cloud platforms like AWS, Google Cloud, and Azure for reliability and scale."
    },
    {
      icon: Briefcase,
      name: "Technical Consulting",
      description: "Expert guidance on technology strategy, architecture, and implementation to help you make informed decisions for your projects."
    }
  ]
};

export const portfolioContent = {
    title: "Our Portfolio",
    subtitle: "A glimpse into the projects and prototypes we've worked on.",
    projects: [
        {
            title: "Web App Prototype – Internal Tool",
            image: "https://placehold.co/600x400/f0f6ff/0052cc?text=WebApp",
            description: [
                "Developed a proof-of-concept for an internal project management dashboard.",
                "Features include task tracking, team collaboration, and progress reporting.",
                "Focused on a clean, intuitive user interface for maximum usability."
            ],
            tools: ["React", "Firebase", "Tailwind CSS", "Vite"]
        },
        {
            title: "AI Automation Project",
            image: "https://placehold.co/600x400/f0f6ff/0052cc?text=AI+Demo",
            description: [
                "Created a script to automate data extraction from various online sources.",
                "Utilized natural language processing (NLP) to categorize and summarize text.",
                "Demonstrated a potential 80% reduction in manual data entry time."
            ],
            tools: ["Python", "Pandas", "Scikit-learn", "Jupyter"]
        },
        {
            title: "Data Analytics Dashboard Trial",
            image: "https://placehold.co/600x400/f0f6ff/0052cc?text=Dashboard",
            description: [
                "Built an interactive dashboard to visualize sales and marketing data.",
                "Integrated multiple data sources into a single, cohesive view.",
                "Enabled filtering and drill-down capabilities for deeper insights."
            ],
            tools: ["Tableau", "SQL", "Python", "Power BI"]
        }
    ]
};

export const trainingContent = {
    title: "Project-Based Training Programs for Students",
    description: "We offer remote, structured, hands-on training programs designed for students seeking practical exposure and real project experience.",
    programs: [
        {
            title: "Web Development Training Program",
            overview: "A comprehensive program covering the entire web development lifecycle, from frontend design to backend logic and deployment.",
            skills: ["HTML5 & CSS3", "JavaScript (ES6+)", "React", "Node.js & Express", "MongoDB", "Git & GitHub", "REST APIs"],
            modules: ["Frontend Foundations", "Advanced React", "Backend & APIs", "Database & Final Project"],
            project: "Build and deploy a full-stack MERN application, such as a social media dashboard or an e-commerce platform."
        },
        {
            title: "Python & Automation Program",
            overview: "Learn the fundamentals of Python and apply them to build powerful automation scripts and tools.",
            skills: ["Python Fundamentals", "Data Structures", "Web Scraping (Beautiful Soup)", "API Integration", "Task Automation"],
            modules: ["Python Basics", "Data Handling", "Automation Techniques", "Final Automation Project"],
            project: "Develop a tool to automate a repetitive task, such as report generation, data collection, or file organization."
        },
        {
            title: "AI/ML Foundations Program",
            overview: "An introduction to the core concepts of Artificial Intelligence and Machine Learning with practical applications.",
            skills: ["Machine Learning Concepts", "Data Preprocessing", "Supervised & Unsupervised Learning", "Python (NumPy, Pandas)", "Scikit-learn"],
            modules: ["Intro to AI & Python", "Data Analysis", "ML Models", "Capstone Project"],
            project: "Build a predictive model using a real-world dataset, such as a spam classifier or a house price predictor."
        },
    ],
    deliverables: [
        "Offer Letter (Training Program)",
        "Weekly Progress Logs",
        "Project Report",
        "Completion Certificate",
        "Mentor Feedback"
    ],
    disclaimer: "Acceptance of certificates for academic requirements depends on the policies of the student’s college or university."
};

export const aboutContent = {
    title: "About Qurion Technology",
    introduction: "QURION TECHNOLOGY (OPC) PRIVATE LIMITED is a technology solutions provider dedicated to helping businesses innovate and grow. We specialize in software development, AI-powered automation, and fostering the next generation of tech talent through our rigorous project-based learning programs.",
    vision: "To be a trusted partner in digital transformation, recognized for our technical excellence and commitment to continuous learning.",
    mission: "To deliver high-quality, scalable technology solutions while empowering students with the practical skills and experience needed to succeed in the tech industry.",
    founder: {
        
        bio: "A passionate technologist with experience in software architecture and product development. Committed to bridging the gap between academic learning and industry demands."
    },
    values: [
        { name: "Integrity", description: "We operate with transparency and honesty in all our engagements." },
        { name: "Innovation", description: "We constantly explore new technologies to deliver cutting-edge solutions." },
        { name: "Learning", description: "We believe in the power of continuous learning for our team, our clients, and our program participants." }
    ]
};
