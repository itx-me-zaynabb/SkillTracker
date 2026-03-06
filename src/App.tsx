/* eslint-disable @typescript-eslint/no-unused-vars */

import './index.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import ProgressTracker from './components/ProgressTracker'
import Footer from './components/Footer'
import SkillAnalytics from './components/SkillAnalytics'
import Achievements from './components/Achievements'
import { ThemeProvider } from './components/context/ThemeContext';
import SkillProgressChart from './components/SkillProgressChart'
import LearningPath from './components/LearningPath'
import MilestoneCarousel from './components/MilestoneCarousel'
import SkillComparison from './components/SkillComparison'
import TrendingCourses from './components/TrendingCourses'
import CommunityLeaderboard from './components/CommunityLeaderbord'
import SkillProjectCards from './components/SkillProjectCard'
import SkillRoadmap from './components/SkillRoadmap'
import DailyChallenge from './components/DailyChallenges'
import CTASection from './components/CTASection'




function App() {

  return (
    <>
      <ThemeProvider>
    <Navbar/>
      <Hero />
        
         <SkillComparison />
      <SkillProjectCards/>
        <ProgressTracker />
        <LearningPath />
        <TrendingCourses/>
        <SkillAnalytics />
        <SkillProgressChart />
        <SkillRoadmap/>
        <MilestoneCarousel />
       <DailyChallenge/>
        <CommunityLeaderboard />
        <CTASection/>
      <Achievements/>
        <Footer />
      </ThemeProvider>
    </>
  )
}

export default App
