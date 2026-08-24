import HeroSection from "@/components/HeroSection";
import StatStrip from "@/components/StatStrip";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ExperienceSection from "@/components/ExperienceSection";
import ProjectsSection from "@/components/ProjectsSection";
import EducationSection from "@/components/EducationSection";
import ReferencesSection from "@/components/ReferencesSection";

export default function Home() {
  return (
    <>
      <HeroSection />
      <StatStrip />
      <AboutSection />
      <SkillsSection />
      <ExperienceSection />
      <ProjectsSection />
      <EducationSection />
      <ReferencesSection />
    </>
  );
}
