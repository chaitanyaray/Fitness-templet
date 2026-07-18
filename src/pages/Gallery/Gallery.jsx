import GalleryHero from "../../components/Gallery/GalleryHero";
import GalleryGrid from "../../components/Gallery/GalleryGrid";
import GalleryCategories from "../../components/Gallery/GalleryCategories";
import GalleryFacilities from "../../components/Gallery/GalleryFacilities";
import GalleryInstagram from "../../components/Gallery/GalleryInstagram";

import ContactCTA from "../../components/ContactCTA/ContactCTA";

const Gallery = () => {
    return (
        <>
            <GalleryHero />

            <GalleryCategories />

            <GalleryGrid />

            <GalleryFacilities />

            <GalleryInstagram />

            <ContactCTA />
        </>
    );
};

export default Gallery;