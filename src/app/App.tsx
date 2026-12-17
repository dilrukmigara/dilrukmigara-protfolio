import { useState, useRef, useEffect } from "react";
import {
  ArrowUpRight,
  Cpu,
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
  [
    "Temperature control with PID",
    "Control systems",
    "",
    "I simulated temperature regulation using a PID algorithm, with live tuning and performance visualisation.",
    "C++|Arduino|PID",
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
function Portfolio() {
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
        <div className="workbench">
          <section id="skills">
            <small>Hands-on experience</small>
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
              Embedded C++17, ROS 2, Gazebo, LiDAR mapping, MQTT for RFID
              devices, ESP32 board design in EasyEDA and mechanical assemblies
              in Fusion 360.
            </p>
          </section>
        </div>
        <Skills />
        <Projects open={open} />
        <div className="workbench">
          <section id="project-index">
            <small>Project notes</small>
            <h2>Engineering project index</h2>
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
              <summary>More projects (7)</summary>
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
          </section>
        </div>
        <Leadership />
      </main>
      <Footer />
      <div className="workbench">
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
