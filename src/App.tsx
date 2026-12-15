import { MotionConfig } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Hero } from './components/Hero'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-dvh flex-col">
        <Navbar />
        <main className="flex flex-1 flex-col justify-center">
          <Hero />
        </main>
      </div>
    </MotionConfig>
  )
}
