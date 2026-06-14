import { motion } from "framer-motion";
import {
    FaEnvelope,
    FaPhoneAlt,
    FaGithub,
    FaLinkedin,
    FaPaperPlane,
    FaMapMarkerAlt,
} from "react-icons/fa";

function Contact() {
    const copyEmail = () => {
        navigator.clipboard.writeText(
            "shwetapatmase@gmail.com"
        );
        alert("Email Copied!");
    };

    const copyPhone = () => {
        navigator.clipboard.writeText(
            "9970066971"
        );
        alert("Phone Number Copied!");
    };

    return (
        <section
            id="contact"
            className="relative py-28 px-6 bg-slate-950 overflow-hidden"
        >
            {/* Glow Effects */}

            <div className="absolute top-10 left-10 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                <motion.h2
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{
                        opacity: 1,
                        y: 0,
                    }}
                    transition={{ duration: 0.7 }}
                    className="
            text-center
            text-5xl
            font-bold
            mb-6
            bg-gradient-to-r
            from-blue-400
            via-purple-400
            to-pink-400
            bg-clip-text
            text-transparent
          "
                >
                    Let's Connect
                </motion.h2>

                <p
                    className="
            text-center
            text-slate-400
            max-w-3xl
            mx-auto
            mb-16
          "
                >
                    I'm actively seeking opportunities in
                    Full Stack Java Development and Software Engineering.
                    Feel free to connect regarding internships,
                    job opportunities, collaborations or projects.
                </p>

                <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6">

                    {/* Email */}

                    <motion.div
                        whileHover={{
                            y: -10,
                            scale: 1.03,
                        }}
                        className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaEnvelope className="text-4xl text-blue-400 mx-auto mb-4" />

                        <h3 className="font-bold text-xl">
                            Email
                        </h3>

                        <p className="text-slate-400 mt-3 break-all text-sm">
                            shwetapatmase@gmail.com
                        </p>

                        <div className="flex gap-2 justify-center mt-5">

                            <button
                                onClick={copyEmail}
                                className="
                  px-4 py-2
                  rounded-xl
                  bg-slate-700
                  hover:bg-slate-600
                "
                            >
                                Copy
                            </button>

                            <a
                                href="https://mail.google.com/mail/?view=cm&fs=1&to=shwetapatmase@gmail.com"
                                target="_blank"
                                rel="noreferrer"
                                className="
                  px-4 py-2
                  rounded-xl
                  bg-blue-600
                  hover:bg-blue-700
                "
                            >
                                Mail
                            </a>

                        </div>
                    </motion.div>

                    {/* Phone */}

                    <motion.div
                        whileHover={{
                            y: -10,
                            scale: 1.03,
                        }}
                        className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaPhoneAlt className="text-4xl text-green-400 mx-auto mb-4" />

                        <h3 className="font-bold text-xl">
                            Phone
                        </h3>

                        <p className="text-slate-400 mt-3">
                            +91 9970066971
                        </p>

                        <div className="flex gap-2 justify-center mt-5">

                            <button
                                onClick={copyPhone}
                                className="
                  px-4 py-2
                  rounded-xl
                  bg-slate-700
                  hover:bg-slate-600
                "
                            >
                                Copy
                            </button>

                            <a
                                href="tel:+919970066971"
                                className="
                  px-4 py-2
                  rounded-xl
                  bg-green-600
                  hover:bg-green-700
                "
                            >
                                Call
                            </a>

                        </div>
                    </motion.div>

                    {/* Location */}

                    <motion.div
                        whileHover={{
                            y: -10,
                            scale: 1.03,
                        }}
                        className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaMapMarkerAlt className="text-4xl text-red-400 mx-auto mb-4" />

                        <h3 className="font-bold text-xl">
                            Location
                        </h3>

                        <p className="text-slate-400 mt-3">
                            Amravati,
                            <br />
                            Maharashtra
                        </p>
                    </motion.div>

                    {/* GitHub */}

                    <motion.a
                        whileHover={{
                            y: -10,
                            scale: 1.03,
                        }}
                        href="https://github.com/shwetaPatmase"
                        target="_blank"
                        rel="noreferrer"
                        className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaGithub className="text-4xl text-purple-400 mx-auto mb-4" />

                        <h3 className="font-bold text-xl">
                            GitHub
                        </h3>

                        <p className="text-slate-400 mt-3">
                            View Profile
                        </p>

                        <div className="mt-5">
                            <span className="px-4 py-2 rounded-xl bg-purple-600">
                                Open
                            </span>
                        </div>
                    </motion.a>

                    {/* LinkedIn */}

                    <motion.a
                        whileHover={{
                            y: -10,
                            scale: 1.03,
                        }}
                        href="https://www.linkedin.com/in/shweta-patmase"
                        target="_blank"
                        rel="noreferrer"
                        className="
              bg-white/5
              backdrop-blur-xl
              border border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaLinkedin className="text-4xl text-cyan-400 mx-auto mb-4" />

                        <h3 className="font-bold text-xl">
                            LinkedIn
                        </h3>

                        <p className="text-slate-400 mt-3">
                            Connect With Me
                        </p>

                        <div className="mt-5">
                            <span className="px-4 py-2 rounded-xl bg-cyan-600">
                                Connect
                            </span>
                        </div>
                    </motion.a>

                </div>

                {/* Main CTA */}

                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{
                        opacity: 1,
                    }}
                    transition={{ duration: 1 }}
                    className="text-center mt-20"
                >
                    <a
                        href="https://mail.google.com/mail/?view=cm&fs=1&to=shwetapatmase@gmail.com&su=Portfolio Inquiry"
                        target="_blank"
                        rel="noreferrer"
                        className="
              inline-flex
              items-center
              gap-3
              px-10
              py-5
              rounded-2xl
              bg-gradient-to-r
              from-blue-600
              via-purple-600
              to-pink-600
              hover:scale-105
              duration-300
              shadow-xl
              text-lg
            "
                    >
                        <FaPaperPlane />
                        Send Message Directly
                    </a>
                </motion.div>

            </div>
        </section>
    );
}

export default Contact;