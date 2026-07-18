import {
    FaCheckCircle,
    FaDumbbell,
    FaUserTie,
    FaAppleAlt,
    FaHeartbeat,
} from "react-icons/fa";

const features = [
    {
        icon: FaDumbbell,
        title: "Premium Equipment",
    },
    {
        icon: FaUserTie,
        title: "Certified Trainers",
    },
    {
        icon: FaAppleAlt,
        title: "Nutrition Guidance",
    },
    {
        icon: FaHeartbeat,
        title: "Personal Coaching",
    },
];

const AboutFeatures = () => {
    return (
        <div className="mt-10 grid gap-5 sm:grid-cols-2">

            {features.map((feature) => {

                const Icon = feature.icon;

                return (

                    <div
                        key={feature.title}
                        className="
                            group
                            flex
                            items-center
                            gap-4
                            rounded-2xl
                            border
                            border-white/10
                            bg-white/5
                            px-5
                            py-4
                            backdrop-blur-xl
                            transition-all
                            duration-300
                            hover:border-red-500/50
                            hover:bg-red-500/10
                            hover:-translate-y-1
                        "
                    >

                        <div
                            className="
                                flex
                                h-12
                                w-12
                                items-center
                                justify-center
                                rounded-full
                                bg-red-600/15
                                text-xl
                                text-red-500
                                transition-all
                                duration-300
                                group-hover:scale-110
                            "
                        >
                            <Icon />
                        </div>

                        <div>

                            <h3 className="font-semibold text-white">
                                {feature.title}
                            </h3>

                            <div className="mt-1 flex items-center gap-2">

                                <FaCheckCircle className="text-sm text-green-400" />

                                <span className="text-sm text-slate-400">
                                    Included
                                </span>

                            </div>

                        </div>

                    </div>

                );

            })}

        </div>
    );
};

export default AboutFeatures;