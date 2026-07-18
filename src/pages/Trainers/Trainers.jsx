import TrainersHero from "../../components/Trainers/TrainersHero";
import TrainersGrid from "../../components/Trainers/TrainersGrid";
import TrainerSpecialization from "../../components/Trainers/TrainerSpecialization";
import TrainerBenefits from "../../components/Trainers/TrainerBenefits";
import TrainerCertification from "../../components/Trainers/TrainerCertification";

import ContactCTA from "../../components/ContactCTA/ContactCTA";

const Trainers = () => {
    return (
        <>
            <TrainersHero />

            <TrainersGrid />

            <TrainerSpecialization />

            <TrainerBenefits />

            <TrainerCertification />

            <ContactCTA />
        </>
    );
};

export default Trainers;