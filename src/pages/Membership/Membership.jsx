import { useRef, useState } from "react";
import { FaCheckCircle, FaArrowUp } from "react-icons/fa";

import MembershipHero from "../../components/Membership/MembershipHero";
import MembershipForm from "../../components/Membership/MembershipForm";
import MembershipSidebar from "../../components/Membership/MembershipSidebar";
import MembershipBenefits from "../../components/Membership/MembershipBenefits";
import MembershipFAQ from "../../components/Membership/FAQ/MembershipFAQ";
import PricingPlans from "../../components/Pricing/PricingPlans";


const Membership = () => {

    const [selectedPlan, setSelectedPlan] = useState("");

    const formRef = useRef(null);
    const pricingRef = useRef(null);

    const handlePlanSelect = (plan) => {
        setSelectedPlan(plan);

        setTimeout(() => {
            formRef.current?.scrollIntoView({
                behavior: "smooth",
                block: "start",
            });
        }, 300);
    };

    const changePlan = () => {
        pricingRef.current?.scrollIntoView({
            behavior: "smooth",
            block: "start",
        });
    };

    const planPrices = {
        Basic: "₹999 / Month",
        Standard: "₹1999 / Month",
        Premium: "₹2999 / Month",
    };

    return (
        <>
            <MembershipHero />

            {/* Pricing */}

            <div ref={pricingRef}>

                <PricingPlans
                    buttonText="Choose Plan"
                    selectedPlan={selectedPlan}
                    onPlanSelect={handlePlanSelect}
                />

            </div>

            <section className="bg-slate-950 py-14">

                <div className="mx-auto max-w-7xl px-6 lg:px-8">

                    {/* Selected Plan */}

                    {selectedPlan && (

                        <div
                            className="
                                mb-10
                                overflow-hidden
                                rounded-[30px]
                                border
                                border-green-500/20
                                bg-gradient-to-r
                                from-green-500/10
                                via-slate-900
                                to-slate-900
                            "
                        >

                            <div className="flex flex-col items-center justify-between gap-6 p-8 lg:flex-row">

                                <div className="flex items-center gap-5">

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
                                        <FaCheckCircle />
                                    </div>

                                    <div>

                                        <p className="text-sm uppercase tracking-[4px] text-green-400">
                                            Membership Plan Selected
                                        </p>

                                        <h2 className="mt-2 text-4xl font-black text-white">
                                            {selectedPlan}
                                        </h2>

                                        <p className="mt-2 text-xl font-semibold text-red-400">
                                            {planPrices[selectedPlan]}
                                        </p>

                                        <p className="mt-3 text-slate-400">
                                            Complete your registration below to activate your membership.
                                        </p>

                                    </div>

                                </div>

                                <button
                                    onClick={changePlan}
                                    className="
                                        flex
                                        items-center
                                        gap-3
                                        rounded-full
                                        border
                                        border-white/10
                                        bg-white/5
                                        px-7
                                        py-3
                                        font-semibold
                                        text-white
                                        transition
                                        hover:bg-red-600
                                    "
                                >

                                    <FaArrowUp />

                                    Change Plan

                                </button>

                            </div>

                        </div>

                    )}

                    {/* Info Bar */}

                    <div
                        className="
                            mb-10
                            grid
                            gap-4
                            rounded-3xl
                            border
                            border-white/10
                            bg-slate-900/60
                            p-5
                            text-center
                            backdrop-blur-xl
                            md:grid-cols-4
                        "
                    >

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ No Joining Fee
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Limited Time Offer
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Free Fitness Assessment
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Body Analysis Included
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Flexible Membership
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Monthly & Annual Plans
                            </p>

                        </div>

                        <div>

                            <h4 className="font-bold text-red-500">
                                ✓ Certified Trainers
                            </h4>

                            <p className="mt-1 text-sm text-slate-400">
                                Expert Fitness Guidance
                            </p>

                        </div>

                    </div>

                    {/* Form */}

                    <div
                        ref={formRef}
                        className="grid items-start gap-8 lg:grid-cols-5"
                    >

                        <div className="lg:col-span-3">

                            <MembershipForm
                                selectedPlan={selectedPlan}
                            />

                        </div>

                        <div className="lg:col-span-2">

                            <MembershipSidebar />

                        </div>

                    </div>

                    <MembershipBenefits />

                    <MembershipFAQ />

                </div>

            </section>

        </>
    );
};

export default Membership;