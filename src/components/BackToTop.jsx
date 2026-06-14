import { useEffect, useState } from "react";
import { FaArrowUp } from "react-icons/fa";

function BackToTop() {
    const [visible, setVisible] =
        useState(false);

    useEffect(() => {
        const toggle = () => {
            setVisible(window.scrollY > 400);
        };

        window.addEventListener(
            "scroll",
            toggle
        );

        return () =>
            window.removeEventListener(
                "scroll",
                toggle
            );
    }, []);

    if (!visible) return null;

    return (
        <button
            onClick={() =>
                window.scrollTo({
                    top: 0,
                    behavior: "smooth",
                })
            }
            className="
        fixed
        bottom-8
        right-8
        w-14
        h-14
        rounded-full
        bg-gradient-to-r
        from-blue-600
        to-purple-600
        shadow-lg
        z-50
        hover:scale-110
        duration-300
      "
        >
            <FaArrowUp className="mx-auto" />
        </button>
    );
}

export default BackToTop;