import PricingHero from "../../components/Pricing/PricingHero";
import PricingPlans from "../../components/Pricing/PricingPlans";
import PricingComparison from "../../components/Pricing/PricingComparison";
import PricingBenefits from "../../components/Pricing/PricingBenefits";
import PricingFAQ from "../../components/Pricing/PricingFAQ";

import ContactCTA from "../../components/ContactCTA/ContactCTA";

const Pricing = () => {
    return (
        <>
            <PricingHero />

            <PricingPlans />

            <PricingComparison />

            <PricingBenefits />

            <PricingFAQ />

            <ContactCTA />
        </>
    );
};

export default Pricing;