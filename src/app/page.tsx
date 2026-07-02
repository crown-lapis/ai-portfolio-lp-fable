import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import AchievementBadges from "@/components/AchievementBadges";
import ProfileSection from "@/components/ProfileSection";
import AchievementsSection from "@/components/AchievementsSection";
import SkillsSection from "@/components/SkillsSection";
import WorksSection from "@/components/WorksSection";
import CertificationsSection from "@/components/CertificationsSection";
import ConsultationSection from "@/components/ConsultationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="overflow-x-clip">
        <HeroSection />
        <AchievementBadges />
        <ProfileSection />
        <AchievementsSection />
        <SkillsSection />
        <WorksSection />
        <CertificationsSection />
        <ConsultationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
