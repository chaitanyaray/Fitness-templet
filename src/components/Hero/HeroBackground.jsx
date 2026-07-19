const HeroBackground = () => {
    return (
        <>
            <div className="absolute inset-x-0 top-0 h-55 bg-linear-to-b from-red-600/20 to-transparent blur-3xl" />

            <div className="absolute -left-44 top-16 h-130 w-130 rounded-full bg-red-600/20 blur-[180px]" />

            <div className="absolute right-0 bottom-0 h-110 w-110 rounded-full bg-slate-600/20 blur-[200px]" />

            <div className="absolute left-1/2 top-24 h-65 w-65 -translate-x-1/2 rounded-full bg-white/10 blur-[140px]" />

            <div className="absolute inset-y-0 right-0 w-[34%] bg-linear-to-l from-slate-950/90 to-transparent" />

            <h1
                className="
                    absolute
                    left-1/2
                    top-1/2
                    -translate-x-1/2
                    -translate-y-1/2
                    text-[120px]
                    xl:text-[220px]
                    font-black
                    uppercase
                    tracking-[18px]
                    text-white/[0.04]
                    whitespace-nowrap
                    pointer-events-none
                    select-none
                "
            >
                HULK FITNESS
            </h1>
        </>
    );
};

export default HeroBackground;