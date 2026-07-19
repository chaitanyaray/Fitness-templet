import { motion } from "framer-motion";
import {
    FaDumbbell,
    FaHeartbeat,
    FaAppleAlt,
    FaUsers,
} from "react-icons/fa";

const benefits = [
    {
        icon: FaDumbbell,
        title: "Premium Equipment",
        text: "Train using imported strength and cardio machines.",
    },
    {
        icon: FaHeartbeat,
        title: "Certified Trainers",
        text: "Experienced coaches helping you achieve faster results.",
    },
    {
        icon: FaAppleAlt,
        title: "Nutrition Support",
        text: "Customized diet guidance based on your fitness goals.",
    },
    {
        icon: FaUsers,
        title: "Supportive Community",
        text: "Stay motivated with an energetic fitness environment.",
    },
];

const MembershipBenefits = () => {
    return (
        <section className="mt-12">

            <motion.div
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
            >

                <div className="text-center">

                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Membership Benefits
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white">

                        Why Become A

                        <span className="block text-red-600">
                            Hulk Fitness Studio Member?
                        </span>

                    </h2>

                </div>

                <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-4">

                    {benefits.map((item, index) => {

                        const Icon = item.icon;

                        return (

                            <motion.div
                                key={index}
                                whileHover={{ y: -8 }}
                                className="
                                    rounded-3xl
                                    border
                                    border-white/10
                                    bg-slate-900/70
                                    p-6
                                    backdrop-blur-xl
                                    transition
                                "
                            >

                                <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-600/10 text-3xl text-red-500">

                                    <Icon />

                                </div>

                                <h3 className="text-xl font-bold text-white">

                                    {item.title}

                                </h3>

                                <p className="mt-3 leading-7 text-slate-400">

                                    {item.text}

                                </p>

                            </motion.div>

                        );

                    })}

                </div>

            </motion.div>

        </section>
    );
};

export default MembershipBenefits;