import { motion } from 'framer-motion'
import { cn } from '@/lib/utils'

/*
 * Illustrated (not screenshotted) impression of the VizShield monitoring
 * dashboard. All labels are decorative — no real data or metrics.
 */

interface Box {
  x: number
  y: number
  w: number
  h: number
  label: string
  alert?: boolean
  drift: number
}

interface Feed {
  cam: string
  name: string
  zone?: string
  boxes: Box[]
}

const feeds: Feed[] = [
  {
    cam: 'CAM 01',
    name: 'Restricted Zone A',
    zone: '8,58 30,26 70,24 94,58',
    boxes: [
      { x: 44, y: 34, w: 11, h: 40, label: 'person', alert: true, drift: 10 },
      { x: 14, y: 40, w: 10, h: 36, label: 'person', drift: -6 },
    ],
  },
  {
    cam: 'CAM 02',
    name: 'Gate',
    boxes: [
      { x: 22, y: 36, w: 10, h: 38, label: 'person', drift: 8 },
      { x: 40, y: 40, w: 10, h: 36, label: 'person', drift: -8 },
      { x: 60, y: 34, w: 11, h: 40, label: 'person', drift: 6 },
    ],
  },
  {
    cam: 'CAM 03',
    name: 'Zone B',
    zone: '20,58 34,30 76,30 88,58',
    boxes: [{ x: 52, y: 36, w: 11, h: 38, label: 'person', alert: true, drift: 3 }],
  },
  {
    cam: 'CAM 04',
    name: 'Yard',
    boxes: [{ x: 30, y: 44, w: 26, h: 26, label: 'vehicle', drift: 14 }],
  },
]

const events = [
  { type: 'Intrusion', where: 'Zone A · CAM 01', tone: 'alert' },
  { type: 'Loitering', where: 'Zone B · CAM 03', tone: 'accent' },
  { type: 'High occupancy', where: 'Gate · CAM 02', tone: 'accent' },
  { type: 'Object tracked', where: 'Yard · CAM 04', tone: 'signal' },
] as const

const toneClass = {
  alert: 'bg-alert',
  accent: 'bg-accent',
  signal: 'bg-signal',
}

function CameraFeed({ feed, index }: { feed: Feed; index: number }) {
  return (
    <div className="relative overflow-hidden rounded-md border border-white/[0.06] bg-[linear-gradient(180deg,oklch(0.2_0.01_240),oklch(0.14_0.005_240))]">
      {/* Perspective floor */}
      <svg viewBox="0 0 100 60" preserveAspectRatio="none" className="absolute inset-0 size-full" aria-hidden="true">
        {[0, 1, 2, 3, 4, 5, 6].map((i) => (
          <line key={i} x1={50} y1={18} x2={i * 16.6 - 0} y2={60} stroke="white" strokeOpacity={0.05} strokeWidth={0.3} />
        ))}
        {[30, 38, 48, 60].map((y) => (
          <line key={y} x1={0} y1={y} x2={100} y2={y} stroke="white" strokeOpacity={0.04} strokeWidth={0.3} />
        ))}
        {feed.zone && (
          <polygon
            points={feed.zone}
            fill="oklch(0.83 0.085 78 / 0.1)"
            stroke="oklch(0.83 0.085 78 / 0.8)"
            strokeWidth={0.5}
            strokeDasharray="1.5 1"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>

      {feed.boxes.map((box, bi) => (
        <motion.div
          key={bi}
          className={cn('absolute border', box.alert ? 'border-alert bg-alert/10' : 'border-signal/80 bg-signal/[0.04]')}
          style={{ left: `${box.x}%`, top: `${box.y}%`, width: `${box.w}%`, height: `${box.h}%` }}
          animate={{ x: [0, box.drift, 0] }}
          transition={{ duration: 6 + bi * 1.5 + index, repeat: Infinity, ease: 'easeInOut' }}
        >
          <span
            className={cn(
              'absolute -top-[1.15em] left-[-1px] px-1 leading-[1.15em] whitespace-nowrap text-black',
              box.alert ? 'bg-alert' : 'bg-signal',
            )}
          >
            {box.label} · {String(index * 3 + bi + 1).padStart(2, '0')}
          </span>
        </motion.div>
      ))}

      <div className="absolute inset-x-0 top-0 flex items-center justify-between p-1.5 text-white/70">
        <span className="rounded-sm bg-black/50 px-1">{feed.cam}</span>
        <span className="hidden rounded-sm bg-black/50 px-1 sm:inline">{feed.name}</span>
      </div>
      {feed.boxes.some((b) => b.alert) && (
        <span className="absolute bottom-1.5 left-1.5 flex items-center gap-1 rounded-sm bg-alert/90 px-1 text-black">
          <span className="size-1 animate-pulse rounded-full bg-black" />
          ALERT
        </span>
      )}
    </div>
  )
}

export function VizShieldPreview() {
  return (
    <div
      role="img"
      aria-label="Illustrative concept of the VizShield monitoring dashboard: four camera feeds with detection boxes and restricted zones, plus an events panel. Not a screenshot."
      className="flex aspect-[4/3] w-full flex-col bg-[oklch(0.115_0.002_260)] font-mono text-[clamp(6px,0.75vw,10px)] text-white/80 sm:aspect-[16/10]">
      {/* Window chrome */}
      <div className="flex h-[2.6em] shrink-0 items-center justify-between border-b border-white/[0.06] px-[1.2em] sm:h-9">
        <div className="flex items-center gap-[1em]">
          <span className="flex gap-1">
            <span className="size-[0.8em] rounded-full bg-white/15" />
            <span className="size-[0.8em] rounded-full bg-white/15" />
            <span className="size-[0.8em] rounded-full bg-white/15" />
          </span>
          <span className="tracking-[0.2em] text-white/60">VIZSHIELD / MONITOR</span>
        </div>
        <span className="flex items-center gap-1.5 tracking-[0.2em] text-signal">
          <span className="relative flex size-[0.8em]">
            <span className="absolute inset-0 animate-ping rounded-full bg-signal/60" />
            <span className="relative size-full rounded-full bg-signal" />
          </span>
          LIVE
        </span>
      </div>

      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[1fr_30%]">
        <div className="grid min-h-0 grid-cols-2 grid-rows-2 gap-[0.6em] p-[0.6em]">
          {feeds.map((feed, i) => (
            <CameraFeed key={feed.cam} feed={feed} index={i} />
          ))}
        </div>

        <aside className="hidden min-h-0 flex-col border-l border-white/[0.06] md:flex">
          <div className="flex items-center justify-between border-b border-white/[0.06] px-[1.2em] py-[0.9em] tracking-[0.2em] text-white/50">
            EVENTS
            <span className="rounded-sm border border-white/10 px-1">LIVE</span>
          </div>
          <ul className="flex-1 overflow-hidden">
            {events.map((event, i) => (
              <motion.li
                key={event.type}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4 + i * 0.15, duration: 0.6 }}
                className="flex items-start gap-[0.8em] border-b border-white/[0.04] px-[1.2em] py-[0.9em]"
              >
                <span className={cn('mt-[0.35em] size-[0.7em] shrink-0 rounded-full', toneClass[event.tone])} />
                <span className="flex flex-col gap-[0.2em]">
                  <span className="text-white/90">{event.type}</span>
                  <span className="text-white/40">{event.where}</span>
                </span>
              </motion.li>
            ))}
          </ul>
          <div className="border-t border-white/[0.06] p-[1.2em]">
            <p className="mb-[0.8em] tracking-[0.2em] text-white/50">EVIDENCE</p>
            <div className="grid grid-cols-3 gap-[0.5em]">
              {[0, 1, 2].map((i) => (
                <span
                  key={i}
                  className="aspect-[4/3] rounded-sm border border-white/[0.06] bg-[linear-gradient(160deg,oklch(0.24_0.01_240),oklch(0.15_0.005_240))]"
                />
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  )
}
