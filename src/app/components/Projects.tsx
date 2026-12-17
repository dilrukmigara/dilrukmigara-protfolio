import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import {
  ExternalLink,
  Github,
  Settings,
  Cpu,
  Box,
  Radio,
  Lightbulb,
  LineChart,
  Linkedin,
  Leaf,
  ShieldCheck,
} from "lucide-react";
import smartfarmImage from "../../assets/smartfarm1.jpeg";

export function Projects({ open }: { open: (index: number) => void }) {
  const projects = [
    {
      title: "SecureEdge: TinyML & Adaptive IDS for IoT",
      badge: "Final-Year Research Project",
      description:
        "An empirical research project investigating real-time Network Intrusion Detection (NIDS) on resource-constrained ESP32-S3 microcontrollers under FreeRTOS. Integrates quantized 1D-CNNs via LiteRT Micro, utilizing Transfer Learning for cross-network adaptation and Incremental Learning for zero-day attack detection without full retraining.",
      icon: ShieldCheck,
      image:
        "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjeWJlcnNlY3VyaXR5JTIwbWljcm9jb250cm9sbGVyJTIwaW90fGVufDF8fHx8MTc3NTY0MjI0OXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: [
        "ESP32-S3",
        "FreeRTOS",
        "TinyML",
        "1D-CNN",
        "Transfer Learning",
        "Incremental Learning",
        "NIDS",
      ],
      color: "#72caff",
      featured: true,
      projectPath: "https://research.dilrukmigara.me",
      githubLink: "https://github.com/dilrukmigara",
    },
    {
      title: "Smart IoT & AI-Based Environmental Monitoring System",
      description:
        "I connected ESP32 sensors and an ESP32-CAM to a Flask server to track soil conditions, temperature, humidity and light. The system also uses computer vision to detect animals in camera images.",
      icon: Leaf,
      image: smartfarmImage,
      tags: ["IoT", "AI Model", "ESP32", "Sensors", "Python", "Web Dashboard"],
      color: "#00ff88",
      featured: true,
      githubLink: "https://github.com/dilrukmigara",
      linkedinLink: "https://lnkd.in/g4K-Rxme",
      projectPath: "/smartfarm",
    },
    {
      title: "Temperature control with PID",
      description:
        "Advanced temperature control system simulation implementing PID algorithms for precise regulation. Features real-time tuning capabilities and comprehensive data visualization for system performance analysis.",
      icon: Settings,
      image:
        "https://images.unsplash.com/photo-1651231960369-3c31ab2a490c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcmR1aW5vJTIwbWljcm9jb250cm9sbGVyJTIwZWxlY3Ryb25pY3N8ZW58MXx8fHwxNzc1NjQyMjQ5fDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["C++", "Control Systems", "Arduino", "Sensors", "Math Modeling"],
      color: "#72caff",
      featured: true,
    },
    {
      title: "PCB design & verification",
      description:
        "I captured a circuit schematic in KiCad, simulated it and verified the custom board layout against the design.",
      icon: Cpu,
      image:
        "https://images.unsplash.com/photo-1560165143-fa7e2d9e594c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjaXJjdWl0JTIwYm9hcmQlMjBwY2IlMjBkZXNpZ258ZW58MXx8fHwxNzc1NjQyMjUwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["KiCad", "PCB layout", "Circuit simulation"],
      color: "#64e2c0",
      featured: true,
    },
    {
      title: "Autonomous Line Following Robot",
      description:
        "Intelligent robot implementing IR sensor arrays and decision-making algorithms for autonomous navigation. Features obstacle detection and optimal path-finding capabilities.",
      icon: Box,
      image:
        "https://images.unsplash.com/photo-1699602048487-f52024260d3a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2JvdCUyMGF1dG9ub21vdXMlMjB2ZWhpY2xlfGVufDF8fHx8MTc3NTY0MjI1MHww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Arduino", "C++", "Sensors", "Robotics", "Algorithms"],
      color: "#72caff",
      featured: false,
    },
    {
      title: "IoT Weather Monitoring",
      description:
        "Real-time environmental monitoring system with cloud integration. Tracks temperature, humidity, and pressure with data logging and remote access capabilities.",
      icon: Radio,
      image:
        "https://images.unsplash.com/photo-1625571705670-38fc39c923ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyYXNwYmVycnklMjBwaSUyMGlvdCUyMGRldmljZXxlbnwxfHx8fDE3NzU2NDIyNDl8MA&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["ESP32", "IoT", "Cloud", "Sensors", "Data Logging"],
      color: "#64e2c0",
      featured: false,
    },
    {
      title: "Smart Home Automation",
      description:
        "IoT-based home automation system with mobile app control. Features include lighting control, security monitoring, and energy management.",
      icon: Lightbulb,
      image:
        "https://images.unsplash.com/photo-1679356505858-bf4129177392?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzbWFydCUyMGhvbWUlMjBhdXRvbWF0aW9ufGVufDF8fHx8MTc3NTU2MDQ0MXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: ["Raspberry Pi", "Python", "MQTT", "Mobile App", "IoT"],
      color: "#72caff",
      featured: false,
    },
    {
      title: "Digital Marketing Dashboard",
      description:
        "Comprehensive analytics dashboard for Goal Digitals agency. Tracks campaign performance, ROI metrics, and client engagement with real-time insights.",
      icon: LineChart,
      image:
        "https://images.unsplash.com/photo-1599658880436-c61792e70672?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nJTIwYW5hbHl0aWNzfGVufDF8fHx8MTc3NTYzMDE5MXww&ixlib=rb-4.1.0&q=80&w=1080",
      tags: [
        "Analytics",
        "Dashboard",
        "Business Intelligence",
        "Data Visualization",
      ],
      color: "#64e2c0",
      featured: false,
    },
  ];

  const [expanded, toggle] = useState(false);
  return (
    <section id="projects" className="shell gallery">
      <small>Portfolio</small>
      <h2>Selected projects</h2>
      <div className="tiles">
        {projects
          .slice(0, expanded ? 8 : 3)
          .map(
            (
              {
                title,
                description,
                image,
                tags,
                icon: Icon,
                projectPath,
                linkedinLink,
              },
              i,
            ) => (
              <article key={title}>
                <div className="cover">
                  <Icon />
                  <img
                    loading="lazy"
                    src={image}
                    alt=""
                    onError={(e) => (e.currentTarget.hidden = true)}
                  />
                </div>
                <div className="caption">
                  <small>{tags.slice(0, 3).join(" · ")}</small>
                  <h3>
                    {i === 0
                      ? "SecureEdge"
                      : i === 1
                        ? "Smart farm monitoring"
                        : title}
                  </h3>
                  <p>
                    {i === 0
                      ? "My final-year research explores real-time intrusion detection on ESP32-S3 using TinyML, transfer learning and FreeRTOS."
                      : description}
                  </p>
                  {projectPath ? (
                    <a href={projectPath}>
                      {i === 0 ? "Explore research" : "Open project"}{" "}
                      <ArrowUpRight />
                    </a>
                  ) : i === 2 || i === 3 ? (
                    <button onClick={() => open(i === 2 ? 9 : 4)}>
                      View details <ArrowUpRight />
                    </button>
                  ) : null}
                  {linkedinLink && <a href={linkedinLink}>LinkedIn ↗</a>}
                </div>
              </article>
            ),
          )}
      </div>
      <button
        className="more"
        aria-expanded={expanded}
        onClick={() => toggle(!expanded)}
      >
        {expanded ? "Show fewer projects −" : "Show 5 more projects +"}
      </button>
    </section>
  );
}
