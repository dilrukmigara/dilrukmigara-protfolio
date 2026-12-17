import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Mail,
  MessageCircle,
  BookOpen,
  Layers,
  Cpu,
  MapPin,
} from "lucide-react";
import portrait from "../../assets/profile.jpg";
export const goal = "https://goaldigitalsweb.vercel.app/";
export const maths = "https://mathsbook.dilrukmigara.me";
export const socials = [
  ["GitHub", "https://github.com/dilrukmigara", Github],
  ["LinkedIn", "https://www.linkedin.com/in/migarawickramarachchi/", Linkedin],
  ["Email", "mailto:dilrukmigara@gmail.com", Mail],
  ["WhatsApp", "https://wa.me/94779780053", MessageCircle],
] as const;
export function Hero() {
  return (
    <section id="home">
      <div className="shell">
        <div className="hero">
          <div className="bio">
            <div className="availability">
              <i />
              Available for embedded &amp; firmware roles
            </div>
            <h1>
              Dilruk <span>Migara</span>
            </h1>
            <h2>Embedded Systems &amp; IoT</h2>
            <p>
              I’m a final-year Computer Systems Engineering student at SLIIT and
              a former IoT intern at Sri Lanka Telecom. I build firmware for
              robots and connected devices, and research TinyML for IoT
              security.
            </p>
            <div className="actions">
              <a href="#projects">
                View projects <ArrowDown />
              </a>
              <a download href="/Dilruk-Migara-CV.pdf">
                <Download /> Download CV
              </a>
            </div>
            <div className="socials">
              {socials.map(([label, url, Icon]) => (
                <a key={label} href={url} aria-label={label}>
                  <Icon />
                </a>
              ))}
              <span>
                <MapPin />
                Malabe, Sri Lanka
              </span>
            </div>
          </div>
          <div className="portrait">
            <div className="photo">
              <img src={portrait} alt="Dilruk Migara Wickramarachchi" />
            </div>
            <div className="chip">
              <Cpu />{" "}
              <span>
                <b>Firmware</b>C / ESP32
              </span>
            </div>
          </div>
        </div>
        <div className="ventures">
          <a href={goal} target="_blank" rel="noopener noreferrer">
            <Layers />
            <span>
              <b>Goal Digitals</b>Co-founder &amp; Managing Director
            </span>
            <ArrowUpRight />
          </a>
          <a href={maths} target="_blank" rel="noopener noreferrer">
            <BookOpen />
            <span>
              <b>Mathsbook</b>Founder &amp; O/L Mathematics Tutor
            </span>
            <ArrowUpRight />
          </a>
        </div>
      </div>
    </section>
  );
}
