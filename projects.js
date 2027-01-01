    const projects = [
      {
        title: "TraceLab MSO Pro — Headless USB-C Mixed-Signal Oscilloscope",
        category: "hardware",
        tags: ["Mixed-Signal PCB", "4-Layer", "KiCad", "STM32G4", "LTspice", "DFM"],
        description: "A headless 2-channel oscilloscope and 8-channel logic analyzer designed to pair with a custom desktop PC app for waveform capture, FFT spectrum analysis, and protocol decoding. Built around a bare-metal STM32G474 on a partitioned 4-layer PCB, it features relay-switched AC/DC coupling and 1X/10X attenuators, ±30 V input protection, a buffered ~536 kHz analog front-end, and onboard bipolar analog rails.",
        links: [{ text: "Github Repo", url: "#" }, {text: "Documentation", url: "#"}],
        imageUrl: "images/MSO-pcb.png",
        imageAlt: ""
      },
      {
        title: "Hybrid Buck-Linear Low-Noise Bench Power Supply",
        category: "hardware",
        tags: ["Power Electronics", "4-Layer", "KiCad", "LTspice", "Analog"],
        description: "A multi-rail bench power supply (18-24 V DC input). Pairs a switching buck pre-regulator with a low-noise linear post-regulator to provide an adjustable 1.25-15 V (1 A) low-ripple output alongside fixed +5 V and +3.3 V auxiliary rails, with current limiting, reverse-polarity protection, and probe test points.",
        links: [{ text: "Github Repo", url: "#" }, {text: "Documentation", url: "#"}],
        imageUrl: "images/power-supply.png",
        imageAlt: ""
      },
      {
        title: "TARC Active Airbrakes Controller & Simulator",
        category: "aerospace",
        tags: ["Python", "Control Systems", "Rocketry", "Raspberry Pi"],
        description: "A python active apogee control system and 1D/2D flight simulator for a TARC model rocket. Uses a Raspberry Pi Zero (50–100 Hz) with BMP581 barometer, BMI088 IMU, and KST X10 Mini servo. Combines a 3-state Kalman filter, analytical apogee predictor, inverse-drag control law with safety lockouts, and a CSV system-identification pipeline, achieving 90.7% of flights within ±5 ft across 300 Monte Carlo trials.",
        links: [{ text: "Github Repo", url: "https://github.com/matsunaaa/Active-control-simulator" }],
        imageUrl: "images/active-control.png",
        imageAlt: ""
      },
      {
        title: "TraceLab Studio",
        category: "hardware",
        tags: ["Mixed-Signal PCB", "4-Layer", "KiCad", "STM32G4", "LTspice", "DFM"],
        description: "Software platform for TraceLab bench instruments. One application that hosts an oscilloscope, a logic analyzer, and an FFT spectrum analyzer, with a shared time base, measurement engine, and recording workflow.",
        links: [{ text: "Github Repo", url: "#" }, {text: "Documentation", url: "#"}],
        imageUrl: "images/tracelab-studio.png",
        imageAlt: ""
      },
      {
        title: "Autonomous Vision-Guided Delivery UAV",
        category: "aerospace",
        tags: ["Python", "Pixhawk Cube", "Raspberry Pi"],
        description: "A quadcopter integrating a Pixhawk flight controller with a Raspberry Pi companion computer for real-time computer vision and automated payload delivery.",
        links: [{ text: "Documentation", url: "drone.html" }],
        imageUrl: "images/drone.jpg",
        imageAlt: "image of drone"
      },
      {
        title: "Constraint Based Rocketry Fin Generator",
        category: "aerospace",
        tags: ["Python", "Rocketry"],
        description: "A constraint based rocket fin generator that outputs the optimal rocket fin design for input dimensions, involving stability analysis (Barrowman's method), flutter analysis, and drag estimation.",
        links: [{ text: "GitHub Repo", url: "https://github.com/matsunaaa/fin-generator" }],
        imageUrl: "images/fin.jpg",
        imageAlt: "Graph of altimeter data"
      },
      {
        title: "TARC Rocketry - 2026 Rocket",
        category: "aerospace",
        tags: ["Rocketry"],
        description: "Designed our team's rocket in openrocket! Best score: 1ft off target apogee, ",
        links: [{ text: "Documentation", url: "rocket.html" }],
        imageUrl: "images/rocket.jpg",
        imageAlt: "rocket"
      },
      {
        title: "Dual-Spectrum Planetary Rover: Autonomous 3D Surface Mapping & Acoustic Subsurface Regolith Profiling",
        category: "hardware",
        tags: ["LiDAR", "robotics", "MSP432"],
        description: "An MSP432-based autonomous rover combining swept ToF LiDAR for 3D terrain mapping with acoustic impulse spectroscopy for subsurface material classification.",
        links: [{ text: "Documentation", url: "#" }],
        imageUrl: "images/rover.png",
        imageAlt: "Rover"
      },
      {
        title: "Plant Synth",
        category: "hardware",
        tags: ["ESP32", "music"],
        description: "A biosonification synth that uses a markov chain to generate music based on biosignal changes",
        links: [{ text: "GitHub Repo", url: "https://github.com/matsunaaa/plant-synth" }],
        imageUrl: "images/plant-synth.png",
        imageAlt: "plant synth"
      },
      {
        title: "LoreIndex",
        category: "software",
        tags: ["Rust", "Creative"],
        description: "OC worldbuilding tool",
        links: [{ text: "Documentation", url: "#" }],
        imageUrl: "images/LoreIndex.png",
        imageAlt: ""
      },
      {
        title: "TARC Flight Telemetry Reconstruction",
        category: "aerospace",
        tags: ["Python", "Data Viz"],
        description: "Built an aerospace engineering tool to reconstruct flight paths and velocity profiles based on raw altimeter data files.",
        links: [{ text: "Documentation", url: "#" }],
        imageUrl: "",
        imageAlt: "Graph of altimeter data"
      },
      {
        title: "Pocket Modular Synth",
        category: "hardware",
        tags: ["Music", "EE"],
        description: "An ongoing analog synthesizer project with multiple functionalities under development",
        links: [{ text: "Documentation", url: "#" }],
        imageUrl: "",
        imageAlt: ""
      },
      {
        title: "Analog Event Driven Wake-up Receiver for spacecraft structural health monitoring",
        category: "research",
        tags: ["Analog Design", "LTspice", "Research"],
        description: "Developed a sub-microwatt analog wake-up architecture for spacecraft structural monitoring; characterized detection thresholds, component robustness, frequency response, and board-level failure modes through 32K+ LTspice simulations.",
        links: [{ text: "Github Repo", url: "#" }, {text: "Documentation", url: "#"}],
        imageUrl: "",
        imageAlt: ""
      },
      {
        title: "ML Solar Tracker",
        category: "research",
        tags: ["ESP32", "Raspberry pi", "ML"],
        description: "Trained and deployed a lightweighted custom CNN model for solar tracking",
        links: [{ text: "Documentation", url: "#" }, { text: "GitHub", url: "#" }],
        imageUrl: "images/solar-tracker.jpg",
        imageAlt: "solar tracker"
      }
    ];