import { useState } from "react";
import { projects } from "./data/projects";
import { motion } from "framer-motion";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";
import Tilt from "react-parallax-tilt";

import ProjectModal from "./ProjectModal";

function Projects() {
    const [selectedProject, setSelectedProject] =
        useState(null);

    return (
        <section
            id="projects"
            className="relative py-28 px-6 bg-slate-950 overflow-hidden"
        >

            <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500/10 blur-[120px] rounded-full"></div>

            <div className="absolute bottom-10 right-10 w-80 h-80 bg-purple-500/10 blur-[120px] rounded-full"></div>

            <div className="max-w-7xl mx-auto relative z-10">

                <h2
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
                    Featured Projects
                </h2>

                <div className="space-y-16">

                    {projects.map((project) => (

                        <motion.div
                            key={project.id}
                            whileHover={{ scale: 1.02 }}
                            className="
                bg-white/5
                backdrop-blur-xl
                border
                border-white/10
                rounded-3xl
                overflow-hidden
                hover:border-blue-500/30
              "
                        >

                            <div className="grid lg:grid-cols-2 gap-10 p-8">

                                <div className="overflow-hidden rounded-2xl">

                                    <img
                                        src={project.image}
                                        alt={project.title}
                                        onClick={() =>
                                            window.open(
                                                project.github,
                                                "_blank"
                                            )
                                        }
                                        className="
                      w-full
                      h-[320px]
                      object-cover
                      cursor-pointer
                      duration-700
                      hover:scale-110
                    "
                                    />

                                </div>

                                <div>

                                    <h3 className="text-4xl font-bold">
                                        {project.title}
                                    </h3>

                                    <p className="mt-4 text-slate-400">
                                        {project.description}
                                    </p>

                                    <div className="flex flex-wrap gap-2 mt-6">

                                        {project.tech.map((tech) => (
                                            <span
                                                key={tech}
                                                className="
                          px-3 py-2
                          rounded-full
                          bg-slate-800
                        "
                                            >
                                                {tech}
                                            </span>
                                        ))}

                                    </div>

                                    <div className="flex gap-4 mt-8">

                                        <a
                                            href={project.github}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="
                        flex items-center gap-2
                        px-6 py-3
                        rounded-xl
                        bg-gradient-to-r
                        from-blue-600
                        to-purple-600
                      "
                                        >
                                            <FaGithub />
                                            GitHub
                                        </a>

                                        <button
                                            onClick={() =>
                                                setSelectedProject(project)
                                            }
                                            className="
                        flex items-center gap-2
                        px-6 py-3
                        rounded-xl
                        border border-slate-700
                      "
                                        >
                                            <FaExternalLinkAlt />
                                            Details
                                        </button>

                                    </div>

                                </div>

                            </div>

                        </motion.div>
                    ))}

                </div>

            </div>

            <ProjectModal
                project={selectedProject}
                onClose={() =>
                    setSelectedProject(null)
                }
            />

        </section>
    );
}

export default Projects;