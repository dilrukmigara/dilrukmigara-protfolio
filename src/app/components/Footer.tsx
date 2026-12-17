import { motion } from "motion/react";
import { Mail, Linkedin, MessageCircle, Github, ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer
      id="contact"
      className="relative py-12 px-4 sm:px-6 lg:px-8 border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h3 className="text-2xl font-bold mb-3">
              <span className="text-[#72caff]">Dilruk</span>
              <span className="text-[#64e2c0]"> Migara</span>
            </h3>
            <p className="text-gray-400 text-sm max-w-xs">
              Computer Systems Engineering undergraduate passionate about IoT,
              Embedded Systems, and building innovative solutions that bridge
              hardware and software.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
          >
            <h4 className="font-bold mb-4 text-[#72caff]">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <a
                  href="#home"
                  className="text-gray-400 hover:text-[#72caff] transition-colors"
                >
                  Home
                </a>
              </li>
              <li>
                <a
                  href="#experience"
                  className="text-gray-400 hover:text-[#72caff] transition-colors"
                >
                  Experience
                </a>
              </li>
              <li>
                <a
                  href="#skills"
                  className="text-gray-400 hover:text-[#72caff] transition-colors"
                >
                  Skills
                </a>
              </li>
              <li>
                <a
                  href="#projects"
                  className="text-gray-400 hover:text-[#72caff] transition-colors"
                >
                  Projects
                </a>
              </li>
              <li>
                <a
                  href="#leadership"
                  className="text-gray-400 hover:text-[#72caff] transition-colors"
                >
                  Leadership
                </a>
              </li>
              <li>
                <a href="https://mathsbook.dilrukmigara.me">Mathsbook ↗</a>
              </li>
              <li>
                <a href="https://goal-marketing.vercel.app">Goal Marketing ↗</a>
              </li>
            </ul>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
          >
            <h4 className="font-bold mb-4 text-[#64e2c0]">Get In Touch</h4>
            <p className="text-gray-400 text-sm mb-4">
              Malabe, Sri Lanka
              <br />
              <a href="mailto:dilrukmigara@gmail.com">dilrukmigara@gmail.com</a>
              <br />
              <a href="tel:+94779780053">+94 77 978 0053</a>
            </p>
            <div className="flex gap-3">
              <a
                href="mailto:dilrukmigara@gmail.com"
                className="p-2 bg-white/5 border border-[#72caff]/30 rounded-lg hover:bg-[#72caff]/20 hover:border-[#72caff]/50 transition-all"
              >
                <Mail size={20} className="text-[#72caff]" />
              </a>
              <a
                href="https://www.linkedin.com/in/migarawickramarachchi/"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 border border-[#72caff]/30 rounded-lg hover:bg-[#72caff]/20 hover:border-[#72caff]/50 transition-all"
              >
                <Linkedin size={20} className="text-[#72caff]" />
              </a>
              <a
                href="https://wa.me/94779780053"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 border border-[#72caff]/30 rounded-lg hover:bg-[#72caff]/20 hover:border-[#72caff]/50 transition-all"
              >
                <MessageCircle size={20} className="text-[#72caff]" />
              </a>
              <a
                href="https://github.com/dilrukmigara"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 bg-white/5 border border-[#72caff]/30 rounded-lg hover:bg-[#72caff]/20 hover:border-[#72caff]/50 transition-all"
              >
                <Github size={20} className="text-[#72caff]" />
              </a>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 Dilruk Migara. Built with React & Tailwind CSS
          </p>

          <button
            onClick={scrollToTop}
            className="p-3 bg-gradient-to-r from-[#72caff] to-[#64e2c0] rounded-lg hover:shadow-lg hover:shadow-[#72caff]/50 transition-all group"
          >
            <ArrowUp
              size={20}
              className="group-hover:-translate-y-1 transition-transform"
            />
          </button>
        </div>
      </div>
    </footer>
  );
}
