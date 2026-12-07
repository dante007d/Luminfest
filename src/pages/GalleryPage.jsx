import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import {
  LuArrowLeft,
  LuChevronLeft,
  LuChevronRight,
  LuFilm,
  LuImage,
  LuMaximize2,
  LuMinimize2,
  LuPause,
  LuPlay,
  LuVolume2,
  LuVolumeX,
  LuZoomIn,
  LuZoomOut,
} from 'react-icons/lu'
import Container from '../components/Container.jsx'
import PaperCard from '../components/PaperCard.jsx'
import Reveal from '../components/Reveal.jsx'
import SectionHeading from '../components/SectionHeading.jsx'
import { GALLERY_ITEMS } from '../content/gallery.js'
import { accent } from '../lib/accents.js'
import { cn } from '../lib/cn.js'
import { SectionContext } from '../lib/section.js'

const CATEGORY_COLOR = {
  Concert: 'red',
  Keynote: 'blue',
  Expo: 'gold',
  Workshop: 'purple',
}

function formatTime(sec) {
  if (!Number.isFinite(sec) || sec < 0) return '0:00'
  const total = Math.floor(sec)
  const mins = Math.floor(total / 60)
  const secs = String(total % 60).padStart(2, '0')
  return `${mins}:${secs}`
}

export default function GalleryPage({ initialFilter = 'all', onNavigate }) {
  const [typeFilter, setTypeFilter] = useState(
    initialFilter === 'video' || initialFilter === 'image' ? initialFilter : 'all',
  )
  const [categoryFilter, setCategoryFilter] = useState('All')
  const [maximizedId, setMaximizedId] = useState(null)
  const [handoffTime, setHandoffTime] = useState(0)
  const [handoffPaused, setHandoffPaused] = useState(false)

  // Shared live refs for every grid <video> and last known timestamps
  const gridVideoRefs = useRef({})
  const timeStoreRef = useRef({})

  const filteredItems = useMemo(
    () =>
      GALLERY_ITEMS.filter((item) => {
        if (typeFilter !== 'all' && item.type !== typeFilter) return false
        if (categoryFilter !== 'All' && item.category !== categoryFilter) return false
        return true
      }),
    [typeFilter, categoryFilter],
  )

  const maximizedIndex = useMemo(
    () => filteredItems.findIndex((item) => item.id === maximizedId),
    [filteredItems, maximizedId],
  )
  const activeItem = maximizedIndex >= 0 ? filteredItems[maximizedIndex] : null

  const syncGridVideoBack = useCallback((id, time, paused) => {
    timeStoreRef.current[id] = time
    const gridEl = gridVideoRefs.current[id]
    if (!gridEl) return
    try {
      if (Number.isFinite(time) && Math.abs(gridEl.currentTime - time) > 0.05) {
        gridEl.currentTime = time
      }
      if (!paused) {
        gridEl.play().catch(() => {})
      }
    } catch {
      // Ignore transient seek errors if metadata isn't loaded yet
    }
  }, [])

  const openItem = useCallback((item) => {
    if (item.type === 'video') {
      const gridEl = gridVideoRefs.current[item.id]
      const currentT = gridEl ? gridEl.currentTime : timeStoreRef.current[item.id] ?? 0
      const wasPaused = gridEl ? gridEl.paused : false
      timeStoreRef.current[item.id] = currentT
      setHandoffTime(currentT)
      setHandoffPaused(wasPaused)
      if (gridEl && !gridEl.paused) {
        gridEl.pause()
      }
    } else {
      setHandoffTime(0)
      setHandoffPaused(false)
    }
    setMaximizedId(item.id)
  }, [])

  const minimizeItem = useCallback(
    (closingItemId, latestTime, wasPaused) => {
      if (closingItemId) {
        syncGridVideoBack(closingItemId, latestTime, wasPaused)
      }
      setMaximizedId(null)
    },
    [syncGridVideoBack],
  )

  const stepItem = useCallback(
    (delta, currentId, currentTime, currentPaused) => {
      if (filteredItems.length <= 1) return
      const curIdx = filteredItems.findIndex((x) => x.id === currentId)
      if (curIdx < 0) return
      const curItem = filteredItems[curIdx]
      if (curItem.type === 'video') {
        syncGridVideoBack(curItem.id, currentTime, currentPaused)
      }
      const nextIdx = (curIdx + delta + filteredItems.length) % filteredItems.length
      openItem(filteredItems[nextIdx])
    },
    [filteredItems, openItem, syncGridVideoBack],
  )

  const go = (event, href) => {
    if (!onNavigate) return
    event.preventDefault()
    onNavigate(href)
  }

  return (
    <>
      <SectionContext value={{ id: 'gallery-hero', tone: 'dark' }}>
        <section className="tone-dark bg-dark bg-grid-dark relative isolate overflow-x-clip border-b border-white/10 pb-12 pt-10 text-muted-cream sm:pt-14">
          <Container>
            <a
              href="#/"
              onClick={(e) => go(e, '#/')}
              className="inline-flex items-center gap-2 font-mono text-xs font-bold uppercase tracking-widest text-blue-light transition-transform hover:-translate-x-1"
            >
              <LuArrowLeft aria-hidden="true" className="size-4" />
              Back to Home
            </a>

            <div className="mt-4 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
              <SectionHeading
                kicker="LuminaFest Media Archive"
                title="Event Photos & Live Videos"
                intro="Mainstage performances, keynote stages, interactive art installations, and workshop moments. Click any card or press Maximize — videos keep playing continuously from the exact live timestamp."
                className="max-w-2xl"
              />

              <div className="flex flex-wrap gap-2">
                <a href="#/contact" onClick={(e) => go(e, '#/contact')} className="btn btn-red btn-sm">
                  Share Your Event Media →
                </a>
              </div>
            </div>

            {/* Filter controls */}
            <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-dark-panel/85 p-3.5 shadow-lg">
              <div role="group" aria-label="Filter by media type" className="flex flex-wrap gap-2">
                {[
                  { id: 'all', label: `All Media (${GALLERY_ITEMS.length})` },
                  {
                    id: 'image',
                    label: `Photos (${GALLERY_ITEMS.filter((i) => i.type === 'image').length})`,
                    icon: LuImage,
                  },
                  {
                    id: 'video',
                    label: `Videos (${GALLERY_ITEMS.filter((i) => i.type === 'video').length})`,
                    icon: LuFilm,
                  },
                ].map((tab) => {
                  const Icon = tab.icon
                  const active = typeFilter === tab.id
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setTypeFilter(tab.id)}
                      aria-pressed={active}
                      className={cn(
                        'inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-bold uppercase tracking-wider transition-colors',
                        active ? 'bg-blue-light text-ink' : 'bg-dark text-muted-cream hover:bg-white/10 hover:text-cream',
                      )}
                    >
                      {Icon && <Icon aria-hidden="true" className="size-4" />}
                      {tab.label}
                    </button>
                  )
                })}
              </div>

              <div role="group" aria-label="Filter by event category" className="flex flex-wrap gap-1.5">
                {['All', 'Concert', 'Keynote', 'Expo', 'Workshop'].map((cat) => {
                  const active = categoryFilter === cat
                  return (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setCategoryFilter(cat)}
                      aria-pressed={active}
                      className={cn(
                        'rounded-full border px-3 py-1 font-mono text-xs font-bold uppercase tracking-wider transition-colors',
                        active
                          ? 'border-blue-light bg-blue-light/20 text-blue-light'
                          : 'border-white/15 bg-dark text-muted-cream hover:border-blue-light hover:text-cream',
                      )}
                    >
                      {cat}
                    </button>
                  )
                })}
              </div>
            </div>
          </Container>
        </section>
      </SectionContext>

      <SectionContext value={{ id: 'gallery-grid', tone: 'dark' }}>
        <section aria-label="Gallery items" className="tone-dark bg-dark relative py-14 text-muted-cream sm:py-18">
          <Container>
            {filteredItems.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-dark-panel p-12 text-center">
                <p className="font-sans text-2xl font-bold text-cream">No media matches that filter.</p>
                <button
                  type="button"
                  onClick={() => {
                    setTypeFilter('all')
                    setCategoryFilter('All')
                  }}
                  className="btn btn-blue btn-sm mt-5"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {filteredItems.map((item, idx) => (
                  <Reveal as="li" key={item.id} delay={(idx % 3) * 70}>
                    <GalleryCard
                      item={item}
                      isMaximized={item.id === maximizedId}
                      registerVideoRef={(el) => {
                        if (el) gridVideoRefs.current[item.id] = el
                        else delete gridVideoRefs.current[item.id]
                      }}
                      timeStoreRef={timeStoreRef}
                      onMaximize={() => openItem(item)}
                    />
                  </Reveal>
                ))}
              </ul>
            )}
          </Container>
        </section>
      </SectionContext>

      {activeItem && (
        <GalleryLightbox
          key={activeItem.id}
          item={activeItem}
          initialTime={handoffTime}
          initialPaused={handoffPaused}
          totalCount={filteredItems.length}
          currentIndex={maximizedIndex}
          timeStoreRef={timeStoreRef}
          onMinimize={minimizeItem}
          onStep={stepItem}
        />
      )}
    </>
  )
}

function GalleryCard({ item, isMaximized, registerVideoRef, timeStoreRef, onMaximize }) {
  const videoRef = useRef(null)
  const [liveTime, setLiveTime] = useState(0)
  const [duration, setDuration] = useState(10)
  const [paused, setPaused] = useState(false)
  const catColor = accent(CATEGORY_COLOR[item.category] ?? 'red')

  const setRefs = useCallback(
    (el) => {
      videoRef.current = el
      registerVideoRef(el)
    },
    [registerVideoRef],
  )

  const handleLoadedMetadata = () => {
    const el = videoRef.current
    if (!el) return
    if (Number.isFinite(el.duration) && el.duration > 0) {
      setDuration(el.duration)
    }
    const saved = timeStoreRef.current[item.id]
    if (Number.isFinite(saved) && saved > 0) {
      el.currentTime = saved
      setLiveTime(saved)
    }
    if (!isMaximized) {
      el.play().catch(() => {})
    }
  }

  const togglePlayInline = (e) => {
    e.stopPropagation()
    const el = videoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
      setPaused(false)
    } else {
      el.pause()
      setPaused(true)
    }
  }

  return (
    <PaperCard
      surface="dark"
      className="group h-full"
      innerClassName="flex h-full flex-col p-3.5 sm:p-4"
    >
      <div className="relative overflow-hidden rounded-xl bg-dark">
        <button
          type="button"
          onClick={onMaximize}
          aria-label={`Maximize ${item.type === 'video' ? 'video' : 'photo'}: ${item.title}`}
          className="block w-full cursor-zoom-in text-left focus-visible:outline-offset-[-4px]"
        >
          {item.type === 'video' ? (
            <video
              ref={setRefs}
              src={item.src}
              poster={item.poster}
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              onLoadedMetadata={handleLoadedMetadata}
              onTimeUpdate={(e) => {
                const t = e.currentTarget.currentTime
                timeStoreRef.current[item.id] = t
                setLiveTime(t)
              }}
              onPlay={() => setPaused(false)}
              onPause={() => setPaused(true)}
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            />
          ) : (
            <img
              src={item.src}
              alt={item.title}
              loading="lazy"
              decoding="async"
              className="aspect-video w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          )}
        </button>

        {/* Top-left media & live timecode pill */}
        <span className="pointer-events-none absolute left-2.5 top-2.5 inline-flex items-center gap-1.5 rounded-full bg-dark/85 px-2.5 py-1 font-mono text-[0.7rem] font-semibold text-cream backdrop-blur-xs">
          {item.type === 'video' ? (
            <>
              <span
                aria-hidden="true"
                className={cn('size-2 rounded-full', paused ? 'bg-gold' : 'animate-pulse bg-ember')}
              />
              {isMaximized ? 'MAXIMIZED' : 'LIVE LOOP'} · {formatTime(liveTime)} / {formatTime(duration)}
            </>
          ) : (
            <>
              <LuImage aria-hidden="true" className="size-3 text-gold-light" />
              PHOTO
            </>
          )}
        </span>

        {/* Top-right Maximize button */}
        <button
          type="button"
          onClick={onMaximize}
          aria-label={`Maximize ${item.title}`}
          className="absolute right-2.5 top-2.5 inline-flex items-center gap-1 rounded-md bg-dark/85 px-2.5 py-1 font-ui text-xs font-bold uppercase tracking-wider text-cream shadow-sm transition-colors hover:bg-red-bright"
        >
          <LuMaximize2 aria-hidden="true" className="size-3.5" />
          Maximize
        </button>

        {/* Bottom-right quick Play/Pause on videos */}
        {item.type === 'video' && (
          <button
            type="button"
            onClick={togglePlayInline}
            aria-label={paused ? `Play ${item.title}` : `Pause ${item.title}`}
            className="absolute bottom-2.5 right-2.5 inline-flex size-8 items-center justify-center rounded-full bg-dark/85 text-cream transition-colors hover:bg-red-bright"
          >
            {paused ? <LuPlay aria-hidden="true" className="size-4" /> : <LuPause aria-hidden="true" className="size-4" />}
          </button>
        )}
      </div>

      <div className="flex flex-1 flex-col px-1 pb-1 pt-4">
        <div className="flex items-center justify-between gap-2">
          <span className={cn('rounded-full px-2.5 py-0.5 font-mono text-[0.7rem] font-bold uppercase tracking-wider', catColor.bg, catColor.on)}>
            {item.category}
          </span>
          <span className="font-mono text-xs text-muted-cream">{item.date}</span>
        </div>

        <h3 className="mt-2.5 font-sans text-lg font-bold leading-snug text-cream">{item.title}</h3>
        <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-cream">{item.caption}</p>
      </div>
    </PaperCard>
  )
}

function GalleryLightbox({
  item,
  initialTime,
  initialPaused,
  totalCount,
  currentIndex,
  timeStoreRef,
  onMinimize,
  onStep,
}) {
  const modalVideoRef = useRef(null)
  const syncedIdRef = useRef(null)
  const latestTimeRef = useRef(initialTime)
  const latestPausedRef = useRef(initialPaused)

  const [playing, setPlaying] = useState(!initialPaused)
  const [muted, setMuted] = useState(true)
  const [currentTime, setCurrentTime] = useState(initialTime)
  const [duration, setDuration] = useState(10)
  const [zoom, setZoom] = useState(1)

  const syncTimeIntoModal = useCallback(
    (el) => {
      if (!el || syncedIdRef.current === item.id) return
      syncedIdRef.current = item.id
      try {
        if (Number.isFinite(initialTime) && initialTime > 0) {
          el.currentTime = initialTime
          setCurrentTime(initialTime)
          latestTimeRef.current = initialTime
        }
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration)
        }
        if (!initialPaused) {
          el.play().catch(() => {})
          setPlaying(true)
          latestPausedRef.current = false
        } else {
          el.pause()
          setPlaying(false)
          latestPausedRef.current = true
        }
      } catch {
        // Ignore seek error before buffer ready
      }
    },
    [item.id, initialTime, initialPaused],
  )

  const closeNow = useCallback(() => {
    const el = modalVideoRef.current
    const t = el ? el.currentTime : latestTimeRef.current
    const p = el ? el.paused : latestPausedRef.current
    onMinimize(item.id, t, p)
  }, [item.id, onMinimize])

  const stepNow = useCallback(
    (delta) => {
      const el = modalVideoRef.current
      const t = el ? el.currentTime : latestTimeRef.current
      const p = el ? el.paused : latestPausedRef.current
      onStep(delta, item.id, t, p)
    },
    [item.id, onStep],
  )

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        closeNow()
      } else if (event.key === 'ArrowRight') {
        event.preventDefault()
        stepNow(1)
      } else if (event.key === 'ArrowLeft') {
        event.preventDefault()
        stepNow(-1)
      } else if (event.key === ' ' && item.type === 'video' && event.target.tagName !== 'BUTTON') {
        event.preventDefault()
        const el = modalVideoRef.current
        if (!el) return
        if (el.paused) {
          el.play().catch(() => {})
        } else {
          el.pause()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = prevOverflow
    }
  }, [closeNow, stepNow, item.type])

  const togglePlay = () => {
    const el = modalVideoRef.current
    if (!el) return
    if (el.paused) {
      el.play().catch(() => {})
    } else {
      el.pause()
    }
  }

  const handleSeek = (event) => {
    const nextT = Number(event.target.value)
    const el = modalVideoRef.current
    if (el) {
      el.currentTime = nextT
    }
    latestTimeRef.current = nextT
    timeStoreRef.current[item.id] = nextT
    setCurrentTime(nextT)
  }

  if (typeof document === 'undefined') return null

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Maximized ${item.type}: ${item.title}`}
      className="fixed inset-0 z-[150] flex items-center justify-center p-3 sm:p-6"
    >
      <button
        type="button"
        aria-label="Minimize and return to gallery"
        onClick={closeNow}
        className="fixed inset-0 bg-black/88 backdrop-blur-sm"
      />
      <div className="relative z-10 flex max-h-[94vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border-2 border-cream/20 bg-dark-panel text-cream shadow-2xl">
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-cream/10 bg-dark px-4 py-3 sm:px-6">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-red-bright px-2.5 py-0.5 font-ui text-xs font-bold uppercase tracking-wider text-cream">
                {item.category}
              </span>
              <span className="font-mono text-xs text-muted-cream">
                {currentIndex + 1} / {totalCount}
              </span>
              {item.type === 'video' && (
                <span className="rounded-md bg-dark-panel px-2 py-0.5 font-mono text-xs text-gold-light">
                  Synced Timestamp · {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              )}
            </div>
            <h2 className="mt-1 truncate font-ui text-xl font-bold uppercase tracking-wide text-cream sm:text-2xl">
              {item.title}
            </h2>
          </div>

          <div className="flex items-center gap-2">
            {item.type === 'image' && (
              <button
                type="button"
                onClick={() => setZoom((z) => (z === 1 ? 1.5 : z === 1.5 ? 2 : 1))}
                className="inline-flex items-center gap-1.5 rounded-lg border border-cream/20 bg-dark-panel px-3 py-2 font-ui text-xs font-bold uppercase tracking-wider text-cream transition-colors hover:border-gold-light hover:text-gold-light"
              >
                {zoom > 1 ? <LuZoomOut aria-hidden="true" className="size-4" /> : <LuZoomIn aria-hidden="true" className="size-4" />}
                {zoom === 1 ? 'Zoom 1.5×' : zoom === 1.5 ? 'Zoom 2×' : 'Reset Zoom'}
              </button>
            )}

            <button
              type="button"
              onClick={closeNow}
              className="btn btn-red btn-sm"
            >
              <LuMinimize2 aria-hidden="true" className="size-4" />
              Minimize
            </button>
          </div>
        </div>

        {/* Media stage */}
        <div className="relative flex min-h-0 flex-1 items-center justify-center overflow-auto bg-[#0f0e0d] p-2 sm:p-4">
          {item.type === 'video' ? (
            <div className="relative flex w-full items-center justify-center">
              <video
                key={item.id}
                ref={modalVideoRef}
                src={item.src}
                poster={item.poster}
                loop
                muted={muted}
                playsInline
                autoPlay={!initialPaused}
                onLoadedMetadata={(e) => syncTimeIntoModal(e.currentTarget)}
                onCanPlay={(e) => syncTimeIntoModal(e.currentTarget)}
                onTimeUpdate={(e) => {
                  const t = e.currentTarget.currentTime
                  latestTimeRef.current = t
                  timeStoreRef.current[item.id] = t
                  setCurrentTime(t)
                }}
                onPlay={() => {
                  setPlaying(true)
                  latestPausedRef.current = false
                }}
                onPause={() => {
                  setPlaying(false)
                  latestPausedRef.current = true
                }}
                className="max-h-[68vh] w-full max-w-full rounded-lg object-contain"
              >
                <track kind="captions" label="Visual preview" />
              </video>
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause video' : 'Play video'}
                className="absolute inset-0 cursor-pointer rounded-lg focus-visible:outline-offset-[-4px]"
              />
            </div>
          ) : (
            <div className="flex max-h-[68vh] w-full items-center justify-center overflow-auto">
              <button
                type="button"
                onClick={() => setZoom((z) => (z === 1 ? 1.5 : z === 1.5 ? 2 : 1))}
                aria-label={`Toggle zoom on ${item.title}`}
                className="cursor-zoom-in rounded-lg focus-visible:outline-offset-4"
              >
                <img
                  src={item.src}
                  alt={item.title}
                  style={{ transform: `scale(${zoom})`, transformOrigin: 'center center' }}
                  className="max-h-[66vh] w-auto rounded-lg object-contain transition-transform duration-200"
                />
              </button>
            </div>
          )}

          {totalCount > 1 && (
            <>
              <button
                type="button"
                onClick={() => stepNow(-1)}
                aria-label="Previous gallery item"
                className="absolute left-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-dark/80 text-cream transition-colors hover:border-ember hover:bg-red-bright"
              >
                <LuChevronLeft aria-hidden="true" className="size-6" />
              </button>
              <button
                type="button"
                onClick={() => stepNow(1)}
                aria-label="Next gallery item"
                className="absolute right-3 top-1/2 flex size-11 -translate-y-1/2 items-center justify-center rounded-full border border-cream/20 bg-dark/80 text-cream transition-colors hover:border-ember hover:bg-red-bright"
              >
                <LuChevronRight aria-hidden="true" className="size-6" />
              </button>
            </>
          )}
        </div>

        {/* Bottom controls & caption */}
        <div className="border-t border-cream/10 bg-dark px-4 py-3 sm:px-6">
          {item.type === 'video' && (
            <div className="mb-3 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={togglePlay}
                aria-label={playing ? 'Pause video' : 'Play video'}
                className="inline-flex items-center gap-1.5 rounded-md bg-dark-panel px-3 py-1.5 font-ui text-xs font-bold uppercase tracking-wider text-cream hover:bg-red-bright"
              >
                {playing ? <LuPause aria-hidden="true" className="size-4" /> : <LuPlay aria-hidden="true" className="size-4" />}
                {playing ? 'Pause' : 'Play'}
              </button>

              <button
                type="button"
                onClick={() => setMuted((m) => !m)}
                aria-label={muted ? 'Unmute video' : 'Mute video'}
                className="inline-flex items-center gap-1.5 rounded-md bg-dark-panel px-3 py-1.5 font-ui text-xs font-bold uppercase tracking-wider text-muted-cream hover:text-cream"
              >
                {muted ? <LuVolumeX aria-hidden="true" className="size-4" /> : <LuVolume2 aria-hidden="true" className="size-4" />}
                {muted ? 'Muted' : 'Audio On'}
              </button>

              <input
                type="range"
                aria-label="Seek video timeline"
                min={0}
                max={duration || 10}
                step={0.05}
                value={currentTime}
                onChange={handleSeek}
                className="h-2 min-w-[140px] flex-1 cursor-pointer accent-ember"
              />

              <span className="font-mono text-xs text-muted-cream">
                {formatTime(currentTime)} / {formatTime(duration)}
              </span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
            <p className="text-muted-cream">{item.caption}</p>
            <span className="font-mono text-xs text-muted-cream/80">Press ESC or Minimize to return</span>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  )
}
