import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import {
    FaSpinner,
    FaCheckCircle,
    FaDumbbell,
} from "react-icons/fa";

import FormInput from "./FormInput";
import membershipPlans from "../../data/MembershipPlans";

const MembershipForm = ({ selectedPlan }) => {
    const navigate = useNavigate();

    const [loading, setLoading] = useState(false);

    const {
        register,
        handleSubmit,
        setValue,
        formState: { errors },
    } = useForm();

    // Membership Plan Details

    const planDetails = {
        Basic: {
            price: "₹999 / Month",
            color: "text-blue-400",
        },
        Standard: {
            price: "₹1999 / Month",
            color: "text-red-400",
        },
        Premium: {
            price: "₹2999 / Month",
            color: "text-yellow-400",
        },
    };

    useEffect(() => {
        if (selectedPlan) {
            setValue("plan", selectedPlan);
        }
    }, [selectedPlan, setValue]);

    const onSubmit = () => {
        setLoading(true);

        setTimeout(() => {
            setLoading(false);
            navigate("/success");
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="
                rounded-[30px]
                border
                border-white/10
                bg-slate-900/70
                p-6
                backdrop-blur-xl
            "
        >
            {/* Heading */}

            <h2 className="text-3xl font-black text-white">
                Membership Registration
            </h2>

            <p className="mt-3 text-slate-400">
                Fill in your details and start your fitness journey today.
            </p>

            {/* Selected Plan Card */}

            {selectedPlan && (
                <motion.div
                    initial={{ opacity: 0, y: -15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.4 }}
                    className="
                        mt-7
                        overflow-hidden
                        rounded-3xl
                        border
                        border-green-500/30
                        bg-gradient-to-r
                        from-green-500/10
                        via-slate-900
                        to-slate-900
                    "
                >
                    <div className="flex items-center gap-5 p-6">

                        <div
                            className="
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-full
                                bg-green-500
                                text-2xl
                                text-white
                            "
                        >
                            <FaDumbbell />
                        </div>

                        <div>

                            <p className="text-xs uppercase tracking-[4px] text-green-400">
                                Membership Plan Selected
                            </p>

                            <h3 className="mt-1 text-3xl font-black text-white">
                                {selectedPlan}
                            </h3>

                            <p
                                className={`mt-1 font-semibold ${planDetails[selectedPlan]?.color}`}
                            >
                                {planDetails[selectedPlan]?.price}
                            </p>

                            <div className="mt-3 flex items-center gap-2 text-green-400">
                                <FaCheckCircle />

                                <span className="text-sm">
                                    Great choice! Complete the form below to activate your membership.
                                </span>

                            </div>

                        </div>

                    </div>
                </motion.div>
            )}

            {/* Form */}

            <form
                onSubmit={handleSubmit(onSubmit)}
                className="mt-8 space-y-4"
            >
                {/* Row 1 */}

                <div className="grid gap-4 md:grid-cols-2">

                    <FormInput
                        label="First Name"
                        name="firstName"
                        placeholder="Enter first name"
                        register={register}
                        errors={errors}
                        required
                    />

                    <FormInput
                        label="Last Name"
                        name="lastName"
                        placeholder="Enter last name"
                        register={register}
                        errors={errors}
                        required
                    />

                </div>

                {/* Row 2 */}

                <div className="grid gap-4 md:grid-cols-2">

                    <FormInput
                        label="Email"
                        type="email"
                        name="email"
                        placeholder="Enter email"
                        register={register}
                        errors={errors}
                        required
                    />

                    <FormInput
                        label="Phone"
                        type="tel"
                        name="phone"
                        placeholder="Enter phone number"
                        register={register}
                        errors={errors}
                        required
                    />

                </div>

                {/* Row 3 */}

                <div className="grid gap-4 md:grid-cols-2">

                    <FormInput
                        label="Age"
                        type="number"
                        name="age"
                        placeholder="Enter age"
                        register={register}
                        errors={errors}
                        required
                    />

                    <FormInput
                        label="Membership Plan"
                        type="select"
                        name="plan"
                        options={membershipPlans}
                        register={register}
                        errors={errors}
                        required
                    />

                </div>

                <FormInput
                    label="Fitness Goal"
                    name="goal"
                    placeholder="Weight Loss, Muscle Gain, General Fitness..."
                    register={register}
                    errors={errors}
                    required
                />

                <FormInput
                    label="Preferred Workout Time"
                    name="time"
                    placeholder="Morning / Evening"
                    register={register}
                    errors={errors}
                />

                {/* Terms */}

                <div className="flex items-start gap-3 pt-1">

                    <input
                        id="terms"
                        type="checkbox"
                        {...register("terms", {
                            required: "Please accept Terms & Conditions",
                        })}
                        className="mt-1"
                    />

                    <label
                        htmlFor="terms"
                        className="text-sm text-slate-300"
                    >
                        I agree to the Terms & Conditions.
                    </label>

                </div>

                {errors.terms && (
                    <p className="text-sm text-red-500">
                        {errors.terms.message}
                    </p>
                )}

                {/* Submit */}

                <button
                    type="submit"
                    disabled={loading}
                    className="
                        mt-4
                        flex
                        w-full
                        items-center
                        justify-center
                        rounded-full
                        bg-red-600
                        py-4
                        text-lg
                        font-semibold
                        text-white
                        transition-all
                        duration-300
                        hover:bg-red-700
                        hover:scale-[1.01]
                        disabled:opacity-70
                    "
                >
                    {loading ? (
                        <div className="flex items-center gap-3">

                            <FaSpinner className="animate-spin" />

                            Submitting Membership...

                        </div>
                    ) : (
                        "Submit Membership"
                    )}
                </button>

            </form>

        </motion.div>
    );
};

export default MembershipForm;