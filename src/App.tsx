/* eslint-disable @typescript-eslint/no-unused-vars */

import './index.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Courses from './components/Courses'
import SkillCard from './components/SkillCard'
import ProgressTracker from './components/ProgressTracker'
import Footer from './components/Footer'
import SkillAnalytics from './components/SkillAnalytics'
import Achievements from './components/Achievements'
import { ThemeProvider } from './components/context/ThemeContext';
import SkillProgressChart from './components/SkillProgressChart'
import LearningPath from './components/LearningPath'
import MilestoneCarousel from './components/MilestoneCarousel'




function App() {

  return (
    <>
      <ThemeProvider>
    <Navbar/>
      <Hero />
      <Courses />
      <SkillCard title="React.js" level={85} index={0} />
        <ProgressTracker />
        <LearningPath/>
        <SkillAnalytics />
        <SkillProgressChart />
        <MilestoneCarousel/>
      <Achievements/>
        <Footer />
      </ThemeProvider>
     </>
  )
}

export default App
