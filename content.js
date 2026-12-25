// EDIT HERE. Copy one project line to add a new project. Categories are automatic.
// The fields are ["title", "category", "year", "description", "tools", "optional GitHub URL"].
// Keep the comma after each line. Preview by opening index.html in a browser.
const email = "akanksha20628@gmail.com";
const github = "https://github.com/Akanksha9821";
// Put a portrait in this folder and change the empty quotes to "photo.jpg".
const photo = "photo.jpg";
const about = [
  "I’m Akanksha, an electronics and communication engineering student at GITAM in Visakhapatnam. I like working on both sides of a robot, from the circuits that power it to the control algorithms that decide how it moves.",
  "One of my favourite builds was Sea Perch, a little underwater robot I could steer over Wi-Fi. These days I’m working on a mining rover and exploring how a mobile robot can move around people. I’d love to bring that interest in human interaction into assistive robotics.",
];
const intro =
  "At the Max Planck Institute for Intelligent Systems, I worked on how operators can feel a robot’s joint limits through vibration. Now I’m interested in how robots learn manipulation skills from human demonstrations.";
const education =
  "B.Tech in Electronics and Communication Engineering, GITAM · Class of 2027";
const projects = [
  [
    "Leader–follower arm teleoperation",
    "Manipulation",
    "2026",
    "I paired two simulated five-axis Interbotix RX200 arms in Gazebo. My ROS 2 node reads the leader’s joint positions and sends matching commands to the follower.",
    "ROS 2 Humble · Python · Gazebo",
  ],
  [
    "Mining rover mapping",
    "Perception",
    "2026",
    "I connected a Hesai JT16 3D LiDAR to a Raspberry Pi 5, filtered out ceiling returns and projected the point cloud into 2D scans. I used RF2O to estimate motion, built occupancy maps with SLAM Toolbox and monitored the rover remotely in Foxglove.",
    "ROS 2 · LiDAR · RF2O · Foxglove",
  ],
  [
    "Human-aware mobile navigation",
    "Control",
    "2026",
    "I designed a controller for a differential-drive robot that tracks a path while accounting for nearby people. In Webots I compared MPC and nonlinear MPC using tracking error, control effort, task time and minimum separation.",
    "Python · CasADi · Webots",
  ],
  [
    "Sea Perch underwater robot",
    "Embedded",
    "2025",
    "I built a remotely operated underwater vehicle with Wi-Fi controls and live sensor readings. Waterproof ultrasonic sensors measured obstacle distance to within ±5 mm.",
    "ESP · Arduino IoT Cloud",
    github + "/Under-Water-Sea-Perch-Model",
  ],
  [
    "Pneumatic position control",
    "Control",
    "2025",
    "I modeled a pneumatic actuator with air compressibility and friction, then tuned a PID controller. In simulation, the response settled in 358 ms with 3.49% overshoot.",
    "MATLAB · Simulink",
  ],
  [
    "Symmetric FIR filter",
    "Embedded",
    "2025",
    "I used coefficient symmetry to reduce the number of multiplications in a linear-phase digital filter and tested its response to noisy input signals in simulation.",
    "Verilog HDL · Digital signal processing",
  ],
  [
    "5 V regulator PCB",
    "Embedded",
    "GITAM",
    "I designed an onboard power supply for autonomous systems, from circuit simulation and component selection to the PCB layout.",
    "TopSpice · Altium · EasyEDA",
    github + "/PCB-Files",
  ],
  [
    "Underwater vehicle electronics",
    "Embedded",
    "GITAM",
    "I worked on the circuitry and edge computing team for a six-degree-of-freedom autonomous underwater vehicle at the Center for Autonomous Systems.",
    "Electronics · Edge computing",
  ],
];
// Experience entries use ["organization", "role", "period", "description"].
const roles = [
  [
    "Max Planck Institute for Intelligent Systems",
    "Research Intern · Haptic Intelligence Department, Stuttgart",
    "May – Aug 2026",
    "How can an operator feel when a robot joint is approaching its limits? I built a vibrotactile feedback pipeline for teleoperation. I tested it with synthetic signals, integrated joint data from a NAO humanoid and programmed repeatable arm motions to evaluate the cues.",
  ],
  [
    "Center for Autonomous Systems, GITAM",
    "Undergraduate team member · Visakhapatnam",
    "From Jan 2025",
    "I work on sensing, mapping and onboard electronics for field robots. My projects have taken me from debugging serial packets on a mining rover to designing power circuitry for autonomous systems.",
  ],
  [
    "SPARC Aerotech",
    "Embedded Systems Intern · FLEX Avionics",
    "Jun – Aug 2025",
    "I studied embedded C, ARM Cortex-M7 and real-time operating systems, and followed the team’s firmware integration, debugging and validation work.",
  ],
];
// End of portfolio content. No changes needed below.
