import { Outlet } from 'react-router-dom'
import Nav from './Nav'
import Footer from './Footer'

export default function Layout() {
  return (
    <div className="bg-[var(--bg-primary)] min-h-screen">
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
