
import './index.css'
import Hero from './components/Hero'
import Navbar from './components/Navbar'
import Courses from './components/Courses'
import SkillCard from './components/SkillCard'
import ProgressTracker from './components/ProgressTracker'
import Footer from './components/Footer'

function App() {

  return (
    <>
    <Navbar/>
      <Hero />
      <Courses />
      <SkillCard title="React.js" level={85} />
      <ProgressTracker />
      <Footer/>
     </>
  )
}

export default App
