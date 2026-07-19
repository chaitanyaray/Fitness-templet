import { motion } from "framer-motion";
import ContactBg from "../../assets/images/contact-bg.webp";

const ContactHero = () => {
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
            {/* Background Image */}

            <img
                src={ContactBg}
                alt="Contact Hulk Fitness Studio"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/75" />

            {/* Gradient */}

            <div className="absolute inset-0 bg-gradient-to-r from-slate-950/90 via-slate-950/60 to-transparent" />

            {/* Decorative Glow */}

            <div className="absolute left-0 top-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-red-600/10 blur-[150px]" />

            {/* Content */}

            <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-6 lg:px-8">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-3xl"
                >

                    {/* Badge */}

                    <span
                        className="
                            inline-flex
                            rounded-full
                            border
                            border-red-500/30
                            bg-red-500/10
                            px-5
                            py-2
                            text-sm
                            font-semibold
                            uppercase
                            tracking-[4px]
                            text-red-500
                        "
                    >
                        Contact Hulk Fitness Studio
                    </span>

                    {/* Heading */}

                    <h1 className="mt-8 text-5xl font-black leading-tight text-white md:text-6xl xl:text-7xl">

                        Let's Build Your

                        <span className="block text-red-600">
                            Fitness Journey
                        </span>

                    </h1>

                    {/* Description */}

                    <p
                        className="
                            mt-8
                            max-w-2xl
                            text-lg
                            leading-8
                            text-slate-300
                        "
                    >
                        Have questions about memberships, personal training,
                        nutrition, or pricing? Our fitness experts are ready
                        to help you choose the perfect plan for your goals.
                    </p>

                </motion.div>

            </div>

        </section>
    );
};

export default ContactHero;