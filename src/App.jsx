import { useState } from 'react'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'
import { Programs } from './components/Programs'
import { LearningExperience } from './components/LearningExperience'
import { MentorSection } from './components/MentorSection'
import { StrategyTabs } from './components/StrategyTabs'
import { BandCalculator } from './components/BandCalculator'
import { DailyVocabSpotlight } from './components/DailyVocabSpotlight'
import { DemoBooking } from './components/DemoBooking'
import { Footer } from './components/Footer'
import { GeometricDivider } from './components/BrandElements'

export default function App() {
  const [selectedCourse, setSelectedCourse] = useState('')

  return (
    <div className="bg-graph-grid flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-1">
        <Hero />
        <GeometricDivider />
        <Programs selectedCourse={selectedCourse} onSelectCourse={setSelectedCourse} />
        <GeometricDivider />
        <LearningExperience />
        {/* <MentorSection /> */}
        <StrategyTabs />
        <DailyVocabSpotlight />
        <DemoBooking selectedCourse={selectedCourse} onCourseChange={setSelectedCourse} />
        {/* <BandCalculator onSelectCourse={setSelectedCourse} /> */}
      </main>
      <Footer />
    </div>
  )
}
