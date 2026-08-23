import type { ReactElement } from 'react'
import { Hero } from './sections/Hero'
import { BentoSkills } from './sections/BentoSkills'
import { Experience } from './sections/Experience'
import { FeaturedProjects } from './sections/FeaturedProjects'
import { Education } from './sections/Education'
import { Footer } from './sections/Footer'
import { PersonalNote } from './sections/PersonalNote'
import { projects } from './data/projects'
import { education, certifications } from './data/education'
import { experiences } from './data/experience'
import { profile } from './data/profile'

function App(): ReactElement {
  return (
    <main>
      <Hero profile={profile} />
      <BentoSkills />
      <Experience experiences={experiences} />
      <FeaturedProjects projects={projects} />
      <PersonalNote profile={profile} />
      <Education education={education} certifications={certifications} />
      <Footer />
    </main>
  )
}

export default App
