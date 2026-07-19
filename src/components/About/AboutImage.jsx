import { motion } from "framer-motion";
import { FaStar, FaDumbbell } from "react-icons/fa";
import AboutImage from "../../assets/images/about-gym.webp";

const AboutImageSection = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 70 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative w-full mt-6 lg:mt-10"
        >
            {/* Background Glow */}

            <div className="absolute right-10 top-16 h-96 w-96 rounded-full bg-red-600/20 blur-[150px]" />

            {/* Main Image */}

            <motion.div
                whileHover={{ scale: 1.015 }}
                transition={{ duration: 0.4 }}
                className="
                    relative
                    overflow-hidden
                    rounded-[32px]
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
                        h-[520px]
                        w-full
                        object-cover
                        transition-all
                        duration-700
                        hover:scale-105
                    "
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />

            </motion.div>

            {/* Experience */}

            <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="
                    absolute
                    bottom-8
                    left-8
                    rounded-2xl
                    border
                    border-white/10
                    bg-slate-900/90
                    px-6
                    py-5
                    backdrop-blur-xl
                    shadow-xl
                "
            >
                <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 text-white">
                        <FaDumbbell size={22} />
                    </div>

                    <div>
                        <h3 className="text-3xl font-black text-white">
                            10+
                        </h3>

                        <p className="text-sm text-slate-400">
                            Years Experience
                        </p>
                    </div>

                </div>

            </motion.div>

            {/* Rating */}

            <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4, repeat: Infinity }}
                className="
                    absolute
                    top-8
                    right-8
                    rounded-2xl
                    border
                    border-white/10
                    bg-slate-900/90
                    px-6
                    py-5
                    backdrop-blur-xl
                    shadow-xl
                "
            >
                <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-yellow-500 text-black">
                        <FaStar />
                    </div>

                    <div>

                        <h4 className="text-xl font-bold text-white">
                            4.5 / 5
                        </h4>

                        <p className="text-sm text-slate-400">
                            Member Rating
                        </p>

                    </div>

                </div>

            </motion.div>

        </motion.div>
    );
};

export default AboutImageSection;