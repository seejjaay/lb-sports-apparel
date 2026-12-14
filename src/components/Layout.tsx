import { Suspense, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import { motion } from 'motion/react'

import { EASE } from '../lib/motion'
import { initSmoothScroll, scrollToTop } from '../lib/scroll'
import Footer from './Footer'
import Nav from './Nav'

export default function Layout() {
  const { pathname } = useLocation()

  useEffect(() => initSmoothScroll(), [])
  useEffect(() => scrollToTop(), [pathname])

  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Nav />
      <main id="main" tabIndex={-1}>
        <Suspense fallback={<div className="route-fallback" />}>
          <motion.div
            key={pathname}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, ease: EASE }}
          >
            <Outlet />
          </motion.div>
        </Suspense>
      </main>
      <Footer />
    </>
  )
}
