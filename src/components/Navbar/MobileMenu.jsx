import { AnimatePresence, motion } from "framer-motion";
import { FaTimes } from "react-icons/fa";

import Logo from "./Logo";
import NavLinks from "./NavLinks";
import JoinButton from "../Common/JoinButton";

const MobileMenu = ({ isOpen, closeMenu }) => {
    return (
        <AnimatePresence>
            {isOpen && (
                <>
                    {/* Overlay */}

                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        onClick={closeMenu}
                        className="fixed inset-0 z-40 bg-black/70 backdrop-blur-sm"
                    />

                    {/* Drawer */}

                    <motion.aside
                        initial={{ x: "-100%" }}
                        animate={{ x: 0 }}
                        exit={{ x: "-100%" }}
                        transition={{
                            duration: 0.35,
                            ease: "easeOut",
                        }}
                        className="
                            fixed
                            left-0
                            top-0
                            z-50
                            flex
                            h-screen
                            w-[90%]
                            max-w-[380px]
                            flex-col
                            bg-slate-950
                            shadow-2xl
                        "
                    >
                        {/* Header */}

                        <div
                            className="
                                flex
                                items-center
                                justify-between
                                border-b
                                border-white/10
                                px-6
                                py-6
                            "
                        >
                            <Logo />

                            <button
                                onClick={closeMenu}
                                className="
                                    flex
                                    h-10
                                    w-10
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-white/10
                                    text-white
                                    transition
                                    hover:bg-red-600
                                "
                            >
                                <FaTimes />
                            </button>
                        </div>

                        {/* Navigation */}

                        <nav className="flex-1 px-8 py-8">
                            <div className="space-y-3">
                                <NavLinks
                                    mobile
                                    closeMenu={closeMenu}
                                />
                            </div>
                        </nav>

                        {/* Footer */}

                        <div className="border-t border-white/10 p-8">
                            <JoinButton
                                className="
                                    flex
                                    w-full
                                    items-center
                                    justify-center
                                    rounded-full
                                    bg-red-600
                                    py-4
                                    text-lg
                                    font-bold
                                    text-white
                                    transition
                                    hover:bg-red-700
                                "
                            />

                            <p className="mt-6 text-center text-xs text-slate-500">
                                © Hulk Fitness Studio
                            </p>
                        </div>
                    </motion.aside>
                </>
            )}
        </AnimatePresence>
    );
};

export default MobileMenu;