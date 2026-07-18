import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import {
    FaCheck,
    FaStar,
    FaArrowRight,
} from "react-icons/fa";

const plans = [
    {
        id: 1,
        name: "Basic",
        price: "₹1,499",
        duration: "/month",
        popular: false,
        features: [
            "Gym Access",
            "Locker Facility",
            "Cardio Area",
            "Strength Equipment",
            "Free Fitness Assessment",
        ],
    },
    {
        id: 2,
        name: "Standard",
        price: "₹2,499",
        duration: "/month",
        popular: true,
        features: [
            "Everything in Basic",
            "Personal Trainer",
            "Diet Consultation",
            "Group Classes",
            "Progress Tracking",
            "Priority Support",
        ],
    },
    {
        id: 3,
        name: "Premium",
        price: "₹3,999",
        duration: "/month",
        popular: false,
        features: [
            "Everything in Standard",
            "Unlimited PT Sessions",
            "Customized Nutrition Plan",
            "Body Composition Analysis",
            "Recovery Sessions",
            "VIP Member Benefits",
        ],
    },
];

const PricingPlans = ({
    buttonText = "Choose Plan",
    selectedPlan,
    onPlanSelect,
}) => {
    return (
        <section className="bg-slate-950 py-24">

            <div className="mx-auto max-w-7xl px-6">

                {/* Heading */}

                <motion.div
                    initial={{ opacity: 0, y: 40 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto mb-20 max-w-3xl text-center"
                >
                    <span className="inline-flex rounded-full border border-red-500/30 bg-red-500/10 px-5 py-2 text-sm font-semibold uppercase tracking-[4px] text-red-500">
                        Membership Plans
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Flexible Plans For
                        <span className="block text-red-600">
                            Every Fitness Goal
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Choose the membership that fits your lifestyle and
                        achieve your goals with expert guidance.
                    </p>
                </motion.div>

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
                            whileHover={{ y: -10 }}
                            className={`relative rounded-[36px] border p-10 transition-all duration-300 ${plan.popular
                                    ? "border-red-500 bg-gradient-to-b from-red-600/10 to-slate-900 shadow-[0_0_40px_rgba(239,68,68,0.2)]"
                                    : "border-white/10 bg-slate-900"
                                }`}
                        >

                            {plan.popular && (
                                <div className="absolute right-6 top-6 flex items-center gap-2 rounded-full bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-[2px] text-white">
                                    <FaStar />
                                    Most Popular
                                </div>
                            )}

                            <h3 className="text-3xl font-black text-white">
                                {plan.name}
                            </h3>

                            <div className="mt-8">
                                <span className="text-5xl font-black text-red-500">
                                    {plan.price}
                                </span>

                                <span className="ml-2 text-slate-400">
                                    {plan.duration}
                                </span>
                            </div>

                            <div className="mt-10 space-y-5">
                                {plan.features.map((feature) => (
                                    <div
                                        key={feature}
                                        className="flex items-center gap-4"
                                    >
                                        <FaCheck className="text-green-400" />
                                        <span className="text-slate-300">
                                            {feature}
                                        </span>
                                    </div>
                                ))}
                            </div>

                            <div className="mt-12">

                                {onPlanSelect ? (

                                    <button
                                        onClick={() => onPlanSelect(plan.name)}
                                        className={`
                                            flex
                                            w-full
                                            items-center
                                            justify-center
                                            gap-3
                                            rounded-full
                                            px-8
                                            py-4
                                            font-semibold
                                            transition-all
                                            duration-300
                                            ${selectedPlan === plan.name
                                                ? "bg-green-600 text-white"
                                                : plan.popular
                                                    ? "bg-red-600 text-white hover:bg-red-700"
                                                    : "border border-white/10 bg-white/5 text-white hover:border-red-500 hover:bg-red-600"
                                            }
                                        `}
                                    >
                                        {selectedPlan === plan.name
                                            ? "Selected"
                                            : buttonText}

                                        <FaArrowRight />
                                    </button>

                                ) : (

                                    <Link
                                        to="/membership"
                                        className={`
                                            flex
                                            w-full
                                            items-center
                                            justify-center
                                            gap-3
                                            rounded-full
                                            px-8
                                            py-4
                                            font-semibold
                                            transition-all
                                            duration-300
                                            ${plan.popular
                                                ? "bg-red-600 text-white hover:bg-red-700"
                                                : "border border-white/10 bg-white/5 text-white hover:border-red-500 hover:bg-red-600"
                                            }
                                        `}
                                    >
                                        {buttonText}

                                        <FaArrowRight />
                                    </Link>

                                )}

                            </div>

                        </motion.div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default PricingPlans;