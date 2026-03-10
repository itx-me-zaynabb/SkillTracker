/* eslint-disable @typescript-eslint/no-unused-vars */

import './index.css'

import Navbar from './components/Navbar'
import Footer from './components/Footer'

import Hero from './components/Hero'
import ProgressTracker from './components/ProgressTracker'
import SkillAnalytics from './components/SkillAnalytics'
import Achievements from './components/Achievements'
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

import { Routes, Route } from "react-router-dom"

function App() {

  return (
    <>

      <Navbar />

      <Routes>

        {/* HOME PAGE */}

        <Route path="/" element={
          <>
            <Hero />
            <SkillComparison />
            <TrendingCourses />
            <DailyChallenge />
            <CTASection />
          </>
        } />

        {/* LEARNING PAGE */}

        <Route path="/learning" element={
          <>
            <LearningPath />
            <SkillProjectCards />
            <SkillRoadmap />
            <ProgressTracker />
          </>
        } />

        {/* ANALYTICS PAGE */}

        <Route path="/analytics" element={
          <>
            <SkillProgressChart />
            <SkillAnalytics />
            <MilestoneCarousel />
            <Achievements />
          </>
        } />

        {/* COMMUNITY PAGE */}

        <Route path="/community" element={
          <>
            <CommunityLeaderboard />
          </>
        } />

      </Routes>

      <Footer />

    </>
  )
}

export default App