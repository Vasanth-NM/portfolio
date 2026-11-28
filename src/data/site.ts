export const site = {
  name: "Vasanthkumar N",
  shortName: "Vasanthkumar",
  monogram: "VN",
  role: "Final-year Mechanical Engineering student",
  tagline: "CAD · FEA · IIoT Digital Twins",
  headline: "Mechanical design, instrumented.",
  intro:
    "I'm Vasanthkumar N, a final-year Mechanical Engineering student at Kamaraj College of Engineering & Technology. I design mechanical systems in CAD, validate them with FEA — then instrument them with sensors and telemetry to prove they work.",
  availability: "Available for 2027 graduate roles & internships",
  seeking: [
    "Design Engineering",
    "Manufacturing Engineering",
    "Industrial IoT / Smart Manufacturing",
  ],
  location: "Madurai, Tamil Nadu, India",
  relocation: "Open to relocation across India",
  college: "Kamaraj College of Engineering & Technology",
  degree: "B.E. Mechanical Engineering",
  graduation: "2027",
  email: "vasanth19102005@gmail.com",
  phone: "+91 6369797334",
  phoneHref: "+916369797334",
  whatsapp:
    "https://wa.me/916369797334?text=Hi%20Vasanthkumar%2C%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect!",
  linkedin: "https://www.linkedin.com/in/vasanthkumarn1910",
  github: "https://github.com/Vasanth-NM",
  resume: "resume.pdf",
  repo: "https://github.com/Vasanth-NM/portfolio",
};

export const stats = [
  { value: "4", label: "Engineering projects", detail: "CAD, FEA & IIoT" },
  { value: "2", label: "Industrial exposures", detail: "Plant & shop floor" },
  { value: "5", label: "Certifications", detail: "Incl. NPTEL Elite" },
  { value: "2027", label: "Graduating", detail: "B.E. Mechanical" },
];

export const pillars = [
  {
    index: "01",
    icon: "cube",
    title: "Precision design",
    subtitle: "3D CAD & FEA simulation",
    body: "Parametric assemblies in Creo, Fusion 360 and CATIA V5, validated with ANSYS static structural, thermal and modal analysis.",
  },
  {
    index: "02",
    icon: "wifi",
    title: "Smart telemetry",
    subtitle: "IIoT & applied machine learning",
    body: "ESP8266 microcontrollers, ADXL345 vibration and DS18B20 temperature sensing, with a Random Forest model for fault classification.",
  },
  {
    index: "03",
    icon: "layers",
    title: "Digital twins",
    subtitle: "3D visualisation & MSME innovation",
    body: "A Firebase-to-Unity 3D dashboard that brings affordable Industry 4.0 predictive maintenance to small manufacturers.",
  },
];

export type Skill = { name: string; level: string };
export type SkillGroup = {
  title: string;
  icon: string;
  description: string;
  skills: Skill[];
};

export const skillGroups: SkillGroup[] = [
  {
    title: "CAD software",
    icon: "cube",
    description:
      "3D parametric modelling, assembly design, surface modelling and 2D drafting.",
    skills: [
      { name: "AutoCAD (2D drafting)", level: "Advanced" },
      { name: "PTC Creo (3D CAD)", level: "Certified" },
      { name: "Autodesk Fusion 360", level: "Advanced" },
      { name: "CATIA V5", level: "Certified" },
    ],
  },
  {
    title: "Simulation & FEA",
    icon: "chart",
    description:
      "Structural, thermal, dynamic and modal simulation with defined boundary conditions.",
    skills: [
      { name: "ANSYS Static Structural", level: "Proficient" },
      { name: "ANSYS Steady / Thermal", level: "Proficient" },
      { name: "ANSYS Modal Analysis", level: "Proficient" },
    ],
  },
  {
    title: "IIoT & digital twins",
    icon: "wifi",
    description:
      "Sensor telemetry, cloud databases, ML prediction and 3D visualisation.",
    skills: [
      { name: "ESP8266 microcontrollers", level: "Hands-on" },
      { name: "ADXL345 & DS18B20", level: "Telemetry" },
      { name: "Random Forest ML", level: "Python" },
      { name: "Firebase & Unity 3D", level: "Integration" },
    ],
  },
  {
    title: "Manufacturing & QC",
    icon: "factory",
    description:
      "Production planning, CNC G-code programming and geometric dimensioning.",
    skills: [
      { name: "CNC programming", level: "NTTF certified" },
      { name: "GD&T tolerancing", level: "Applied" },
      { name: "Metrology & inspection", level: "Applied" },
    ],
  },
  {
    title: "3D rendering & media",
    icon: "palette",
    description:
      "Product rendering, animation, asset modelling and video production.",
    skills: [
      { name: "Blender (3D render)", level: "Intermediate" },
      { name: "DaVinci Resolve", level: "Intermediate" },
    ],
  },
  {
    title: "Core strengths",
    icon: "lightbulb",
    description:
      "Problem solving, collaborative design and product lifecycle development.",
    skills: [
      { name: "Problem solving", level: "Strength" },
      { name: "Creative thinking", level: "Strength" },
      { name: "Team collaboration", level: "Strength" },
      { name: "3D part modelling", level: "Strength" },
    ],
  },
];

export const experience = [
  {
    kind: "Industrial project",
    title: "IoT / RFID sewing performance tracking",
    org: "Pentagon Apparels Unit II, Virudhunagar",
    status: "Deploying",
    body: "Implemented real-time operator-level output tracking using ESP8266 modules and RFID card readers. Integrated live web dashboards so supervisors can detect bottlenecks instantly.",
    tags: ["ESP8266", "RFID", "Shop-floor IoT", "Live dashboard"],
  },
  {
    kind: "Internship · 15 days",
    title: "Paint shop operations",
    org: "Schwing Stetter India Pvt Ltd",
    status: "Completed",
    body: "Studied end-to-end industrial surface preparation, coating application and curing stages. Observed quality-control checkpoints for finish consistency, defect identification and industrial safety compliance.",
    tags: ["Surface preparation", "Coating", "Quality control", "Safety"],
  },
];

export const certifications = [
  {
    title: "NPTEL Elite Certificate — Product Design & Manufacturing",
    issuer: "IIT Kanpur / SWAYAM",
  },
  {
    title: "Industrial Internet of Things (IIoT) Training",
    issuer: "Hands-on training, SASTRA University, Thanjavur",
  },
  {
    title: "CATIA V5 Certification",
    issuer: "Kamaraj College of Engineering & Technology",
  },
  {
    title: "Advanced Creo (3D CAD)",
    issuer: "Udemy Professional Certificate",
  },
  {
    title: "CNC Programming Training",
    issuer: "NTTF, Bangalore",
  },
];

export const awards = [
  {
    title: "2nd Prize — Technical Quiz",
    issuer: "Yuvasakthi National Technical Symposium, NPR College",
  },
  {
    title: "3rd Prize — SkyForge Event",
    issuer: "Euphoria Techno Management Meet, Kalasalingam Academy",
  },
  {
    title: "2nd Prize — SkyForge Event (2026)",
    issuer: "Euphoria Techno Management Meet, Kalasalingam Academy",
  },
  {
    title: "ISTE Student Member",
    issuer: "Indian Society for Technical Education (SM No. 11709, 2025–2027)",
  },
];

export const nav = [
  { label: "Work", href: "/projects" },
  { label: "About", href: "/about" },
  { label: "Experience", href: "/#experience" },
  { label: "Credentials", href: "/#credentials" },
  { label: "Contact", href: "/contact" },
];
