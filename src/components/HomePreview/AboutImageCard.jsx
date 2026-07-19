import { motion } from "framer-motion";

import AboutImage from "../../assets/images/about-preview.webp";
import AboutFloatingStats from "./AboutFloatingStats";

const AboutImageCard = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 80 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative flex justify-center"
        >
            {/* Background Glow */}

            <div
                className="
                    absolute
                    bottom-10
                    h-[420px]
                    w-[420px]
                    rounded-full
                    bg-red-600/20
                    blur-[140px]
                "
            />

            {/* Image Card */}

            <motion.div
                whileHover={{
                    y: -8,
                }}
                transition={{
                    duration: 0.35,
                }}
                className="
                    relative
                    overflow-hidden
                    rounded-[36px]
                    border
                    border-white/10
                    bg-slate-900
                    shadow-[0_35px_90px_rgba(0,0,0,0.45)]
                "
            >
                <img
                    src={AboutImage}
                    alt="Hulk Fitness Studio Gym"
                    className="
                        h-[720px]
                        w-[560px]
                        object-cover
                        object-center
                    "
                />

                {/* Overlay */}

                <div
                    className="
                        absolute
                        inset-0
                        bg-gradient-to-t
                        from-black/40
                        via-transparent
                        to-transparent
                    "
                />
            </motion.div>

            {/* Floating Cards */}

            <AboutFloatingStats />

        </motion.div>
    );
};

export default AboutImageCard;