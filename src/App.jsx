import { MotionConfig } from 'motion/react'
import Preloader from './components/anim/Preloader.jsx'
import Footer from './components/Footer.jsx'
import Header from './components/Header.jsx'
import { useRouter } from './lib/router.js'
import ContactPage from './pages/ContactPage.jsx'
import GalleryPage from './pages/GalleryPage.jsx'
import DevLab from './sections/DevLab.jsx'
import Finale from './sections/Finale.jsx'
import ForgePlayground from './sections/ForgePlayground.jsx'
import Guild from './sections/Guild.jsx'
import Hero from './sections/Hero.jsx'
import Roadmap from './sections/Roadmap.jsx'
import Tournaments from './sections/Tournaments.jsx'
import WhatWeDo from './sections/WhatWeDo.jsx'
import Why from './sections/Why.jsx'

function HomePage({ onNavigate }) {
  return (
    <>
      <Hero onNavigate={onNavigate} />
      <WhatWeDo />
      <Why onNavigate={onNavigate} />
      <Tournaments />
      <DevLab onNavigate={onNavigate} />
      <Roadmap onNavigate={onNavigate} />
      <Guild />
      <ForgePlayground onNavigate={onNavigate} />
      <Finale onNavigate={onNavigate} />
    </>
  )
}

export default function App() {
  const { route, navigate } = useRouter()

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#main"
        className="sr-only z-[100] rounded-full bg-blue-light px-4 py-2 font-semibold text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-3"
      >
        Skip to content
      </a>
      <Preloader />
      <Header route={route} onNavigate={navigate} />
      <main id="main" key={route.page} className="page-enter">
        {route.page === 'gallery' && (
          <GalleryPage initialFilter={route.params?.filter} onNavigate={navigate} />
        )}
        {route.page === 'contact' && (
          <ContactPage
            key={`${route.params?.event || ''}-${route.params?.pass || ''}`}
            routeParams={route.params}
            onNavigate={navigate}
          />
        )}
        {route.page === 'home' && <HomePage onNavigate={navigate} />}
      </main>
      <Footer onNavigate={navigate} />
    </MotionConfig>
  )
}
