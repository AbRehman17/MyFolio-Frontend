import HeroSection from '@/components/public/HeroSection'
import SkillsSection from '@/components/public/SkillsSection'
import ProjectsSection from '@/components/public/ProjectsSection'
import ExperienceSection from '@/components/public/ExperienceSection'
import Footer from '@/components/public/Footer'

const API = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000'

async function getData() {
  try {
    const [hero, skills, projects, experience] = await Promise.all([
      fetch(`${API}/api/hero`, { next: { revalidate: 60 } }).then((r) =>
        r.json(),
      ),
      fetch(`${API}/api/skills`, { next: { revalidate: 60 } }).then((r) =>
        r.json(),
      ),
      fetch(`${API}/api/projects`, { next: { revalidate: 60 } }).then((r) =>
        r.json(),
      ),
      fetch(`${API}/api/experience`, { next: { revalidate: 60 } }).then((r) =>
        r.json(),
      ),
    ])
    return { hero, skills, projects, experience }
  } catch (error) {
    console.error('Error fetching data:', error)
    return { hero: null, skills: [], projects: [], experience: [] }
  }
}

export default async function Home() {
  const { hero, skills, projects, experience } = await getData()
  const heroName = hero?.name || 'Portfolio'

  console.log('Rendering Home with footer name:', heroName)

  return (
    <main className="bg-black min-h-screen flex flex-col">
      {hero ? <HeroSection data={hero} /> : null}
      {skills?.length > 0 ? <SkillsSection skills={skills} /> : null}
      {projects?.length > 0 ? <ProjectsSection projects={projects} /> : null}
      {experience?.length > 0 ? (
        <ExperienceSection experience={experience} />
      ) : null}
      {/* Footer always renders */}
      <Footer name={heroName} />
    </main>
  )
}
