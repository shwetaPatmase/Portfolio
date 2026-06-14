import { useState } from "react";
import { Link } from "react-scroll";
import { HiMenuAlt3, HiX } from "react-icons/hi";

function Navbar() {
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        "home",
        "about",
        "skills",
        "education",
        "experience",
        "projects",
        "contact",
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 backdrop-blur-xl bg-slate-950/70 border-b border-white/10">

            <div className="max-w-7xl mx-auto px-6">

                <div className="flex items-center justify-between h-20">

                    {/* Logo */}

                    <h1 className="text-2xl md:text-3xl font-bold cursor-pointer">

                        <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                            Shweta Patmase
                        </span>

                    </h1>

                    {/* Desktop Menu */}

                    <div className="hidden md:flex items-center gap-8">

                        {navLinks.map((item) => (
                            <Link
                                key={item}
                                to={item}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                className="capitalize cursor-pointer text-slate-300 hover:text-blue-400 transition duration-300 relative group"
                            >
                                {item}

                                <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-blue-500 transition-all duration-300 group-hover:w-full"></span>
                            </Link>
                        ))}

                        <a
                            href="#"
                            className="
                px-5 py-2
                rounded-xl
                bg-gradient-to-r
                from-blue-600
                to-purple-600
                hover:scale-105
                duration-300
                shadow-lg
              "
                        >
                            Resume
                        </a>

                    </div>

                    {/* Mobile Menu Button */}

                    <button
                        className="md:hidden text-3xl"
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {isOpen ? <HiX /> : <HiMenuAlt3 />}
                    </button>

                </div>

            </div>

            {/* Mobile Menu */}

            {isOpen && (
                <div
                    className="
          md:hidden
          bg-slate-900/95
          backdrop-blur-xl
          border-t
          border-slate-800
        "
                >
                    <div className="flex flex-col p-6 gap-5">

                        {navLinks.map((item) => (
                            <Link
                                key={item}
                                to={item}
                                smooth={true}
                                duration={500}
                                offset={-80}
                                onClick={() => setIsOpen(false)}
                                className="
                  capitalize
                  text-lg
                  cursor-pointer
                  hover:text-blue-400
                  transition
                "
                            >
                                {item}
                            </Link>
                        ))}

                        <a
                            href="/resume.pdf"
                            download="Shweta_Patmase_Resume.pdf"
                            className="
  px-6 py-3
  rounded-xl
  bg-gradient-to-r
  from-blue-600
  to-purple-600
  hover:scale-105
  duration-300
"
                        >
                            Download Resume
                        </a>
                    </div>
                </div>
            )}
        </nav>
    );
}

export default Navbar;