import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="min-h-screen" style={{ background: 'radial-gradient(ellipse 80% 50% at 10% 0%, #10b9810a 0%, transparent 100%), radial-gradient(ellipse 60% 40% at 90% 100%, #10b9810a 0%, transparent 100%), #050505' }}>
      <Nav />
      <main className="pt-20">
        <div className="max-w-[1400px] mx-auto px-6 md:px-12 lg:px-16">
          <Outlet />
        </div>
      </main>
      <Footer />
    </div>
  )
}
