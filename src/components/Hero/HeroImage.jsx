import { motion } from "framer-motion";
import HeroImage from "../../assets/images/hero.png";

const HeroImageSection = () => {
    return (
        <motion.div
            initial={{ opacity: 0, x: 80 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1 }}
            className="
                relative
                hidden
                lg:flex
                lg:w-[45%]
                items-center
                justify-center
                self-stretch
            "
        >
            <div className="absolute inset-0 rounded-[3rem] bg-linear-to-br from-red-600/15 via-transparent to-slate-950/0" />

            <div className="absolute bottom-10 right-10 h-130 w-130 rounded-full bg-red-600/20 blur-[180px]" />

            <motion.div
                animate={{
                    y: [0, -8, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                }}
                className="
                    absolute
                    top-10
                    right-6
                    z-20
                    rounded-3xl
                    border
                    border-white/10
                    bg-white/10
                    px-6
                    py-5
                    backdrop-blur-xl
                    shadow-2xl
                "
            >
                <p className="text-xs uppercase tracking-[4px] text-red-400">
                    24/7 Gym Access
                </p>

                <h3 className="mt-2 text-3xl font-black text-white">
                    Train Anytime
                </h3>

                <p className="mt-2 text-sm text-slate-300">
                    Your schedule, your way.
                </p>
            </motion.div>

            <motion.img
                src={HeroImage}
                alt="Professional Gym Athlete"
                animate={{
                    y: [0, -10, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
                className="
                    relative
                    z-10
                    w-[470px]
                    xl:w-[540px]
                    object-contain
                    select-none
                    pointer-events-none
                    drop-shadow-[0_70px_120px_rgba(239,68,68,0.35)]
                "
            />

            <motion.div
                animate={{
                    y: [0, 6, 0],
                }}
                transition={{
                    duration: 4,
                    repeat: Infinity,
                }}
                className="
                    absolute
                    bottom-12
                    left-10
                    z-20
                    rounded-3xl
                    border
                    border-white/10
                    bg-black/50
                    px-6
                    py-5
                    backdrop-blur-xl
                    shadow-2xl
                "
            >
                <p className="text-xs uppercase tracking-[4px] text-slate-400">
                    Performance Focus
                </p>

                <p className="mt-2 text-sm text-white">
                    Personalized workouts designed to build real power.
                </p>
            </motion.div>
        </motion.div>
    );
};

export default HeroImageSection;