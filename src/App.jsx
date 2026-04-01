import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom'
import { AnimatePresence, MotionConfig } from 'framer-motion'
import Layout from './components/Layout'
import Home from './pages/Home'
import Journey from './pages/Journey'
import SRE from './pages/SRE'
import Cloud from './pages/Cloud'
import Incident from './pages/Incident'
import Data from './pages/Data'
import Lab from './pages/Lab'
import Reflection from './pages/Reflection'

function AnimatedRoutes() {
  const location = useLocation()
  return (
    <AnimatePresence mode="wait">
      <Routes location={location} key={location.pathname}>
        <Route path="/" element={<Layout />}>
          <Route index element={<Home />} />
          <Route path="resa" element={<Journey />} />
          <Route path="sre" element={<SRE />} />
          <Route path="moln" element={<Cloud />} />
          <Route path="incident" element={<Incident />} />
          <Route path="data" element={<Data />} />
          <Route path="labb" element={<Lab />} />
          <Route path="reflektion" element={<Reflection />} />
        </Route>
      </Routes>
    </AnimatePresence>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <BrowserRouter>
        <AnimatedRoutes />
      </BrowserRouter>
    </MotionConfig>
  )
}
