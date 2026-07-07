// Data extracted from Resume & Portfolio images

const skillsData = [
    {
        category: "Development",
        icon: "fa-code",
        items: ["Front & Back End", "PHP API Backend", "Pure React + DOM", "Mobile App (Flutter/React Native)"]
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
        tech: ["PHP", "ReactJS", "Mysql", "JS", "Bootstrap", "Git", "Blender", "Socket io"],
        image: "image/project1.png", // Ensure you save the dashboard screenshots here
        description: "Built a web application to automate faculty attendance and replace the manual paper-checking process handled by student scholars.",
        highlights: [
            "Created a digital Check-In, Check-Mid, and Check-Out system to accurately track teachers even when their class schedules overlap.",
            "System is strictly for monitoring faculty and staff room-level occupancy, not student tracking.",
            "Implemented strict role-based data flow: Secretaries edit schedules, while Deans manage attendance corrections via request modules.",
            "Solved GPS location conflicts in multi-story buildings by combining classroom center coordinates with QR code scanning.",
            "Linked backend to a real-time dashboard and a 3D classroom visualizer (using WebSockets) so admins can see room occupancy live."
        ]
    },
    {
        title: "Detention Break Out Mobile & Website Game",
        type: "Paired Project",
        date: "January 2026 - May 2026",
        tech: ["Android", "Website", "C#", "Piskel", "Blender", "Unity 6.2"],
        image: "image/project2.png", // Ensure you save the game screenshots here
        description: "Developed a level-based 2D top-down escape game set inside a school building.",
        highlights: [
            "Programmed core mechanics requiring two students to work together to escape the classroom.",
            "Engineered AI-controlled teachers and monsters to act as obstacles.",
            "Handled complete sprite animations (Walking V3, Running Looping), custom game-over scene transitions, and cross-platform optimization for Android and web browsers."
        ]
    },
    {
        title: "POS & Warehouse Inventory System",
        type: "Individual Project",
        date: "June 2025 - December 2025",
        tech: ["Website", "PHP", "JS", "Mysql", "Bootstrap", "Visual Studio"],
        image: "image/project3.png", // Ensure you save the POS screenshots here
        description: "Created a simple and effective web application to handle point-of-sale transactions and track warehouse inventory.",
        highlights: [
            "Focused on making the database lightweight and fast, ensuring daily sales logs and stock level updates process without lag.",
            "Built a clean, responsive UI with Bootstrap and pure JavaScript.",
            "Connected the frontend to a custom PHP API backend running on local Apache."
        ]
    }
];