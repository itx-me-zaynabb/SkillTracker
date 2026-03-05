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
import BackgroundBubbles from './components/BackgroundBubbles'



function App() {

  return (
    <>
      <ThemeProvider>
        <BackgroundBubbles/>
    <Navbar/>
      <Hero />
      <Courses />
      <SkillCard title="React.js" level={85} index={0} />
      <ProgressTracker />
        <SkillAnalytics />
        <SkillProgressChart/>
      <Achievements/>
        <Footer />
      </ThemeProvider>
     </>
  )
}

export default App
