import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Cpu,
  Network,
  ShieldCheck,
  BrainCircuit,
  Activity,
  CircuitBoard,
  Code2,
  Workflow,
  Radio,
  SlidersHorizontal,
  X,
} from "lucide-react";
import { SmartFarm } from "./components/SmartFarm";
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { Experience } from "./components/Experience";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Leadership } from "./components/Leadership";
import { Footer } from "./components/Footer";
import "./portfolio.css";

const projects = [
  [
    "Maze-solving robot",
    "Robotics",
    "2025",
    "I wrote a modular navigation algorithm in C that turns infrared sensor readings into motor commands. I tested the Arduino Uno robot in a physical maze.",
    "C|Arduino Uno|IR sensors|Sensor interfacing|DC motors",
  ],
  [
    "Smart farm monitoring",
    "IoT & vision",
    "2024",
    "I connected ESP32 sensor readings and ESP32-CAM images to a Flask server for live monitoring and used computer vision to detect animals.",
    "ESP32|ESP32-CAM|Flask|Python|Image processing|Sensor interfacing",
    "/smartfarm",
  ],
  [
    "FPGA traffic controller",
    "Digital design",
    "2025",
    "I built a timed state machine in Verilog and wrote a SystemVerilog testbench for emergency priority, sensor inputs and conflicting lights. I inspected the simulated transitions in GTKWave.",
    "Verilog RTL|Finite state machines|FPGA design|SystemVerilog testbenches|Icarus Verilog|GTKWave",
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
    "KiCad|PCB layout|Circuit simulation",
  ],
  [
    "DC motor position control",
    "Control systems",
    "",
    "I modelled a motor moving between 0° and 90° and designed a PID controller. I compared settling time, overshoot and response to disturbances.",
    "PID control|MATLAB|Simulink|DC motors|System modelling",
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
    "Cisco Packet Tracer|DHCP|DNS|HTTP|IP addressing",
  ],
  [
    "ERP web application",
    "Software",
    "2024",
    "I built REST endpoints and authentication with Spring Boot, connected MySQL and developed the interface in React.",
    "Java|Spring Boot|REST APIs|MySQL|React",
  ],
  [
    "Temperature control with PID",
    "Control systems",
    "",
    "I simulated temperature regulation using a PID algorithm, with live tuning and performance visualisation.",
    "C++|Arduino|PID control",
  ],
];
const skills = [
  [
    "Embedded systems",
    Cpu,
    "ESP32|ESP32-CAM|Arduino Uno|Sensor interfacing|IR sensors|DC motors",
    "Raspberry Pi Pico, stepper motor control",
  ],
  ["Programming", Code2, "C|C++|Python|Java", "Assembly, SQL, JavaScript"],
  [
    "Digital design",
    Workflow,
    "Verilog RTL|Finite state machines|FPGA design|SystemVerilog testbenches|Icarus Verilog|GTKWave|CPU simulation",
    "Logisim",
  ],
  [
    "Electronics",
    CircuitBoard,
    "KiCad|PCB layout|Circuit simulation",
    "Prototyping, Proteus, Multisim, circuit testing and debugging",
  ],
  [
    "Robotics & control",
    SlidersHorizontal,
    "PID control|System modelling|MATLAB|Simulink|DC motors",
    "Motor control and sensor integration",
  ],
  [
    "IoT & software",
    Radio,
    "Flask|REST APIs|Image processing|MySQL|Spring Boot|React",
    "OpenCV, PostgreSQL, Git and GitHub",
  ],
  [
    "Systems & networks",
    Network,
    "Cisco Packet Tracer|IP addressing|DHCP|DNS|HTTP",
    "Linux (Ubuntu), TCP/IP, subnetting, Wireshark, Wi-Fi and MQTT",
  ],
] as const;
const researchAreas = [
  [
    Cpu,
    "Real-time systems",
    "ESP32-S3 · ESP-IDF · FreeRTOS",
    "Task scheduling, queues, semaphores and memory management on a microcontroller.",
  ],
  [
    ShieldCheck,
    "Network security",
    "Wireshark · Traffic analysis · NIDS",
    "Extracting features from network flows to detect anomalies, denial-of-service traffic and port scans.",
  ],
  [
    BrainCircuit,
    "TinyML & edge AI",
    "1D-CNN · INT8 · LiteRT Micro",
    "Studying how quantization affects model size and inference speed on an ESP32-S3.",
  ],
  [
    Activity,
    "Adaptive learning",
    "Transfer learning · Incremental learning",
    "Evaluating precision, recall and F1 alongside latency, RAM, flash and power use.",
  ],
] as const;
function Portfolio() {
  const [category, choose] = useState(0);
  const [, , stack, extra] = skills[category];
  const [skill, select] = useState("ESP32");
  const [project, show] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const current = projects[project];
  function open(i: number) {
    show(i);
    modal.current?.showModal();
  }
  return (
    <div className="portfolio">
      <Navigation />
      <main>
        <Hero />
        <Experience />
        <div className="tint">
          <Projects open={open} />
          <div className="shell archive">
            <details>
              <summary>Engineering project notes (10)</summary>
              {projects.map(([name, field, year], i) => (
                <button className="row" key={name} onClick={() => open(i)}>
                  <span>{field}</span>
                  <b>{name}</b>
                  {year}
                  <ArrowUpRight />
                </button>
              ))}
            </details>
          </div>
        </div>
        <div className="workbench shell">
          <section id="skills">
            <small>Hands-on experience</small>
            <h2>Technical skills</h2>
            <p>
              Choose a skill area, then select a technology to see related
              projects.
            </p>
            <div className="toolkit">
              <div className="categories">
                {skills.map(([name, Icon, list], i) => (
                  <button
                    key={name}
                    aria-pressed={category === i}
                    onClick={() => {
                      choose(i);
                      select(list.split("|")[0]);
                    }}
                  >
                    <Icon />
                    {name}
                  </button>
                ))}
              </div>
              <article>
                <h3>{skills[category][0]}</h3>
                {stack.split("|").map((s) => (
                  <button
                    key={s}
                    aria-pressed={skill === s}
                    onClick={() => select(s)}
                  >
                    {s}
                  </button>
                ))}
                <p>
                  <strong>Additional skills</strong> · {extra}
                </p>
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
              </article>
            </div>
            <div className="researchOverview">
              <header>
                <div>
                  <small>Final-year research · SLIIT</small>
                  <h3>SecureEdge research skills</h3>
                </div>
                <a href="https://research.dilrukmigara.me/">
                  Explore research <ArrowUpRight />
                </a>
              </header>
              <div className="researchGrid">
                {researchAreas.map(([Icon, title, tools, description]) => (
                  <div key={title}>
                    <Icon />
                    <h4>{title}</h4>
                    <b>{tools}</b>
                    <p>{description}</p>
                  </div>
                ))}
              </div>
            </div>
            <details className="study">
              <summary>Currently learning · Independent study</summary>
              <p>
                <b>Embedded C++17</b> · Parameter passing, references, debugging
                with Clang warnings, registers, timers and interrupts.
              </p>
              <p>
                <b>Robotics &amp; vision</b> · ROS 2 on Ubuntu, Gazebo,
                odometry, LiDAR mapping, path planning, camera calibration and
                OpenCV object tracking.
              </p>
              <p>
                <b>IoT &amp; PCB design</b> · MQTT for RFID devices and
                two-layer ESP32 boards in EasyEDA with USB-C programming and
                sensor connections.
              </p>
              <p>
                <b>Mechanical design</b> · Autodesk Fusion 360 assemblies,
                revolute joints, motion limits and clearance checks.
              </p>
            </details>
          </section>
        </div>
        <details className="deep">
          <summary>Full technical profile & SecureEdge research</summary>
          <Skills />
        </details>
        <Leadership />
      </main>
      <Footer />
      <div className="workbench shell">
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
    <div className="min-h-screen bg-[#091322] text-white">
      <Navigation />
      <SmartFarm />
    </div>
  ) : (
    <Portfolio />
  );
}
