import AboutContent from "./AboutContent";
import AboutImageCard from "./AboutImageCard";

const AboutPreview = () => {
    return (
        <section
            id="about"
            className="relative overflow-hidden bg-slate-950 py-32"
        >
            {/* Background Glow */}

            <div
                className="
                    absolute
                    left-0
                    top-0
                    h-96
                    w-96
                    rounded-full
                    bg-red-600/10
                    blur-[180px]
                "
            />

            <div
                className="
                    absolute
                    right-0
                    bottom-0
                    h-96
                    w-96
                    rounded-full
                    bg-red-600/10
                    blur-[180px]
                "
            />

            {/* Content */}

            <div className="relative mx-auto max-w-7xl px-6 lg:px-8">

                <div
                    className="
                        grid
                        items-center
                        gap-12
                        lg:grid-cols-[0.95fr_1.05fr]
                    "
                >

                    <AboutContent />

                    <AboutImageCard />

                </div>

            </div>

        </section>
    );
};

export default AboutPreview;