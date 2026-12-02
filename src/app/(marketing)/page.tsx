import { Hero } from "@/components/core/hero";
import { AboutSection } from "@/components/resume/about-section";
import { ProjectsSection } from "@/components/resume/projects-section";
import { BlogSection } from "@/components/marketing/blog";
import { ContactSection } from "@/components/resume/contact-section";
import { ServicesSection } from "@/components/marketing/services-section";
import { ProcessSection } from "@/components/marketing/process-section";
import { getGitHubProjects } from "@/lib/github";

export default async function HomePage() {
  const githubProjects = await getGitHubProjects();

  return (
    <main className="flex flex-col min-h-screen">
      <Hero />
      <ServicesSection />
      <ProjectsSection githubProjects={githubProjects} />
      <ProcessSection />
      <AboutSection />
      <BlogSection />
      <ContactSection />
    </main>
  );
}
