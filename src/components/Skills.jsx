import { motion } from "framer-motion";
import {
    FaJava,
    FaPython,
    FaReact,
    FaGitAlt,
    FaGithub,
    FaHtml5,
    FaCss3Alt,
} from "react-icons/fa";

import {
    SiJavascript,
    SiSpringboot,
    SiMysql,
    SiTailwindcss,
    SiHibernate,
    SiPostman,
} from "react-icons/si";

function Skills() {
    const skills = [
        {
            name: "Java",
            level: 95,
            icon: <FaJava />,
        },

        {
            name: "Spring Boot",
            level: 90,
            icon: <SiSpringboot />,
        },

        {
            name: "React.js",
            level: 88,
            icon: <FaReact />,
        },

        {
            name: "Hibernate",
            level: 85,
            icon: <SiHibernate />,
        },

        {
            name: "MySQL",
            level: 85,
            icon: <SiMysql />,
        },

        {
            name: "JavaScript",
            level: 80,
            icon: <SiJavascript />,
        },

        {
            name: "HTML5",
            level: 95,
            icon: <FaHtml5 />,
        },

        {
            name: "CSS3",
            level: 90,
            icon: <FaCss3Alt />,
        },

        {
            name: "Tailwind CSS",
            level: 88,
            icon: <SiTailwindcss />,
        },

        {
            name: "Python",
            level: 70,
            icon: <FaPython />,
        },

        {
            name: "C Programming",
            level: 80,
            icon: "C",
        },

        {
            name: "DSA (Basic)",
            level: 75,
            icon: "DSA",
        },

        {
            name: "Postman",
            level: 85,
            icon: <SiPostman />,
        },

        {
            name: "Manual Testing",
            level: 80,
            icon: "MT",
        },

        {
            name: "Git",
            level: 85,
            icon: <FaGitAlt />,
        },

        {
            name: "GitHub",
            level: 90,
            icon: <FaGithub />,
        },
    ];

    return (
        <section
            id="skills"
            className="py-28 px-6 bg-slate-950"
        >
            <div className="max-w-7xl mx-auto">

                <motion.h2
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7 }}
                    className="
            text-5xl
            font-bold
            text-center
            mb-16
            bg-gradient-to-r
            from-blue-400
            via-purple-400
            to-pink-400
            bg-clip-text
            text-transparent
          "
                >
                    Skills & Technologies
                </motion.h2>

                <div className="grid md:grid-cols-2 gap-8">

                    {skills.map((skill, index) => (
                        <motion.div
                            key={index}
                            initial={{
                                opacity: 0,
                                y: 40,
                            }}
                            whileInView={{
                                opacity: 1,
                                y: 0,
                            }}
                            transition={{
                                duration: 0.6,
                                delay: index * 0.05,
                            }}
                            whileHover={{
                                scale: 1.03,
                            }}
                            className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-2xl
                p-6
                hover:border-blue-500/50
                hover:shadow-[0_0_25px_rgba(59,130,246,0.3)]
                transition-all
              "
                        >

                            <div className="flex justify-between items-center mb-4">

                                <div className="flex items-center gap-3">

                                    <div className="text-3xl text-blue-400">
                                        {skill.icon}
                                    </div>

                                    <h3 className="font-semibold text-lg">
                                        {skill.name}
                                    </h3>

                                </div>

                                <span className="text-blue-400 font-semibold">
                                    {skill.level}%
                                </span>

                            </div>

                            <div className="w-full h-3 bg-slate-800 rounded-full overflow-hidden">

                                <motion.div
                                    initial={{
                                        width: 0,
                                    }}
                                    whileInView={{
                                        width: `${skill.level}%`,
                                    }}
                                    transition={{
                                        duration: 1,
                                    }}
                                    className="
                    h-full
                    rounded-full
                    bg-gradient-to-r
                    from-blue-500
                    via-purple-500
                    to-pink-500
                  "
                                />

                            </div>

                        </motion.div>
                    ))}

                </div>

                {/* Extra Skills Section */}

                <div className="mt-20 text-center">

                    <h3 className="text-3xl font-bold mb-8">
                        Additional Knowledge
                    </h3>

                    <div className="flex flex-wrap justify-center gap-4">

                        {[
                            "JPA",
                            "Spring MVC",
                            "REST APIs",
                            "OOP",
                            "Collections",
                            "Exception Handling",
                            "JDBC",
                            "Multithreading",
                            "File Handling",
                            "Maven",
                            "STS",
                            "Eclipse",
                            "SQL",
                            "Responsive Design",
                        ].map((item) => (
                            <span
                                key={item}
                                className="
                  px-5 py-3
                  rounded-full
                  bg-slate-800
                  hover:bg-blue-600
                  hover:scale-110
                  duration-300
                  cursor-pointer
                "
                            >
                                {item}
                            </span>
                        ))}

                    </div>

                </div>

            </div>
        </section>
    );
}

export default Skills;