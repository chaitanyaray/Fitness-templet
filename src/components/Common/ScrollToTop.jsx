import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FaArrowUp } from "react-icons/fa";

const ScrollToTop = () => {
    const [visible, setVisible] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setVisible(window.scrollY > 350);
        };

        window.addEventListener("scroll", handleScroll);

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, []);

    const scrollTop = () => {
        window.scrollTo({
            top: 0,
            behavior: "smooth",
        });
    };

    return (
        <AnimatePresence>

            {visible && (

                <motion.button
                    initial={{
                        opacity: 0,
                        scale: 0.8,
                        y: 30,
                    }}
                    animate={{
                        opacity: 1,
                        scale: 1,
                        y: 0,
                    }}
                    exit={{
                        opacity: 0,
                        scale: 0.8,
                        y: 30,
                    }}
                    transition={{
                        duration: 0.3,
                    }}
                    onClick={scrollTop}
                    className="
                        fixed
                        bottom-28
                        right-5
                        z-40

                        flex
                        h-14
                        w-14
                        items-center
                        justify-center

                        rounded-full

                        border
                        border-white/10

                        bg-red-600

                        text-xl
                        text-white

                        shadow-lg

                        transition-all
                        duration-300

                        hover:scale-110
                        hover:bg-red-700

                        md:bottom-32
                    "
                    aria-label="Scroll to top"
                >
                    <FaArrowUp />
                </motion.button>

            )}

        </AnimatePresence>
    );
};

export default ScrollToTop;