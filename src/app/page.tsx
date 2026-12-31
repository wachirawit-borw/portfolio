import HeroSection from '@/components/Hero'
import Header from '@/components/Header'
import ProjectsSection from '@/components/projects/ProjectsSection'
import dynamic from 'next/dynamic'

const DynamicAbout = dynamic(() => import('@/components/About'));
const DynamicExperienceSection = dynamic(() => import('@/components/Exp'));
const DynamicSkillsSection = dynamic(() => import('@/components/Skills'));
const DynamicContact = dynamic(() => import('@/components/Contact'));

export default function Home() {
  return (
    <>
      <Header />
      <main className="home-page text-foreground">
        <HeroSection />
        <DynamicAbout />
        <DynamicExperienceSection />
        <DynamicSkillsSection />
        <ProjectsSection />
        <DynamicContact />
      </main>
    </>
  )
}
