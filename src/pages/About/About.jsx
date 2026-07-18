import AboutHero from "../../components/About/AboutHero";
import AboutContent from "../../components/About/AboutContent";
import AboutImage from "../../components/About/AboutImage";
import AboutStory from "../../components/About/AboutStory";
import MissionVision from "../../components/About/MissionVision";
import AboutAchievements from "../../components/About/AboutAchievements";
import AboutTeamPreview from "../../components/About/AboutTeamPreview";
import AboutTimeline from "../../components/About/AboutTimeline";

import ContactCTA from "../../components/ContactCTA/ContactCTA";

const About = () => {
    return (
        <>
            <AboutHero />

            <AboutContent />

            <AboutImage />

            <AboutStory />

            <MissionVision />

            <AboutAchievements />

            <AboutTeamPreview />

            <AboutTimeline />

            <ContactCTA />
        </>
    );
};

export default About;