import { useEffect, useState } from "react";
import { FaBars } from "react-icons/fa";
import { motion } from "framer-motion";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import MobileMenu from "./MobileMenu";

import JoinButton from "../Common/JoinButton";
import WhatsAppButton from "../Common/WhatsAppButton";

const Navbar = () => {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 40);
        };

        window.addEventListener("scroll", handleScroll);

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = isMenuOpen ? "hidden" : "auto";

        return () => {
            document.body.style.overflow = "auto";
        };
    }, [isMenuOpen]);

    return (
        <>
            <motion.header
                initial={{ y: -80 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.45 }}
                className={`
                    fixed
                    top-0
                    left-0
                    z-50
                    w-full
                    transition-all
                    duration-300
                    ${isScrolled
                        ? "border-b border-white/10 bg-slate-950/95 backdrop-blur-xl shadow-xl"
                        : "bg-gradient-to-b from-black/70 to-transparent"
                    }
                `}
            >
                <div
                    className="
                        mx-auto
                        flex
                        h-[74px]
                        lg:h-[88px]
                        max-w-[1400px]
                        items-center
                        justify-between
                        gap-4
                        px-4
                        xl:px-8
                    "
                >
                    {/* Logo */}

                    <div className="flex-shrink-0">
                        <Logo />
                    </div>

                    {/* Desktop Navigation */}

                    <nav
                        className="
                            hidden
                            flex-1
                            items-center
                            justify-center
                            gap-4
                            xl:gap-6
                            2xl:gap-8
                            lg:flex
                        "
                    >
                        <NavLinks />
                    </nav>

                    {/* Join Button */}

                    <div className="hidden flex-shrink-0 lg:block">
                        <JoinButton
                            className="
                                inline-flex
                                items-center
                                justify-center
                                gap-2
                                rounded-full
                                bg-red-600
                                px-6
                                py-2.5
                                text-[15px]
                                font-semibold
                                text-white
                                shadow-lg
                                transition-all
                                duration-300
                                hover:-translate-y-0.5
                                hover:bg-red-700
                                hover:shadow-red-600/30
                            "
                        />
                    </div>

                    {/* Mobile Menu Button */}

                    <button
                        type="button"
                        aria-label="Open navigation menu"
                        aria-expanded={isMenuOpen}
                        onClick={() => setIsMenuOpen(true)}
                        className="
                            block
                            rounded-xl
                            p-3
                            text-2xl
                            text-white
                            transition-all
                            duration-300
                            hover:bg-white/10
                            lg:hidden
                        "
                    >
                        <FaBars />
                    </button>
                </div>
            </motion.header>

            {/* Mobile Menu */}

            <MobileMenu
                isOpen={isMenuOpen}
                closeMenu={() => setIsMenuOpen(false)}
            />

            {/* WhatsApp */}

            <WhatsAppButton hide={isMenuOpen} />
        </>
    );
};

export default Navbar;