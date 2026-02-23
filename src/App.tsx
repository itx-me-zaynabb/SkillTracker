
import './index.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Courses from './components/Courses'
import SkillCard from './components/SkillCard'
import ProgressTracker from './components/ProgressTracker'

function App() {

  return (
    <>
    <Navbar/>
      <Hero />
      <Courses />
      <SkillCard title="React.js" level={85} />
      <ProgressTracker/>
     </>
  )
}

export default App
