import {
    FaCheckCircle,
} from "react-icons/fa";

const features = [
    "Certified Trainers",
    "Premium Equipment",
    "Flexible Membership",
    "Personal Nutrition Plans",
];

const CTAFeatures = () => {
    return (
        <div className="grid gap-4 sm:grid-cols-2">

            {features.map((feature, index) => (

                <div
                    key={index}
                    className="flex items-center gap-3"
                >
                    <FaCheckCircle className="text-xl text-red-500" />

                    <span className="text-slate-200 font-medium">
                        {feature}
                    </span>
                </div>

            ))}

        </div>
    );
};

export default CTAFeatures;