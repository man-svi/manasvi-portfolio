export interface Project {
  id: string;
  number: string;
  title: string;
  category: string;
  shortDescription: string;
  features: string[];
  techStack: string[];
  statusOrNote?: string;
  defectClasses?: string[];
  datasetInfo?: string;
  eventDetails?: string;
  subProjects?: { title: string; description: string }[];
}

export interface SkillItem {
  name: string;
  subcategory?: string;
  iconName: string;
}

export interface SkillCategory {
  id: string;
  name: string;
  skills: SkillItem[];
}

export interface Achievement {
  id: string;
  organization: string;
  title: string;
  badge: string;
  description: string;
  category: string;
}

export interface LeadershipItem {
  id: string;
  organization: string;
  role: string;
  description: string;
}

export const PERSONAL_INFO = {
  name: "Manasvi Totewar",
  firstGreeting: "HELLO",
  heading: "I'm Manasvi.",
  tagline:
    "Building things I probably shouldn't be debugging at 2 a.m., somewhere between silicon, code, and slightly questionable ideas.",
  description:
    "I enjoy building intelligent applications and exploring the intersection of artificial intelligence, software development and electronics. I turn ideas into practical digital experiences through technology, creativity and engineering.",
  socialLinks: {
    github: "https://github.com/man-svi",
    linkedin: "https://linkedin.com/in/manasvi-totewar-aa2815290",
    email: "totewarmanasvi53@gmail.com",
  },
  heroSimulationPath: "/images/hero-simulation.png",
};

export const TRAIN_WORDS = [
  "RESEARCH",
  "DEVELOP",
  "INNOVATE",
  "DESIGN",
  "BUILD",
  "EXPERIMENT",
  "ENGINEER",
  "CREATE",
];

export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "programming",
    name: "Programming",
    skills: [
      { name: "Python", iconName: "siPython" },
      { name: "C", iconName: "siC" },
      { name: "C++", iconName: "siCplusplus" },
      { name: "Java", iconName: "siOpenjdk" },
      { name: "JavaScript", iconName: "siJavascript" },
    ],
  },
  {
    id: "ai-ml",
    name: "AI & Machine Learning",
    skills: [
      { name: "Machine Learning", iconName: "Brain" },
      { name: "Deep Learning", iconName: "Network" },
      { name: "Scikit-learn", iconName: "siScikitlearn" },
      { name: "TensorFlow", iconName: "siTensorflow" },
      { name: "PyTorch", iconName: "siPytorch" },
      { name: "XGBoost", iconName: "TrendingUp" },
    ],
  },
  {
    id: "gen-ai",
    name: "Generative AI",
    skills: [
      { name: "LLMs", iconName: "MessageSquareCode" },
      { name: "RAG", iconName: "FileSearch" },
      { name: "Prompt Engineering", iconName: "Terminal" },
      { name: "AI Agents", iconName: "Bot" },
      { name: "NLP", iconName: "Languages" },
    ],
  },
  {
    id: "computer-vision",
    name: "Computer Vision",
    skills: [
      { name: "OpenCV", iconName: "siOpencv" },
      { name: "Image Processing", iconName: "ScanLine" },
    ],
  },
  {
    id: "web-dev",
    name: "Web Development",
    skills: [
      { name: "React.js", iconName: "siReact" },
      { name: "HTML5", iconName: "siHtml5" },
      { name: "CSS3", iconName: "siCss" },
      { name: "FastAPI", iconName: "siFastapi" },
      { name: "MongoDB", iconName: "siMongodb" },
    ],
  },
  {
    id: "electronics-vlsi",
    name: "Electronics & VLSI",
    skills: [
      { name: "Verilog", iconName: "Code2" },
      { name: "SystemVerilog", iconName: "FileCode2" },
      { name: "RTL Design", iconName: "Workflow" },
      { name: "FPGA", iconName: "CircuitBoard" },
      { name: "Embedded C", iconName: "Microchip" },
      { name: "STM32", iconName: "siStmicroelectronics" },
      { name: "UART", iconName: "Cable" },
      { name: "SPI", iconName: "ArrowLeftRight" },
      { name: "I2C", iconName: "Share2" },
    ],
  },
  {
    id: "design-tools",
    name: "Design & Tools",
    skills: [
      { name: "Figma", iconName: "siFigma" },
      { name: "Git", iconName: "siGit" },
      { name: "GitHub", iconName: "siGithub" },
      { name: "VS Code", iconName: "SquareCode" },
      { name: "Google Colab", iconName: "siGooglecolab" },
      { name: "Streamlit", iconName: "siStreamlit" },
      { name: "Vivado", iconName: "Layers" },
      { name: "MATLAB", iconName: "Binary" },
      { name: "KiCad", iconName: "siKicad" },
    ],
  },
];

export const PROJECTS: Project[] = [
  {
    id: "drift-sense",
    number: "01",
    title: "Drift-Sense — AI-Powered Navigation Error Recovery for Wafer Inspection Tools",
    category: "AI / Computer Vision / Semiconductor Engineering",
    shortDescription:
      "An AI-assisted image-processing prototype designed to identify and correct navigation errors in semiconductor wafer inspection through reference-based FinFET SEM image matching and geometric correction.",
    features: [
      "Reference-based image matching",
      "FinFET SEM image processing",
      "Image registration and alignment",
      "Geometric correction",
      "Patch-based matching",
      "Interactive dashboard",
      "Navigation error recovery workflow",
    ],
    techStack: ["Python", "OpenCV", "NumPy", "Pandas", "Streamlit", "Plotly"],
    statusOrNote:
      "Prototype based on synthetic image data. Developed for proof-of-concept semiconductor navigation recovery.",
  },
  {
    id: "exosense-ai",
    number: "02",
    title: "ExoSense AI — AI-Powered Exoplanet Detection & Astronomical Signal Analysis",
    category: "AI / Machine Learning / Signal Processing",
    shortDescription:
      "An AI-based project exploring the detection of potential exoplanet transit signals from noisy astronomical light curves. The project combines machine learning, digital signal processing and electronics-inspired noise analysis to distinguish potential transit patterns from false positives.",
    features: [
      "Astronomical light curve preprocessing",
      "Noise characterisation and denoising",
      "BLS periodic transit detection",
      "AI-based signal classification",
      "Transit depth estimation",
      "Orbital period analysis",
      "Transit duration",
      "Signal-to-noise ratio analysis",
      "Explainable AI",
      "Electronics-inspired noise modelling",
      "Exploration of FPGA-compatible processing architecture",
    ],
    techStack: [
      "Python",
      "NumPy",
      "Pandas",
      "SciPy",
      "Astropy",
      "Lightkurve",
      "Scikit-learn",
      "XGBoost",
      "PyTorch/TensorFlow",
      "Plotly",
      "Streamlit",
      "Verilog",
    ],
    statusOrNote: "Under development. Exploration of FPGA-compatible processing architecture.",
  },
  {
    id: "fpga-link",
    number: "03",
    title: "FPGA-Link — AI-Assisted FPGA–PC Communication Fault Diagnosis",
    category: "Machine Learning / Software / Digital Systems",
    shortDescription:
      "A machine-learning-based system designed to diagnose communication faults between an FPGA and a PC using communication parameters and simulated fault scenarios.",
    features: [
      "Synthetic communication dataset",
      "Machine learning classification",
      "Communication parameter analysis",
      "Fault prediction",
      "Streamlit dashboard",
      "Result visualisation",
      "Simulation-mode testing",
    ],
    techStack: ["Python", "Scikit-learn", "Random Forest", "Streamlit", "Pandas", "NumPy"],
    statusOrNote:
      "Currently uses synthetic data in simulation mode. Investigating fault categories: normal communication, packet loss, bit error / noise, high latency, baud rate mismatch, and clock mismatch.",
  },
  {
    id: "wafer-defect-cnn",
    number: "04",
    title: "Semiconductor Wafer Defect Classification Using CNN",
    category: "Deep Learning / Computer Vision / Semiconductor Manufacturing",
    shortDescription:
      "A convolutional neural network-based machine learning project designed to classify semiconductor wafer defect patterns using wafer-map images.",
    features: [
      "Wafer-map preprocessing",
      "Image resizing to 32 × 32",
      "Normalisation",
      "CNN model development",
      "Four-class defect classification",
      "Model evaluation",
      "Confusion matrix visualisation",
    ],
    techStack: ["Python", "TensorFlow", "Keras", "NumPy", "Pandas", "Scikit-learn", "Matplotlib", "Google Colab"],
    datasetInfo: "Processed subset of the WM-811K dataset containing 2,000 samples.",
    defectClasses: ["Center", "Edge-Loc", "Edge-Ring", "Scratch"],
    statusOrNote:
      "Reported test accuracy: 78% on the implemented experiment. Future scope: More defect classes, data augmentation, model tuning, lot-based evaluation and prediction interface.",
  },
  {
    id: "icon-26",
    number: "05",
    title: "ICON 26.0 — Interactive Technology Event Website",
    category: "Frontend Development / Web Design",
    shortDescription:
      "An interactive and responsive website developed for a technical college event, providing structured event information, an engaging interface and smooth navigation.",
    features: [
      "Event information",
      "Interactive interface",
      "Event discovery",
      "Structured content",
      "Responsive design",
      "Smooth navigation",
    ],
    techStack: ["React", "JavaScript", "HTML5", "CSS3", "Vite"],
    eventDetails: "9 events, 06/07/08 August 2026.",
  },
  {
    id: "lore",
    number: "06",
    title: "Lore — Frontend Development & UI/UX Design Project",
    category: "Frontend Development / UI/UX",
    shortDescription:
      "A digital product and interface design project focused on visual consistency, intuitive interface structure and engaging user experiences.",
    features: [
      "UI design",
      "Visual hierarchy",
      "Layout and typography",
      "Interaction design",
      "Frontend presentation",
      "User experience",
    ],
    techStack: ["Figma", "React", "Tailwind CSS", "UI/UX Architecture"],
  },
  {
    id: "restaurant-redesign",
    number: "07",
    title: "Local Restaurant Website Redesign",
    category: "UI/UX / Web Design",
    shortDescription:
      "A website redesign concept focused on presenting a restaurant's identity, menu and essential information through a clean, responsive and user-friendly interface.",
    features: [
      "Visual identity",
      "Layout design",
      "Menu presentation",
      "Information architecture",
      "User experience",
      "Responsive design",
    ],
    techStack: ["Figma", "UI Design", "Information Architecture", "Prototyping"],
    statusOrNote: "Website redesign concept and interface study.",
  },
  {
    id: "budget-dashboard",
    number: "08",
    title: "Personal Finance & Budgeting Dashboard",
    category: "UI/UX / Dashboard Design",
    shortDescription:
      "A dashboard design concept for presenting income, expenses, budgets and financial insights through an organised and user-friendly interface.",
    features: [
      "Dashboard layout",
      "Data visualisation",
      "Income and expense presentation",
      "Budget tracking interface",
      "Information hierarchy",
      "User-friendly presentation",
    ],
    techStack: ["Figma", "Dashboard UX", "Data Visualisation", "Design Systems"],
    statusOrNote: "Dashboard design concept exploring clean financial clarity and hierarchy.",
  },
  {
    id: "pwm-generator",
    number: "09",
    title: "PWM Generator — Digital Pulse Width Modulation Using Verilog",
    category: "Digital Design / RTL / VLSI",
    shortDescription:
      "A digital design project implementing pulse width modulation using Verilog HDL, exploring counter-based logic and duty-cycle control.",
    features: [
      "Verilog-based PWM generation",
      "Duty-cycle control",
      "Counter-based logic",
      "RTL design",
      "Simulation and verification",
    ],
    techStack: ["Verilog HDL", "RTL Design", "FPGA Tools"],
  },
  {
    id: "embedded-systems",
    number: "10",
    title: "Embedded Systems Projects — Microcontroller-Based Hardware Applications",
    category: "Embedded Systems / Electronics",
    shortDescription:
      "A collection of microcontroller-based applications involving embedded programming, sensor interfacing and peripheral control.",
    features: [
      "Automatic Night Light Detection Sensor: LDR, transistor, LED and basic PCB implementation",
      "Renesas Microcontroller Applications: LED blinking, traffic light, seven-segment display and sensor interfacing",
      "LPC2148 Interfacing: Microcontroller peripheral interfacing and embedded programming",
    ],
    subProjects: [
      {
        title: "Automatic Night Light Detection Sensor",
        description: "LDR, transistor, LED and basic PCB implementation.",
      },
      {
        title: "Renesas Microcontroller Applications",
        description: "LED blinking, traffic light, seven-segment display and sensor interfacing.",
      },
      {
        title: "LPC2148 Interfacing",
        description: "Microcontroller peripheral interfacing and embedded programming.",
      },
    ],
    techStack: ["Embedded C", "STM32", "Renesas RL78/G23", "LPC2148", "Sensors", "Microcontroller Tools"],
  },
];

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: "ach-1",
    organization: "IIT Guwahati",
    title: "D-Frame Visual Identity Hackathon",
    badge: "2nd Runner-Up",
    description:
      "Designed the visual identity and UX architecture for an emergency healthcare application, focusing on communication flow, visual presentation and user experience.",
    category: "Design & UX Hackathon",
  },
  {
    id: "ach-2",
    organization: "Smart India Hackathon 2025",
    title: "Smart India Hackathon",
    badge: "Finalist",
    description:
      "Participated in a national-level innovation challenge focused on eDNA taxonomy and biodiversity, contributing to UI/UX design and frontend development to translate a technical concept into an accessible digital experience.",
    category: "National-Level Innovation Hackathon",
  },
  {
    id: "ach-3",
    organization: "SEMICON India",
    title: "SEMICON India Hackathon",
    badge: "Participant",
    description:
      "Participated in a technical hackathon focused on semiconductor technology and engineering innovation.",
    category: "Semiconductor & Hardware",
  },
  {
    id: "ach-4",
    organization: "Tata Technologies",
    title: "Tata InnoVent '27",
    badge: "Participant",
    description:
      "Participated in an innovation initiative exploring engineering concepts and technology-driven problem solving.",
    category: "Engineering Innovation",
  },
];

export const LEADERSHIP_ITEMS: LeadershipItem[] = [
  {
    id: "lead-1",
    organization: "CODSOFT",
    role: "UI/UX Design Intern",
    description:
      "Worked on UI/UX design concepts, user-focused interface design, visual communication and design principles.",
  },
  {
    id: "lead-2",
    organization: "ICON 26.0",
    role: "Organizing Committee",
    description: "Contributed to event organisation, coordination, execution and digital presence.",
  },
  {
    id: "lead-3",
    organization: "EESA",
    role: "Student Association",
    description:
      "Participated in student community activities, technical engagement and collaborative initiatives.",
  },
  {
    id: "lead-4",
    organization: "TEDx Nagpur",
    role: "Participant, Volunteer & Organizing Committee",
    description:
      "Participated, volunteered, and contributed as a member of the organizing committee, supporting event coordination and execution.",
  },
  {
    id: "lead-5",
    organization: "Vidarbha Literature Festival (VLF)",
    role: "Organizing Team Member",
    description:
      "Served as an organizing team member, handling both technical and stage work during the festival.",
  },
];

export const ACADEMIC_INFO = {
  heading: "ACADEMIC FOUNDATION",
  degree: "Bachelor of Technology — Electronics Engineering (VLSI)",
  institution: "Yeshwantrao Chavan College of Engineering",
  duration: "2023–Present",
};
