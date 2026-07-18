import ProgramsHero from "../../components/Programs/ProgramsHero";
import Programs from "../../components/Programs/Programs";
import ProgramsBenefits from "../../components/Programs/ProgramsBenefits";
import ProgramsComparison from "../../components/Programs/ProgramsComparison";
import ProgramsProcess from "../../components/Programs/ProgramsProcess";
import ProgramsSchedule from "../../components/Programs/ProgramsSchedule";
import ProgramsFAQ from "../../components/Programs/ProgramsFAQ";
import ContactCTA from "../../components/ContactCTA/ContactCTA";

const ProgramsPage = () => {
    return (
        <>
            <ProgramsHero />

            <Programs />

            <ProgramsBenefits />

            <ProgramsComparison />

            <ProgramsProcess />

            <ProgramsSchedule />

            <ProgramsFAQ />

            <ContactCTA />
        </>
    );
};

export default ProgramsPage;