import SuccessCard from "../../components/ContactSuccess/SuccessCard";
import SuccessStats from "../../components/ContactSuccess/SuccessStats";
import SuccessActions from "../../components/ContactSuccess/SuccessActions";

const ContactSuccess = () => {

    return (
        <>

            <section className="relative overflow-hidden bg-slate-950 py-28">

                {/* Background Glow */}

                <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-green-500/10 blur-[170px]" />

                <div className="absolute right-0 bottom-0 h-96 w-96 rounded-full bg-red-600/10 blur-[170px]" />

                <div className="relative z-10 mx-auto max-w-5xl px-6">

                    <SuccessCard />

                    <SuccessStats />

                    <SuccessActions />

                </div>

            </section>
        </>
    );
};

export default ContactSuccess;