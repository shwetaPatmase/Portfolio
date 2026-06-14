import { FaTimes, FaGithub } from "react-icons/fa";

function ProjectModal({ project, onClose }) {
    if (!project) return null;

    return (
        <div
            className="
      fixed inset-0 z-[100]
      bg-black/70
      backdrop-blur-md
      flex items-center justify-center
      p-4
    "
        >
            <div
                className="
        bg-slate-900
        max-w-3xl
        w-full
        rounded-3xl
        overflow-hidden
        border border-white/10
      "
            >
                <div className="relative">

                    <img
                        src={project.image}
                        alt={project.title}
                        className="w-full h-72 object-cover"
                    />

                    <button
                        onClick={onClose}
                        className="
              absolute top-4 right-4
              bg-black/60
              p-3 rounded-full
            "
                    >
                        <FaTimes />
                    </button>

                </div>

                <div className="p-8">

                    <h2 className="text-4xl font-bold text-blue-400">
                        {project.title}
                    </h2>

                    <p className="mt-4 text-slate-300">
                        {project.description}
                    </p>

                    <h3 className="mt-8 text-xl font-semibold">
                        Technologies Used
                    </h3>

                    <div className="flex flex-wrap gap-3 mt-4">
                        {project.tech.map((tech, i) => (
                            <span
                                key={i}
                                className="
                  px-4 py-2
                  rounded-full
                  bg-slate-800
                "
                            >
                                {tech}
                            </span>
                        ))}
                    </div>

                    <h3 className="mt-8 text-xl font-semibold">
                        Key Features
                    </h3>

                    <ul className="mt-4 space-y-2">
                        {project.features.map((feature, i) => (
                            <li key={i}>
                                ✓ {feature}
                            </li>
                        ))}
                    </ul>

                    <a
                        href={project.github}
                        target="_blank"
                        rel="noreferrer"
                        className="
              inline-flex
              items-center gap-2
              mt-8
              px-6 py-3
              rounded-xl
              bg-gradient-to-r
              from-blue-600
              to-purple-600
            "
                    >
                        <FaGithub />
                        View Repository
                    </a>

                </div>
            </div>
        </div>
    );
}

export default ProjectModal;