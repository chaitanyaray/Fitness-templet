import { motion } from "framer-motion";
import MembershipBg from "../../assets/images/membership-bg.webp";

const MembershipHero = () => {
    return (
        <section
            className="
                relative
                h-[460px]
                overflow-hidden
                pt-24
                lg:pt-28
            "
        >
            {/* Background */}

            <img
                src={MembershipBg}
                alt="Membership"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Gradient */}

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />

            {/* Glow */}

            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            {/* Content */}

            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >
                    <h1 className="text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl">

                        Start Your

                        <span className="block text-red-600">
                            Fitness Journey
                        </span>

                    </h1>

                    <p className="mt-8 max-w-2xl text-lg leading-8 text-slate-300">

                        Complete your membership registration and become part
                        of Hyderabad's fastest-growing premium fitness
                        community. Our certified trainers are ready to help
                        you achieve your fitness goals.

                    </p>

                </motion.div>

            </div>

        </section>
    );
};

export default MembershipHero;