// Data extracted from Resume & Portfolio images

const skillsData = [
    {
        category: "Development",
        icon: "fa-code",
        items: ["Front & Back End", "PHP API Backend", "Pure React + DOM", "Mobile App (Flutter/React Native)", "Dart & Flutter"]
    },
    {
        category: "Game & Multimedia",
        icon: "fa-gamepad",
        items: ["Unity 6.2 & C#", "Video & Picture Editing", "Adobe Premiere/After Effects", "Photoshop, Blender, Piskel"]
    },
    {
        category: "System & Tools",
        icon: "fa-server",
        items: ["MySQL / XAMPP / Wamp", "Basic Networking (Bind/Netplan)", "Git Version Control", "Visual Studio / Figma"]
    },
    {
        category: "Core Competencies",
        icon: "fa-brain",
        items: ["Problem Solving", "Computational Thinking", "UI / UX Design", "Teamwork & Trainability"]
    }
];

const projectsData = [
    {
        title: "Web-Based Teacher-Room Tracking System with Real-Time Monitoring and 3D Classroom Visualization",
        type: "Capstone Project",
        date: "November 2025 - Present",
        tech: ["PHP", "ReactJS", "Mysql", "JS", "Bootstrap", "Git", "Blender", "Visual Studio", "Figma", "Socket io"],
        images: [
            "image/Teacher-Room Tracking/Screenshot 2026-07-01 134456.png",
            "image/Teacher-Room Tracking/Screenshot 2026-07-01 135036.png",
            "image/Teacher-Room Tracking/Screenshot 2026-07-01 135139.png",
            "image/Teacher-Room Tracking/638311467_892926050217215_2741885221166264343_n.png"
        ],
        description: "Built a web application to automate faculty attendance and replace the manual paper-checking process handled by student scholars.",
        highlights: [
            "Created a digital Check-In, Check-Mid, and Check-Out system to accurately track teachers even when their class schedules overlap.",
            "Solved GPS location conflicts in multi-story buildings by combining classroom center coordinates with QR code scanning at stairways to verify the exact floor.",
            "Added a request module so teachers can easily ask the Department Admin for schedule changes or the Dean for attendance corrections directly through the system.",
            "Linked backend to a real-time dashboard and a 3D classroom visualizer (using WebSockets) so admins can see room occupancy live."
        ]
    },
    {
        title: "Detention Break Out Mobile & Website Game",
        type: "Paired Project",
        date: "January 2026 - May 2026",
        tech: ["Android", "Website", "C#", "Piskel", "Blender", "Unity", "Visual Studio", "Git"],
        images: [
            "image/Break Out Mobile/Screenshot 2026-07-02 221324.png",
            "image/Break Out Mobile/Screenshot 2026-07-02 221421.png",
            "image/Break Out Mobile/53dec02e-fab7-4216-89c2-8bebafff7270.jpg",
            "image/Break Out Mobile/fda47c7c-705b-49b3-84ff-c8eb75d84d28.jpg"
        ],
        description: "Developed a level-based 2D top-down escape game set inside a school building.",
        highlights: [
            "Programmed core mechanics where two students have to work together to escape the classroom while avoiding AI-controlled teachers and monsters.",
            "Built the game using Unity 6.2 handling sprite animations, scene transitions, and ensuring it runs smoothly on both Android and web browsers."
        ]
    },
    {
        title: "Bakeshop Cashiering App",
        type: "Individual Project",
        date: "March 15, 2025 - March 21, 2025",
        tech: ["Android", "Dart", "Flutter", "Hive", "Git", "Visual Studio"],
        images: [
            "image/Bakeshop Cashiering App/Screenshot 2026-07-09 213659.png",
            "image/Bakeshop Cashiering App/Screenshot 2026-07-09 213936.png",
            "image/Bakeshop Cashiering App/Screenshot 2026-07-09 214226.png"
        ],
        description: "Developed a mobile application providing streamlined point-of-sale features to manage daily bakery transactions and track sales performance.",
        highlights: [
            "Features a comprehensive product management system allowing users to add, edit, and search for items with custom images and pricing.",
            "Includes a sales monitoring dashboard that calculates earnings over custom time periods (daily, weekly, monthly) and identifies best-selling products.",
            "Built with Flutter and Dart utilizing a local Hive database to ensure fast offline-capable data storage and seamless cart processing."
        ]
    }
];
