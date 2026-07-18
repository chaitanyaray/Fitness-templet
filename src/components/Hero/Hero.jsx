import HeroBackground from "./HeroBackground";
import HeroContent from "./HeroContent";
import HeroImageSection from "./HeroImage";

const Hero = () => {
    return (
        <section
            id="home"
            className="relative overflow-hidden bg-slate-950 text-white py-24 lg:py-28"
        >
            <HeroBackground />

            <div
                className="
                    mx-auto
                    flex
                    min-h-[88vh]
                    max-w-7xl
                    items-center
                    justify-between
                    gap-10
                    px-6
                    lg:px-8
                "
            >
                <HeroContent />

                <HeroImageSection />
            </div>
        </section>
    );
};

export default Hero;