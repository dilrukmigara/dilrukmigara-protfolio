import { goal, maths, socials } from "./Hero";
export function Footer() {
  return (
    <footer id="contact">
      <div className="shell">
        <div>
          <small>Get in touch</small>
          <a className="email" href="mailto:dilrukmigara@gmail.com">
            dilrukmigara@gmail.com ↗
          </a>
          <a href="tel:+94779780053">+94 77 978 0053</a>
        </div>
        <div className="contactLinks">
          {socials.map(([name, url]) => (
            <a key={name} href={url}>
              {name}
            </a>
          ))}
          <a href={goal}>Goal Digitals ↗</a>
          <a href={maths}>Mathsbook ↗</a>
        </div>
        <div className="credits">
          © Dilruk Migara Wickramarachchi<a href="#home">Back to top ↑</a>
        </div>
      </div>
    </footer>
  );
}
