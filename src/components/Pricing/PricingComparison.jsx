import { motion } from "framer-motion";
import {
    FaCheck,
    FaTimes,
} from "react-icons/fa";

const comparison = [
    {
        feature: "Gym Access",
        basic: true,
        standard: true,
        premium: true,
    },
    {
        feature: "Locker Facility",
        basic: true,
        standard: true,
        premium: true,
    },
    {
        feature: "Strength & Cardio Area",
        basic: true,
        standard: true,
        premium: true,
    },
    {
        feature: "Group Classes",
        basic: false,
        standard: true,
        premium: true,
    },
    {
        feature: "Personal Trainer",
        basic: false,
        standard: true,
        premium: true,
    },
    {
        feature: "Diet Consultation",
        basic: false,
        standard: true,
        premium: true,
    },
    {
        feature: "Progress Tracking",
        basic: false,
        standard: true,
        premium: true,
    },
    {
        feature: "Body Composition Analysis",
        basic: false,
        standard: false,
        premium: true,
    },
    {
        feature: "Recovery Sessions",
        basic: false,
        standard: false,
        premium: true,
    },
    {
        feature: "VIP Benefits",
        basic: false,
        standard: false,
        premium: true,
    },
];

const renderIcon = (value) =>
    value ? (
        <FaCheck className="mx-auto text-xl text-green-400" />
    ) : (
        <FaTimes className="mx-auto text-xl text-red-500" />
    );

const PricingComparison = () => {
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
                        Compare Plans
                    </span>

                    <h2 className="mt-6 text-4xl font-black text-white md:text-5xl">
                        Find The Perfect
                        <span className="block text-red-600">
                            Membership
                        </span>
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-slate-400">
                        Compare all membership plans side by side and choose
                        the option that best matches your fitness journey.
                    </p>
                </motion.div>

                {/* Desktop Table */}

                <div className="hidden overflow-hidden rounded-[32px] border border-white/10 lg:block">

                    <table className="w-full">

                        <thead className="bg-slate-950">

                            <tr>

                                <th className="px-8 py-6 text-left text-white">
                                    Features
                                </th>

                                <th className="py-6 text-center text-white">
                                    Basic
                                </th>

                                <th className="bg-red-600 py-6 text-center text-white">
                                    Standard
                                </th>

                                <th className="py-6 text-center text-white">
                                    Premium
                                </th>

                            </tr>

                        </thead>

                        <tbody>

                            {comparison.map((row, index) => (

                                <tr
                                    key={index}
                                    className="border-t border-white/10"
                                >

                                    <td className="bg-slate-950 px-8 py-5 text-slate-300">
                                        {row.feature}
                                    </td>

                                    <td className="bg-slate-900 text-center">
                                        {renderIcon(row.basic)}
                                    </td>

                                    <td className="bg-red-600/10 text-center">
                                        {renderIcon(row.standard)}
                                    </td>

                                    <td className="bg-slate-900 text-center">
                                        {renderIcon(row.premium)}
                                    </td>

                                </tr>

                            ))}

                        </tbody>

                    </table>

                </div>

                {/* Mobile Cards */}

                <div className="space-y-8 lg:hidden">

                    {comparison.map((row, index) => (

                        <div
                            key={index}
                            className="
                                rounded-3xl
                                border
                                border-white/10
                                bg-slate-950
                                p-6
                            "
                        >

                            <h3 className="mb-5 text-xl font-bold text-white">
                                {row.feature}
                            </h3>

                            <div className="grid grid-cols-3 text-center">

                                <div>
                                    <p className="mb-2 text-sm text-slate-400">
                                        Basic
                                    </p>

                                    {renderIcon(row.basic)}
                                </div>

                                <div>
                                    <p className="mb-2 text-sm text-red-400">
                                        Standard
                                    </p>

                                    {renderIcon(row.standard)}
                                </div>

                                <div>
                                    <p className="mb-2 text-sm text-slate-400">
                                        Premium
                                    </p>

                                    {renderIcon(row.premium)}
                                </div>

                            </div>

                        </div>

                    ))}

                </div>

            </div>

        </section>
    );
};

export default PricingComparison;