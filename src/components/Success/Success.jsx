import SuccessCard from "../../components/Success/SuccessCard";
import SuccessBg from "../../assets/images/success-bg.webp";

const Success = () => {
    return (
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden">

            {/* Background Image */}

            <img
                src={SuccessBg}
                alt="Success Background"
                className="absolute inset-0 h-full w-full object-cover"
            />

            {/* Dark Overlay */}

            <div className="absolute inset-0 bg-black/80" />

            {/* Red Glow */}

            <div className="absolute left-0 top-20 h-80 w-80 rounded-full bg-red-600/10 blur-[140px]" />

            <div className="absolute right-0 bottom-0 h-80 w-80 rounded-full bg-red-600/10 blur-[140px]" />

            {/* Green Glow */}

            <div className="absolute left-1/2 top-1/2 h-96 w-96 -translate-x-1/2 -translate-y-1/2 rounded-full bg-green-500/10 blur-[180px]" />

            {/* Card */}

            <div className="relative z-10 px-6">

                <SuccessCard />

            </div>

        </section>
    );
};

export default Success;