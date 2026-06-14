import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaPhoneAlt,
    FaHeart,
} from "react-icons/fa";

import { motion } from "framer-motion";

function Footer() {
    return (
        <footer className="relative bg-slate-950 overflow-hidden border-t border-white/10">

            {/* Background Glow */}

            <div className="absolute top-0 left-10 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-0 right-10 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto px-6 py-16 relative z-10">

                <div className="grid md:grid-cols-3 gap-10">

                    {/* About */}

                    <div>

                        <h2
                            className="
                text-3xl
                font-bold
                bg-gradient-to-r
                from-blue-400
                via-purple-400
                to-pink-400
                bg-clip-text
                text-transparent
              "
                        >
                            Shweta Patmase
                        </h2>

                        <p className="mt-5 text-slate-400 leading-relaxed">
                            Full Stack Java Developer passionate about
                            creating scalable web applications using
                            Java, Spring Boot, React.js and modern
                            technologies.
                        </p>

                    </div>

                    {/* Quick Links */}

                    <div>

                        <h3 className="text-xl font-bold mb-5">
                            Quick Links
                        </h3>

                        <div className="flex flex-col gap-3 text-slate-400">

                            <a href="#home" className="hover:text-blue-400 transition">
                                Home
                            </a>

                            <a href="#about" className="hover:text-blue-400 transition">
                                About
                            </a>

                            <a href="#skills" className="hover:text-blue-400 transition">
                                Skills
                            </a>

                            <a href="#projects" className="hover:text-blue-400 transition">
                                Projects
                            </a>

                            <a href="#contact" className="hover:text-blue-400 transition">
                                Contact
                            </a>

                        </div>

                    </div>

                    {/* Contact Info */}

                    <div>

                        <h3 className="text-xl font-bold mb-5">
                            Contact Info
                        </h3>

                        <div className="space-y-4">

                            <a
                                href="mailto:shwetapatmase@gmail.com"
                                className="flex items-center gap-3 text-slate-400 hover:text-blue-400"
                            >
                                <FaEnvelope />
                                shwetapatmase@gmail.com
                            </a>

                            <a
                                href="tel:+919970066971"
                                className="flex items-center gap-3 text-slate-400 hover:text-blue-400"
                            >
                                <FaPhoneAlt />
                                +91 9970066971
                            </a>

                        </div>

                    </div>

                </div>

                {/* Social Icons */}

                <motion.div
                    className="flex justify-center gap-8 mt-12 text-3xl"
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                >

                    <a
                        href="https://github.com/shwetaPatmase"
                        target="_blank"
                        rel="noreferrer"
                        className="
              hover:text-blue-400
              hover:-translate-y-2
              duration-300
            "
                    >
                        <FaGithub />
                    </a>

                    <a
                        href="https://www.linkedin.com/in/shweta-patmase"
                        target="_blank"
                        rel="noreferrer"
                        className="
              hover:text-blue-400
              hover:-translate-y-2
              duration-300
            "
                    >
                        <FaLinkedin />
                    </a>

                    <a
                        href="mailto:shwetapatmase@gmail.com"
                        className="
              hover:text-blue-400
              hover:-translate-y-2
              duration-300
            "
                    >
                        <FaEnvelope />
                    </a>

                </motion.div>

                {/* Bottom */}

                <div
                    className="
            border-t
            border-white/10
            mt-10
            pt-8
            text-center
          "
                >

                    <p className="text-slate-500">

                        © 2026 Shweta Patmase

                        <span className="mx-2">•</span>

                        Built with

                        <FaHeart className="inline mx-2 text-red-500" />

                        using React & Tailwind CSS

                    </p>

                </div>

            </div>

        </footer>
    );
}

export default Footer;