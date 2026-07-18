import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaArrowRight,
    FaCheck,
    FaStar,
} from "react-icons/fa";

const plans = [
    {
        id: 1,
        name: "Basic",
        price: "₹1,499",
        popular: false,
        features: [
            "Gym Access",
            "Locker Facility",
            "Cardio & Strength Area",
        ],
    },
    {
        id: 2,
        name: "Standard",
        price: "₹2,499",
        popular: true,
        features: [
            "Personal Trainer",
            "Diet Consultation",
            "Group Classes",
        ],
    },
    {
        id: 3,
        name: "Premium",
        price: "₹3,999",
        popular: false,
        features: [
            "Unlimited PT Sessions",
            "VIP Benefits",
            "Recovery Sessions",
        ],
    },
];

const PricingPreview = () => {
    return (
        <section className="bg-slate-900 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >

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
                        Membership Plans
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Affordable Plans
                        <span className="block text-red-600">
                            For Every Lifestyle
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Choose the membership that best fits your goals and
                        enjoy premium facilities with expert guidance.
                    </p>

                </motion.div>

                {/* Cards */}

                <div className="grid gap-8 lg:grid-cols-3">

                    {plans.map((plan, index) => (

                        <motion.div
                            key={plan.id}
                            initial={{ opacity: 0, y: 40 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{
                                delay: index * 0.15,
                            }}
                            whileHover={{
                                y: -10,
                            }}
                            className={`
                                relative
                                rounded-[32px]
                                border
                                p-8
                                transition-all
                                duration-300
                                ${plan.popular
                                    ? "border-red-500 bg-gradient-to-b from-red-600/10 to-slate-900"
                                    : "border-white/10 bg-slate-950"
                                }
                            `}
                        >

                            {plan.popular && (
                                <div
                                    className="
                                        absolute
                                        right-5
                                        top-5
                                        flex
                                        items-center
                                        gap-2
                                        rounded-full
                                        bg-red-600
                                        px-4
                                        py-2
                                        text-xs
                                        font-bold
                                        uppercase
                                        tracking-[2px]
                                        text-white
                                    "
                                >
                                    <FaStar />

                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-3xl font-black text-white">
                                {plan.name}
                            </h3>

                            <div className="mt-6">

                                <span className="text-5xl font-black text-red-500">
                                    {plan.price}
                                </span>

                                <span className="ml-2 text-slate-400">
                                    /month
                                </span>

                            </div>

                            <div className="mt-8 space-y-4">

                                {plan.features.map((feature) => (

                                    <div
                                        key={feature}
                                        className="flex items-center gap-3"
                                    >

                                        <FaCheck className="text-green-400" />

                                        <span className="text-slate-300">
                                            {feature}
                                        </span>

                                    </div>

                                ))}

                            </div>

                        </motion.div>

                    ))}

                </div>

                {/* Button */}

                <div className="mt-16 text-center">

                    <Link
                        to="/pricing"
                        className="
                            inline-flex
                            items-center
                            gap-3
                            rounded-full
                            bg-red-600
                            px-8
                            py-4
                            text-lg
                            font-semibold
                            text-white
                            transition-all
                            duration-300
                            hover:scale-105
                            hover:bg-red-700
                        "
                    >
                        View Full Pricing

                        <FaArrowRight />

                    </Link>

                </div>

            </div>

        </section>
    );
};

export default PricingPreview;