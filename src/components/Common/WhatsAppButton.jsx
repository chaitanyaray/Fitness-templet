import { FaWhatsapp } from "react-icons/fa";
import { motion, AnimatePresence } from "framer-motion";

const WhatsAppButton = ({ hide = false }) => {
    return (
        <AnimatePresence>

            {!hide && (

                <motion.a
                    href="https://wa.me/919876543210"
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 60 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 60 }}
                    transition={{ duration: 0.35 }}
                    className="
                        fixed
                        bottom-5
                        right-5
                        z-40

                        flex
                        items-center
                        gap-4

                        rounded-full
                        border
                        border-red-500/30

                        bg-slate-900/95
                        px-5
                        py-3

                        shadow-[0_10px_40px_rgba(239,68,68,0.18)]
                        backdrop-blur-xl

                        transition-all
                        duration-300
                        hover:scale-105

                        max-md:right-4
                        max-md:bottom-4
                    "
                >

                    {/* WhatsApp Icon */}

                    <div
                        className="
                            flex
                            h-14
                            w-14
                            items-center
                            justify-center
                            rounded-full
                            bg-[#25D366]
                            text-3xl
                            text-white
                            shadow-lg
                        "
                    >
                        <FaWhatsapp />
                    </div>

                    {/* Text */}

                    <div className="hidden sm:block">

                        <p className="text-xs uppercase tracking-widest text-slate-400">
                            Need Help?
                        </p>

                        <h3 className="text-xl font-bold text-white">
                            Chat with Coach
                        </h3>

                    </div>

                </motion.a>

            )}

        </AnimatePresence>
    );
};

export default WhatsAppButton;