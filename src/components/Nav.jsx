import { useState, useEffect, useRef } from 'react'
import { NavLink } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { List, X } from '@phosphor-icons/react'

const links = [
  { label: 'Hem', to: '/' },
  { label: 'Resan', to: '/resa' },
  { label: 'Drift', to: '/sre' },
  { label: 'Moln', to: '/moln' },
  { label: 'Incident', to: '/incident' },
  { label: 'Data', to: '/data' },
  { label: 'Labb', to: '/labb' },
  { label: 'Reflektion', to: '/reflektion' },
]

const navLinkClass = ({ isActive }) =>
  `transition-colors duration-200 ${
    isActive
      ? 'text-[var(--accent)] drop-shadow-[0_0_8px_rgba(16,185,129,0.6)]'
      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
  }`

const overlayContainerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.1 } },
}

const overlayItemVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
}

export default function Nav() {
  const [open, setOpen] = useState(false)
  const closeButtonRef = useRef(null)

  useEffect(() => {
    if (open && closeButtonRef.current) {
      closeButtonRef.current.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        return
      }
      if (e.key !== 'Tab') return

      // Find all focusable elements inside the overlay
      const overlay = document.getElementById('mobile-nav')
      if (!overlay) return
      const focusable = Array.from(
        overlay.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      )
      if (focusable.length === 0) return

      const first = focusable[0]
      const last = focusable[focusable.length - 1]

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [open])

  return (
    <>
      {/* Desktop pill nav */}
      <nav className="fixed top-0 left-1/2 -translate-x-1/2 mt-4 z-50 hidden md:block">
        <div className="flex items-center gap-6 px-6 py-2.5 rounded-full backdrop-blur-xl bg-black/40 border border-white/5">
          {links.map((link) => (
            <NavLink key={link.to} to={link.to} end={link.to === '/'} className={({ isActive }) => `text-sm ${navLinkClass({ isActive })}`}>
              {link.label}
            </NavLink>
          ))}
        </div>
      </nav>

      {/* Mobile hamburger button */}
      <button
        onClick={() => setOpen(true)}
        className="fixed top-4 right-4 z-50 md:hidden p-2 rounded-full bg-black/40 backdrop-blur-xl border border-white/5 text-[var(--text-muted)]"
        aria-label="Öppna meny"
        aria-expanded={open}
        aria-controls="mobile-nav"
      >
        <List size={20} />
      </button>

      {/* Mobile overlay */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-nav"
            role="dialog"
            aria-modal="true"
            aria-label="Navigering"
            key="mobile-overlay"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 backdrop-blur-3xl bg-black/90 flex flex-col items-center justify-center md:hidden"
          >
            <button
              ref={closeButtonRef}
              onClick={() => setOpen(false)}
              className="absolute top-4 right-4 p-2 text-[var(--text-muted)]"
              aria-label="Stäng meny"
            >
              <X size={24} />
            </button>
            <motion.nav
              variants={overlayContainerVariants}
              initial="hidden"
              animate="visible"
              className="flex flex-col items-center gap-8"
            >
              {links.map((link) => (
                <motion.div key={link.to} variants={overlayItemVariants}>
                  <NavLink
                    to={link.to}
                    end={link.to === '/'}
                    className={({ isActive }) => `text-2xl ${navLinkClass({ isActive })}`}
                    onClick={() => setOpen(false)}
                  >
                    {link.label}
                  </NavLink>
                </motion.div>
              ))}
            </motion.nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}
