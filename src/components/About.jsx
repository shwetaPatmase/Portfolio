import { motion } from "framer-motion";
import {
    FaCode,
    FaGraduationCap,
    FaLaptopCode,
    FaRocket,
} from "react-icons/fa";

function About() {
    const stats = [
        {
            number: "4+",
            title: "Projects",
            icon: <FaCode />,
        },

        {
            number: "8.5",
            title: "CGPA",
            icon: <FaGraduationCap />,
        },

        {
            number: "Full Stack",
            title: "Developer",
            icon: <FaLaptopCode />,
        },

        {
            number: "2026",
            title: "MBA Completion",
            icon: <FaRocket />,
        },
    ];

    return (
        <section
            id="about"
            className="relative py-28 px-6 bg-slate-950 overflow-hidden"
        >
            {/* Glow Background */}

            <div className="absolute top-0 left-10 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-0 right-10 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                {/* Heading */}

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
            mb-14
            bg-gradient-to-r
            from-blue-400
            via-purple-400
            to-pink-400
            bg-clip-text
            text-transparent
          "
                >
                    About Me
                </motion.h2>

                {/* Main Content */}

                <div className="grid lg:grid-cols-2 gap-14 items-center">

                    {/* Left Side */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: -50,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                    >
                        <div
                            className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                p-8
                hover:border-blue-500/30
                hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]
                transition-all
              "
                        >
                            <h3 className="text-3xl font-bold mb-6 text-white">
                                Who Am I?
                            </h3>

                            <p className="text-slate-300 leading-relaxed text-lg">
                                I'm a passionate Full Stack Java Developer
                                with strong expertise in Java, Spring Boot,
                                Hibernate, JPA, React.js, MySQL and modern
                                web technologies.
                            </p>

                            <p className="text-slate-400 mt-6 leading-relaxed">
                                I enjoy transforming ideas into scalable,
                                secure and responsive applications.
                                My goal is to contribute to impactful
                                software solutions while continuously
                                learning emerging technologies.
                            </p>

                            <p className="text-slate-400 mt-6 leading-relaxed">
                                Along with my Bachelor's degree in
                                Computer Science Engineering, I'm also
                                pursuing an MBA, combining technical
                                expertise with business understanding.
                            </p>

                            {/* Highlights */}

                            <div className="mt-8 space-y-3">

                                <div className="flex items-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    Java & Spring Boot Development
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    React.js Frontend Development
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    REST API Development
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    Database Design & MySQL
                                </div>

                                <div className="flex items-center gap-3">
                                    <span className="text-green-400">✓</span>
                                    Manual Testing & Postman
                                </div>

                            </div>
                        </div>
                    </motion.div>

                    {/* Right Side Stats */}

                    <motion.div
                        initial={{
                            opacity: 0,
                            x: 50,
                        }}
                        whileInView={{
                            opacity: 1,
                            x: 0,
                        }}
                        transition={{
                            duration: 0.8,
                        }}
                        className="grid grid-cols-2 gap-6"
                    >

                        {stats.map((item, index) => (
                            <motion.div
                                key={index}
                                whileHover={{
                                    y: -10,
                                    scale: 1.05,
                                }}
                                className="
                  bg-white/5
                  backdrop-blur-xl
                  border
                  border-white/10
                  rounded-3xl
                  p-8
                  text-center
                  hover:border-purple-500/40
                  hover:shadow-[0_0_25px_rgba(168,85,247,0.3)]
                  transition-all
                "
                            >
                                <div className="text-4xl text-blue-400 flex justify-center mb-4">
                                    {item.icon}
                                </div>

                                <h3 className="text-3xl font-bold text-white">
                                    {item.number}
                                </h3>

                                <p className="text-slate-400 mt-2">
                                    {item.title}
                                </p>
                            </motion.div>
                        ))}

                    </motion.div>

                </div>

            </div>
        </section>
    );
}

export default About;