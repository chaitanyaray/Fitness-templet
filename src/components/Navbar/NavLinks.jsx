import { Link, useLocation, useNavigate } from "react-router-dom";
import navItems from "../../data/navItems";
import useActiveSection from "./ActiveLink";

const NavLinks = ({ mobile = false, closeMenu }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const activeSection = useActiveSection();

    const goToSection = (section) => {
        if (closeMenu) closeMenu();

        if (location.pathname === "/") {
            const element = document.getElementById(section);

            if (element) {
                element.scrollIntoView({
                    behavior: "smooth",
                    block: "start",
                });
            }

            return;
        }

        navigate("/", {
            state: {
                scrollTo: section,
            },
        });
    };

    return (
        <>
            {navItems.map((item) => {
                const isSectionActive =
                    item.type === "section" &&
                    location.pathname === "/" &&
                    activeSection === item.section;

                const isPageActive =
                    item.type === "page" &&
                    location.pathname === item.path;

                const isActive = isSectionActive || isPageActive;

                const className = `
                    relative
                    group
                    text-sm
                    xl:text-base
                    font-semibold
tracking-wide
                    transition-all
                    duration-300
                    ${mobile
                        ? "block w-full py-3 text-left text-lg"
                        : "py-2"
                    }
                    ${isActive
                        ? "text-red-500"
                        : "text-white hover:text-red-500"
                    }
                `;

                if (item.type === "page") {
                    return (
                        <Link
                            key={item.title}
                            to={item.path}
                            onClick={closeMenu}
                            className={className}
                        >
                            {item.title}

                            {!mobile && (
                                <span
                                    className={`
                                        absolute
                                        left-0
                                        bottom-0
                                        h-[2px]
                                        rounded-full
                                        bg-red-500
                                        transition-all
                                        duration-300
                                        ${isActive
                                            ? "w-full"
                                            : "w-0 group-hover:w-full"
                                        }
                                    `}
                                />
                            )}
                        </Link>
                    );
                }

                return (
                    <button
                        key={item.title}
                        type="button"
                        onClick={() => goToSection(item.section)}
                        className={className}
                    >
                        {item.title}

                        {!mobile && (
                            <span
                                className={`
                                    absolute
                                    left-0
                                    bottom-0
                                    h-[2px]
                                    rounded-full
                                    bg-red-500
                                    transition-all
                                    duration-300
                                    ${isActive
                                        ? "w-full"
                                        : "w-0 group-hover:w-full"
                                    }
                                `}
                            />
                        )}
                    </button>
                );
            })}
        </>
    );
};

export default NavLinks;