import profile from "./data/images/shwetaphoto.jpg";
import { motion } from "framer-motion";
import { TypeAnimation } from "react-type-animation";
import {
    FaGithub,
    FaLinkedin,
    FaEnvelope,
    FaJava,
    FaReact,
} from "react-icons/fa";
import { SiSpringboot, SiMysql } from "react-icons/si";

function Hero() {
    return (
        <section
            id="home"
            className="relative min-h-screen flex items-center overflow-hidden px-6"
        >
            {/* Background Glow */}

            <div className="absolute top-20 left-20 w-72 h-72 bg-blue-500/20 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-10 right-20 w-80 h-80 bg-purple-500/20 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center relative z-10">

                {/* Left Side */}

                <motion.div
                    initial={{ opacity: 0, x: -60 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1 }}
                >
                    <span className="px-4 py-2 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400">
                        👋 Welcome To My Portfolio
                    </span>

                    <h1 className="mt-6 text-5xl md:text-7xl font-extrabold leading-tight">
                        Hi, I'm
                        <span className="block bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Shweta Patmase
                        </span>
                    </h1>

                    <div className="mt-6 text-2xl md:text-4xl font-semibold text-slate-200">
                        <TypeAnimation
                            sequence={[
                                "Full Stack Java Developer",
                                1500,
                                "Spring Boot Developer",
                                1500,
                                "React Developer",
                                1500,
                                "Java Enthusiast",
                                1500,
                            ]}
                            speed={50}
                            repeat={Infinity}
                        />
                    </div>

                    <p className="mt-8 text-lg text-slate-400 max-w-xl leading-relaxed">
                        Passionate Full Stack Developer skilled in Java,
                        Spring Boot, React.js, Hibernate, JPA, MySQL,
                        Manual Testing and REST API development.
                        I love creating scalable, responsive and
                        user-friendly applications.
                    </p>

                    {/* Tech Icons */}

                    <div className="flex gap-5 mt-8 text-4xl">
                        <FaJava className="hover:text-orange-500 hover:scale-125 duration-300 cursor-pointer" />
                        <FaReact className="hover:text-cyan-400 hover:scale-125 duration-300 cursor-pointer" />
                        <SiSpringboot className="hover:text-green-500 hover:scale-125 duration-300 cursor-pointer" />
                        <SiMysql className="hover:text-blue-500 hover:scale-125 duration-300 cursor-pointer" />
                    </div>

                    {/* Buttons */}

                    <div className="flex flex-wrap gap-4 mt-10">

                        <a
                            href="#projects"
                            className="
              px-8 py-4 rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
              hover:scale-105
              duration-300
              shadow-lg
            "
                        >
                            View Projects
                        </a>

                        <a
                            href="https://mail.google.com/mail/?view=cm&fs=1&to=shwetapatmase@gmail.com&su=Hiring Inquiry"
                            target="_blank"
                            rel="noreferrer"
                            className="
    px-8 py-4
    rounded-xl
    border border-slate-700
    hover:border-blue-500
    hover:bg-slate-800
    duration-300
    hover:scale-105
  "
                        >
                            Hire Me
                        </a>
                    </div>

                    {/* Social Links */}

                    <div className="flex gap-5 mt-10 text-2xl">

                        <a
                            href="https://github.com/shwetaPatmase"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-blue-400 hover:-translate-y-2 duration-300"
                        >
                            <FaGithub />
                        </a>

                        <a
                            href="https://www.linkedin.com/in/shweta-patmase"
                            target="_blank"
                            rel="noreferrer"
                            className="hover:text-blue-400 hover:-translate-y-2 duration-300"
                        >
                            <FaLinkedin />
                        </a>

                        <a
                            href="mailto:shwetapatmase@gmail.com"
                            className="hover:text-blue-400 hover:-translate-y-2 duration-300"
                        >
                            <FaEnvelope />
                        </a>

                    </div>

                </motion.div>

                {/* Right Side */}

                <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1 }}
                    className="flex justify-center"
                >

                    <div className="relative group">

                        <div className="absolute inset-0 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 blur-3xl opacity-50 group-hover:opacity-80 transition"></div>

                        <img
                            src={profile}
                            alt="Shweta Patmase"
                            className="
relative
w-[320px]
md:w-[420px]
h-[320px]
md:h-[420px]
object-cover
rounded-full
border-4
border-white/20
shadow-[0_0_80px_rgba(139,92,246,.5)]
hover:scale-105
duration-500
"
                        />

                    </div>

                </motion.div>

            </div>
        </section>
    );
}

export default Hero;