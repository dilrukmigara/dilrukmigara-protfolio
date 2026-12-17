import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  ArrowUp,
  Download,
  Cpu,
  CircuitBoard,
  Code2,
  Workflow,
  Radio,
  SlidersHorizontal,
  Menu,
  X,
  Github,
  Linkedin,
} from "lucide-react";
import { SmartFarm } from "./components/SmartFarm";
import portrait from "../assets/profile.jpg";
import "./portfolio.css";

const projects = [
  [
    "Maze-solving robot",
    "Robotics",
    "2025",
    "I wrote a modular navigation algorithm in C that turns infrared sensor readings into motor commands. I tested the Arduino Uno robot in a physical maze.",
    "C|Arduino Uno|IR sensors|DC motors",
  ],
  [
    "Smart farm monitoring",
    "IoT & vision",
    "2024",
    "I connected ESP32 sensor readings and ESP32-CAM images to a Flask server for live monitoring and used computer vision to detect animals.",
    "ESP32|ESP32-CAM|Flask|Python",
    "/smartfarm",
  ],
  [
    "FPGA traffic controller",
    "Digital design",
    "2025",
    "I built a timed state machine in Verilog and wrote a SystemVerilog testbench for emergency priority, sensor inputs and conflicting lights. I inspected the simulated transitions in GTKWave.",
    "Verilog|SystemVerilog|Icarus Verilog|GTKWave",
  ],
  [
    "IoT pill reminder",
    "Embedded systems",
    "2024",
    "I wired sensors to an ESP32 and used their readings in the reminder logic for a device exhibited at Ideal Spark, SLIIT.",
    "ESP32|Sensors",
  ],
  [
    "PCB design & verification",
    "Electronics",
    "",
    "I captured the schematic in KiCad, simulated the circuit and checked the finished board layout against the schematic.",
    "KiCad|PCB layout|Simulation",
  ],
  [
    "DC motor position control",
    "Control systems",
    "",
    "I modelled a motor moving between 0° and 90° and designed a PID controller. I compared settling time, overshoot and response to disturbances.",
    "PID|MATLAB|Simulink|DC motors",
  ],
  [
    "Four-core simulation",
    "Architecture",
    "2024",
    "I compared execution time, CPU utilisation and context switching across workloads to study parallel execution and multithreading.",
    "Multithreading|CPU simulation",
  ],
  [
    "Network design",
    "Networking",
    "2024 / 26",
    "I configured addressing, DHCP, DNS and HTTP for building and office networks and tested connectivity to the web server.",
    "Packet Tracer|DHCP|DNS",
  ],
  [
    "ERP web application",
    "Software",
    "2024",
    "I built REST endpoints and authentication with Spring Boot, connected MySQL and developed the interface in React.",
    "Java|Spring Boot|REST APIs|MySQL|React",
  ],
];
const skills = [
  [
    "Embedded systems",
    Cpu,
    "ESP32|ESP32-CAM|Arduino Uno|IR sensors|DC motors",
    "Raspberry Pi Pico, stepper motors",
  ],
  ["Programming", Code2, "C|Python|Java|MySQL", "C++, Assembly, SQL"],
  [
    "Digital design",
    Workflow,
    "Verilog|SystemVerilog|Icarus Verilog|GTKWave|CPU simulation",
    "FPGA design, Logisim",
  ],
  [
    "Electronics",
    CircuitBoard,
    "KiCad|PCB layout|Simulation",
    "Prototyping, Proteus, Multisim",
  ],
  [
    "Robotics & control",
    SlidersHorizontal,
    "PID|MATLAB|Simulink|DC motors",
    "System modelling, motor control",
  ],
  [
    "IoT & software",
    Radio,
    "Flask|REST APIs|Packet Tracer|DNS|DHCP",
    "OpenCV, PostgreSQL, Ubuntu, Git, Wireshark",
  ],
] as const;
const links = ["Projects", "Skills", "Experience", "Leadership"];
const mail = "mailto:dilrukmigara@gmail.com";
const research = "https://research.dilrukmigara.me/";
function Portfolio() {
  const [menu, toggle] = useState(false);
  const [skill, select] = useState("ESP32");
  const [project, show] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const current = projects[project];
  function open(i: number) {
    show(i);
    modal.current?.showModal();
  }
  return (
    <div className="folio" id="home">
      <header>
        <a className="mark" href="#home" aria-label="Dilruk Migara home">
          DM<span>.</span>
        </a>
        <nav className={menu ? "expanded" : ""} onClick={() => toggle(false)}>
          {links.map((link) => (
            <a key={link} href={"#" + link.toLowerCase()}>
              {link}
            </a>
          ))}
          <a href={research}>
            Research <ArrowUpRight />
          </a>
        </nav>
        <a className="pill" href="#contact" onClick={() => toggle(false)}>
          Contact <ArrowUpRight />
        </a>
        <button
          className="mobile"
          aria-label="Toggle navigation"
          aria-expanded={menu}
          onClick={() => toggle(!menu)}
        >
          {menu ? <X /> : <Menu />}
        </button>
      </header>
      <main>
        <div className="intro">
          <div>
            <small>
              <i /> Open to firmware & embedded roles
            </small>
            <h1>
              Dilruk <em>Migara</em>
            </h1>
            <h2>Embedded Systems & IoT</h2>
            <p>
              I’m a final-year Computer Systems Engineering student at SLIIT. I
              build robots, connect sensors to software and test digital
              circuits. I recently completed an IoT internship at Sri Lanka
              Telecom.
            </p>
            <div className="actions">
              <a className="pill solid" href="#projects">
                View projects <ArrowDown />
              </a>
              <a className="pill" download href="/Dilruk-Migara-CV.pdf">
                Download CV <Download />
              </a>
            </div>
          </div>
          <figure>
            <img src={portrait} alt="Dilruk Migara Wickramarachchi" />
            <figcaption>Malabe, Sri Lanka</figcaption>
          </figure>
        </div>
        <section id="projects">
          <small>01 / Engineering</small>
          <h2>Selected projects</h2>
          {projects.slice(0, 3).map(([name, field, year, , stack], i) => (
            <button className="row" key={name} onClick={() => open(i)}>
              <small>{field}</small>
              <strong>{name}</strong>
              <span>{stack.split("|").slice(0, 2).join(" · ")}</span>
              {year}
              <ArrowUpRight />
            </button>
          ))}
          <details>
            <summary>More projects (6)</summary>
            {projects.slice(3).map(([name, field, year, , stack], i) => (
              <button className="row" key={name} onClick={() => open(i + 3)}>
                <small>{field}</small>
                <strong>{name}</strong>
                <span>{stack.split("|").slice(0, 2).join(" · ")}</span>
                {year}
                <ArrowUpRight />
              </button>
            ))}
          </details>
          <a className="paper" href={research}>
            <small>Final-year research</small>
            <strong>SecureEdge</strong>
            <p>
              Can an ESP32-S3 detect network intrusions in real time? My
              research explores TinyML and transfer learning on
              resource-constrained devices.
            </p>
            Explore research <ArrowUpRight />
          </a>
        </section>
        <section id="skills">
          <small>02 / Toolkit</small>
          <h2>Technical skills</h2>
          <p>Select a technology to see where I used it.</p>
          <div className="grid">
            {skills.map(([name, Icon, stack, extra]) => (
              <article key={name}>
                <Icon />
                <h3>{name}</h3>
                <div>
                  {stack.split("|").map((s) => (
                    <button
                      key={s}
                      aria-pressed={skill === s}
                      onClick={() => {
                        select(s);
                        document
                          .getElementById("matches")
                          ?.scrollIntoView({ block: "nearest" });
                      }}
                    >
                      {s}
                    </button>
                  ))}
                </div>
                <p>{extra}</p>
              </article>
            ))}
          </div>
          <div id="matches" aria-live="polite">
            <small>{skill} / Related work</small>
            {projects.map(
              ([name, , , , stack], i) =>
                stack.split("|").includes(skill) && (
                  <button key={name} onClick={() => open(i)}>
                    {name} <ArrowUpRight />
                  </button>
                ),
            )}
          </div>
          <h3>Currently exploring</h3>
          <p>
            Embedded C++17, ROS 2, Gazebo, LiDAR mapping, MQTT for RFID devices,
            ESP32 board design in EasyEDA and mechanical assemblies in Fusion
            360.
          </p>
        </section>
        <section id="experience">
          <small>03 / Background</small>
          <h2>Experience & education</h2>
          <div className="item">
            <small>May – Nov 2026</small>
            <div>
              <h3>Embedded & IoT Engineering Intern</h3>Sri Lanka Telecom
              <p>
                Integrated hardware components with software for IoT
                applications at SLT Head Office.
              </p>
            </div>
          </div>
          <div className="item">
            <small>May 2023 – Present</small>
            <div>
              <h3>BSc (Hons) in Computer Systems Engineering</h3>Sri Lanka
              Institute of Information Technology
            </div>
          </div>
          <div className="item">
            <small>2020</small>
            <div>
              <h3>G.C.E. Advanced Level · Physical Science</h3>C.W.W. Kannangara
              Central College
            </div>
          </div>
        </section>
        <section id="leadership">
          <small>04 / Community</small>
          <h2>Leadership</h2>
          <div className="item">
            <small>2025 – 2026</small>
            <div>
              <h3>SLIIT</h3>Vice President, Computer Systems Engineering Student
              Community and Committee Member, Faculty of Computing Student
              Community.
            </div>
          </div>
          <div className="item">
            <small>2020 – 2024</small>
            <div>
              <h3>Youth Club Federations</h3>Vice President in Kalutara District
              and President in Palindanuwara Division.
            </div>
          </div>
          <div className="item">
            <small>2015 – 2020</small>
            <div>
              <h3>National Cadet Corps</h3>Company Sergeant Major and school
              Platoon Sergeant, 12th Battalion, Kalutara.
            </div>
          </div>
          <div className="item">
            <small>Beyond engineering</small>
            <div>
              <h3>Business & teaching</h3>Alongside engineering, I work on Goal
              Digitals and teach O/L mathematics through{" "}
              <a href="https://mathsbook.dilrukmigara.me/">Mathsbook ↗</a>.
            </div>
          </div>
        </section>
      </main>
      <footer id="contact">
        <small>05 / Contact</small>
        <h2>Get in touch</h2>
        <a href={mail}>
          dilrukmigara@gmail.com <ArrowUpRight />
        </a>
        <div className="actions">
          <a href="https://github.com/dilrukmigara">
            <Github /> GitHub
          </a>
          <a href="https://www.linkedin.com/in/migarawickramarachchi/">
            <Linkedin /> LinkedIn
          </a>
          <a href="https://wa.me/94779780053">WhatsApp ↗</a>
          <a href="#home" aria-label="Back to top">
            <ArrowUp />
          </a>
        </div>
        <p>© Dilruk Migara Wickramarachchi</p>
      </footer>
      <dialog ref={modal} aria-labelledby="project-title">
        <button aria-label="Close" onClick={() => modal.current?.close()}>
          <X />
        </button>
        <small>
          {current[1]} {current[2]}
        </small>
        <h2 id="project-title">{current[0]}</h2>
        <p>{current[3]}</p>
        {current[4].replaceAll("|", " · ")}
        {current[5] && (
          <a className="pill" href={current[5]}>
            Open project <ArrowUpRight />
          </a>
        )}
      </dialog>
    </div>
  );
}
export default function App() {
  const [path, setPath] = useState(location.pathname);
  useEffect(() => {
    const sync = () => setPath(location.pathname);
    window.addEventListener("popstate", sync);
    return () => window.removeEventListener("popstate", sync);
  }, []);
  return /^\/(smartfarm|samrtfarm)\/?$/.test(path) ? (
    <div className="min-h-screen bg-[#0a0a0f] text-white">
      <SmartFarm />
    </div>
  ) : (
    <Portfolio />
  );
}
