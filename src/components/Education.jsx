import { motion } from "framer-motion";
import {
    FaGraduationCap,
    FaSchool,
    FaUniversity,
} from "react-icons/fa";

function Education() {
    const educationData = [
        {
            year: "2026",
            title: "MBA (Pursuing)",
            institute: "Nabira Mahavidyalaya, Katol",
            score: "Expected Completion: 2026",
            icon: <FaUniversity />,
            color: "text-purple-400",
        },

        {
            year: "2025",
            title: "Bachelor of Engineering (CSE)",
            institute:
                "P. R. Pote College of Engineering & Management, Amravati",
            score: "CGPA : 8.5",
            icon: <FaGraduationCap />,
            color: "text-blue-400",
        },

        {
            year: "2021",
            title: "Higher Secondary (12th)",
            institute:
                "Krushnabai Dandale Kanya Vidyalaya, Tiwasa",
            score: "85.33%",
            icon: <FaSchool />,
            color: "text-green-400",
        },

        {
            year: "2019",
            title: "Secondary (10th)",
            institute:
                "Krushnabai Dandale Kanya Vidyalaya, Tiwasa",
            score: "80.60%",
            icon: <FaSchool />,
            color: "text-pink-400",
        },
    ];

    return (
        <section
            id="education"
            className="relative py-28 px-6 bg-slate-950 overflow-hidden"
        >
            {/* Background Glow */}

            <div className="absolute top-0 left-20 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-0 right-20 w-72 h-72 bg-purple-500/10 blur-[120px] rounded-full"></div>

            <div className="max-w-6xl mx-auto relative z-10">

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
                    Education Journey
                </motion.h2>

                {/* Timeline */}

                <div className="relative">

                    {/* Center Line */}

                    <div
                        className="
              absolute
              left-6
              md:left-1/2
              top-0
              h-full
              w-1
              bg-gradient-to-b
              from-blue-500
              via-purple-500
              to-pink-500
            "
                    ></div>

                    {educationData.map((item, index) => (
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
                                delay: index * 0.1,
                            }}
                            className={`
                relative
                mb-12
                flex
                items-center
                ${index % 2 === 0
                                    ? "md:justify-start"
                                    : "md:justify-end"
                                }
              `}
                        >

                            {/* Dot */}

                            <div
                                className="
                  absolute
                  left-2
                  md:left-1/2
                  md:-translate-x-1/2
                  w-10
                  h-10
                  rounded-full
                  bg-slate-900
                  border-4
                  border-blue-500
                  flex
                  items-center
                  justify-center
                  text-blue-400
                  z-20
                "
                            >
                                {item.icon}
                            </div>

                            {/* Card */}

                            <motion.div
                                whileHover={{
                                    y: -10,
                                    scale: 1.02,
                                }}
                                className="
                  ml-16
                  md:ml-0
                  w-full
                  md:w-[45%]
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

                                <span
                                    className="
                    inline-block
                    px-4
                    py-2
                    rounded-full
                    bg-blue-500/10
                    text-blue-400
                    text-sm
                    mb-4
                  "
                                >
                                    {item.year}
                                </span>

                                <h3
                                    className={`text-2xl font-bold ${item.color}`}
                                >
                                    {item.title}
                                </h3>

                                <p className="mt-3 text-slate-300">
                                    {item.institute}
                                </p>

                                <p className="mt-4 text-lg font-semibold text-white">
                                    {item.score}
                                </p>

                            </motion.div>

                        </motion.div>
                    ))}

                </div>

            </div>
        </section>
    );
}

export default Education;