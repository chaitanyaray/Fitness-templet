/* Landing Sections */

import Hero from "../../components/Hero/Hero";
import WhyChooseUs from "../../components/WhyChooseUs/WhyChooseUs";
import Testimonials from "../../components/Testimonials/Testimonials";
import ContactCTA from "../../components/ContactCTA/ContactCTA";

/* Preview Sections */

import AboutPreview from "../../components/HomePreview/AboutPreview";
import FeaturedPrograms from "../../components/HomePreview/FeaturedPrograms";
import FeaturedTrainers from "../../components/HomePreview/FeaturedTrainers";
import PricingPreview from "../../components/HomePreview/PricingPreview";
import TransformationStats from "../../components/HomePreview/TransformationStats";
import GalleryPreview from "../../components/HomePreview/GalleryPreview";

const Home = () => {
    return (
        <>
            {/* Hero */}
            <Hero />

            {/* About Preview */}
            <AboutPreview />

            {/* Programs Preview */}
            <FeaturedPrograms />

            {/* Why Choose Us */}
            <WhyChooseUs />

            {/* Trainers Preview */}
            <FeaturedTrainers />

            {/* Pricing Preview */}
            <PricingPreview />

            {/* Statistics */}
            <TransformationStats />

            {/* Testimonials */}
            <Testimonials />

            {/* Gallery Preview */}
            <GalleryPreview />

            {/* Contact CTA */}
            <ContactCTA />
        </>
    );
};

export default Home;