import { useEffect, useState } from "react";

const useActiveSection = () => {
    const [activeSection, setActiveSection] = useState("home");

    useEffect(() => {
        const handleScroll = () => {
            const sections = document.querySelectorAll("section[id]");

            let current = "home";

            sections.forEach((section) => {
                const top = section.offsetTop - 120;
                const height = section.offsetHeight;

                if (
                    window.scrollY >= top &&
                    window.scrollY < top + height
                ) {
                    current = section.id;
                }
            });

            setActiveSection(current);
        };

        window.addEventListener("scroll", handleScroll);

        handleScroll();

        return () =>
            window.removeEventListener("scroll", handleScroll);
    }, []);

    return activeSection;
};

export default useActiveSection;