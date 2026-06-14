import { motion } from "framer-motion";
import {
    FaBriefcase,
    FaLaptopCode,
    FaCode,
    FaDatabase,
} from "react-icons/fa";

function Experience() {
    const experiences = [
        {
            title: "Front-End Development Intern",
            company: "YHills",
            duration: "April 2024 – May 2024",
            icon: <FaLaptopCode />,
            color: "text-blue-400",

            points: [
                "Developed responsive web pages using HTML, CSS and JavaScript.",
                "Improved UI/UX layouts for better user interaction.",
                "Worked on real-world development workflow and project structuring.",
                "Strengthened frontend development fundamentals.",
            ],

            skills: [
                "HTML",
                "CSS",
                "JavaScript",
                "Responsive Design",
            ],
        },

        {
            title: "Full Stack Java Development Training",
            company: "Kiran Academy, Pune",
            duration: "Dec 2025 – Mar 2026",
            icon: <FaBriefcase />,
            color: "text-purple-400",

            points: [
                "Built Full Stack Java applications using Java, J2EE and SQL.",
                "Developed Spring Boot and Hibernate based projects.",
                "Worked on REST APIs and database integration.",
                "Improved debugging, problem solving and coding skills.",
            ],

            skills: [
                "Java",
                "Spring Boot",
                "Hibernate",
                "MySQL",
                "JPA",
                "REST API",
            ],
        },
    ];

    return (
        <section
            id="experience"
            className="relative py-28 px-6 bg-slate-950 overflow-hidden"
        >
            {/* Background Glow */}

            <div className="absolute top-10 left-10 w-80 h-80 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>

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
            mb-20
            bg-gradient-to-r
            from-blue-400
            via-purple-400
            to-pink-400
            bg-clip-text
            text-transparent
          "
                >
                    Experience & Training
                </motion.h2>

                <div className="space-y-10">

                    {experiences.map((exp, index) => (
                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                y: 60,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.7,
                                delay: index * 0.2,
                            }}
                            whileHover={{
                                scale: 1.02,
                            }}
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

                            <div className="flex flex-col lg:flex-row lg:justify-between lg:items-center gap-4">

                                <div className="flex items-center gap-4">

                                    <div
                                        className="
                      w-14
                      h-14
                      rounded-full
                      bg-blue-500/10
                      flex
                      items-center
                      justify-center
                      text-2xl
                      text-blue-400
                    "
                                    >
                                        {exp.icon}
                                    </div>

                                    <div>
                                        <h3
                                            className={`text-2xl font-bold ${exp.color}`}
                                        >
                                            {exp.title}
                                        </h3>

                                        <p className="text-slate-300">
                                            {exp.company}
                                        </p>
                                    </div>

                                </div>

                                <span
                                    className="
                    px-4
                    py-2
                    rounded-full
                    bg-slate-800
                    text-slate-300
                  "
                                >
                                    {exp.duration}
                                </span>

                            </div>

                            {/* Points */}

                            <ul className="mt-8 space-y-3">

                                {exp.points.map((point, idx) => (
                                    <li
                                        key={idx}
                                        className="
                      flex
                      items-start
                      gap-3
                      text-slate-300
                    "
                                    >
                                        <span className="text-green-400">
                                            ✓
                                        </span>

                                        {point}
                                    </li>
                                ))}

                            </ul>

                            {/* Skills */}

                            <div className="mt-8">

                                <h4 className="font-semibold text-lg mb-4">
                                    Technologies Used
                                </h4>

                                <div className="flex flex-wrap gap-3">

                                    {exp.skills.map((skill, idx) => (
                                        <span
                                            key={idx}
                                            className="
                        px-4
                        py-2
                        rounded-full
                        bg-slate-800
                        hover:bg-blue-600
                        hover:scale-110
                        duration-300
                        cursor-pointer
                      "
                                        >
                                            {skill}
                                        </span>
                                    ))}

                                </div>

                            </div>

                        </motion.div>
                    ))}

                </div>

                {/* Highlights */}

                <div className="grid md:grid-cols-3 gap-6 mt-20">

                    <motion.div
                        whileHover={{ y: -8 }}
                        className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaCode className="text-4xl text-blue-400 mx-auto mb-4" />

                        <h3 className="text-3xl font-bold">
                            4+
                        </h3>

                        <p className="text-slate-400">
                            Projects Completed
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -8 }}
                        className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaLaptopCode className="text-4xl text-purple-400 mx-auto mb-4" />

                        <h3 className="text-3xl font-bold">
                            Full Stack
                        </h3>

                        <p className="text-slate-400">
                            Development Training
                        </p>
                    </motion.div>

                    <motion.div
                        whileHover={{ y: -8 }}
                        className="
              bg-white/5
              border
              border-white/10
              rounded-3xl
              p-6
              text-center
            "
                    >
                        <FaDatabase className="text-4xl text-green-400 mx-auto mb-4" />

                        <h3 className="text-3xl font-bold">
                            MySQL
                        </h3>

                        <p className="text-slate-400">
                            Database Expertise
                        </p>
                    </motion.div>

                </div>

            </div>
        </section>
    );
}

export default Experience;