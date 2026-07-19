import { motion } from "framer-motion";
import { FaStar } from "react-icons/fa";

const AboutFloatingStats = () => {
    return (
        <>
            {/* Top Card */}

            <motion.div
                initial={{ opacity: 0, y: -30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="
                    absolute
                    -top-6
                    right-6
                    rounded-3xl
                    border
                    border-white/10
                    bg-slate-900/80
                    px-6
                    py-5
                    backdrop-blur-xl
                "
            >
                <p className="text-3xl font-black text-white">
                    15+
                </p>

                <p className="text-sm text-slate-400">
                    Years Experience
                </p>
            </motion.div>

            {/* Bottom Left */}

            <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 }}
                className="
                    absolute
                    -bottom-8
                    left-0
                    rounded-3xl
                    border
                    border-white/10
                    bg-slate-900/80
                    px-6
                    py-5
                    backdrop-blur-xl
                "
            >
                <p className="text-3xl font-black text-red-500">
                    5000+
                </p>

                <p className="text-sm text-slate-400">
                    Active Members
                </p>
            </motion.div>

            {/* Bottom Right */}

            <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.6 }}
                className="
                    absolute
                    bottom-10
                    right-0
                    rounded-3xl
                    border
                    border-white/10
                    bg-slate-900/80
                    px-6
                    py-5
                    backdrop-blur-xl
                "
            >
                <div className="flex text-yellow-400">

                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />
                    <FaStar />

                </div>

                <p className="mt-2 text-white">
                    4.5 Rating
                </p>
            </motion.div>
        </>
    );
};

export default AboutFloatingStats;