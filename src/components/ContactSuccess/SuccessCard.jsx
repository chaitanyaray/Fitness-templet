import { motion } from "framer-motion";
import {
    FaCheckCircle,
    FaPaperPlane,
    FaUserCheck,
} from "react-icons/fa";

const SuccessCard = ({
    type = "contact",
    badge,
    title,
    highlight,
    description,
    responseTime = "Within the next 24 Hours",
}) => {

    const BadgeIcon =
        type === "membership"
            ? FaUserCheck
            : FaPaperPlane;

    return (
        <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
            className="
                relative
                overflow-hidden
                rounded-[36px]
                border
                border-white/10
                bg-white/5
                p-10
                text-center
                backdrop-blur-xl
            "
        >
            {/* Background Glow */}

            <div className="absolute left-1/2 top-0 h-80 w-80 -translate-x-1/2 rounded-full bg-green-500/10 blur-[140px]" />

            {/* Success Icon */}

            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{
                    delay: 0.2,
                    type: "spring",
                    stiffness: 140,
                }}
                className="
                    relative
                    z-10
                    mx-auto
                    flex
                    h-28
                    w-28
                    items-center
                    justify-center
                    rounded-full
                    bg-green-500
                    text-6xl
                    text-white
                    shadow-[0_0_45px_rgba(34,197,94,0.45)]
                "
            >
                <FaCheckCircle />
            </motion.div>

            {/* Badge */}

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="
                    mt-8
                    inline-flex
                    items-center
                    gap-2
                    rounded-full
                    border
                    border-green-500/30
                    bg-green-500/10
                    px-5
                    py-2
                    text-sm
                    font-semibold
                    uppercase
                    tracking-[3px]
                    text-green-400
                "
            >
                <BadgeIcon />

                {badge}
            </motion.div>

            {/* Heading */}

            <motion.h1
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="
                    mt-8
                    text-4xl
                    font-black
                    text-white
                    md:text-6xl
                "
            >
                {title}

                <span className="block text-green-400">
                    {highlight}
                </span>
            </motion.h1>

            {/* Description */}

            <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="
                    mx-auto
                    mt-8
                    max-w-2xl
                    text-lg
                    leading-8
                    text-slate-300
                "
            >
                {description}
            </motion.p>

            {/* Bottom Box */}

            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.9 }}
                className="
                    mt-10
                    rounded-2xl
                    border
                    border-green-500/20
                    bg-green-500/10
                    px-6
                    py-4
                "
            >
                <p className="font-semibold text-green-300">
                    Expected Response Time
                </p>

                <p className="mt-2 text-slate-300">
                    {responseTime}
                </p>

            </motion.div>

        </motion.div>
    );
};

export default SuccessCard;