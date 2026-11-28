import {
  BellRing,
  Cctv,
  Clock,
  FileText,
  Hexagon,
  Images,
  Lock,
  ScanEye,
  Users,
} from 'lucide-react'
import type { Project } from '@/types'

/**
 * All projects shown in the Projects section, in display order.
 * To add a project, append another object — the section renders
 * every entry automatically. Use `preview: { kind: 'image', src, alt }`
 * for a screenshot, or `{ kind: 'none' }` for a typographic preview.
 */
export const projects: Project[] = [
  {
    slug: 'vizshield',
    title: 'VizShield',
    tagline: 'AI-Assisted CCTV Surveillance System',
    description:
      'A computer-vision surveillance system that detects and tracks objects across CCTV feeds, watches polygon-defined restricted zones for intrusion, loitering and high occupancy, and brings incidents, evidence and live events together in one monitoring dashboard.',
    context: 'Built during the Tata Parikshan SNTI Internship at Tata Steel',
    stack: [
      { name: 'Python', role: 'Core language' },
      { name: 'FastAPI', role: 'Backend API' },
      { name: 'SQLite', role: 'Data storage' },
      { name: 'Ultralytics YOLO', role: 'Object detection' },
      { name: 'ByteTrack', role: 'Multi-object tracking' },
    ],
    features: [
      {
        title: 'Object detection & tracking',
        description: 'YOLO detects objects frame by frame; ByteTrack follows each one across frames.',
        icon: ScanEye,
      },
      {
        title: 'Restricted-zone monitoring',
        description: 'Zones are drawn as polygons over a camera view and monitored for activity.',
        icon: Hexagon,
      },
      {
        title: 'Intrusion detection',
        description: 'Flags tracked objects that enter a restricted zone.',
        icon: Lock,
      },
      {
        title: 'Loitering detection',
        description: 'Flags tracked objects that linger inside a zone.',
        icon: Clock,
      },
      {
        title: 'High-occupancy detection',
        description: 'Flags areas where too many people are present at once.',
        icon: Users,
      },
      {
        title: 'CCTV monitoring dashboard',
        description: 'A central interface for watching camera feeds and system activity.',
        icon: Cctv,
      },
      {
        title: 'Incident management',
        description: 'Detected events are recorded as incidents for review.',
        icon: FileText,
      },
      {
        title: 'Evidence image management',
        description: 'Captured frames are kept as evidence alongside incidents.',
        icon: Images,
      },
      {
        title: 'Live event updates',
        description: 'New events surface on the dashboard as they happen.',
        icon: BellRing,
      },
    ],
    overview: [
      'VizShield was developed as part of the Tata Parikshan SNTI Internship at Tata Steel, under the project “Software Development for CCTV Systems”. The goal: make CCTV footage actively useful by letting software watch for the situations that matter.',
      'Video frames are processed with Ultralytics YOLO for object detection and ByteTrack for tracking, so each object keeps a consistent identity over time. Tracked objects are checked against polygon-based restricted zones to detect intrusion, loitering and high occupancy. Resulting incidents and evidence images are managed through a FastAPI backend with SQLite, and surfaced on a monitoring dashboard with live event updates.',
    ],
    pipeline: [
      { title: 'Camera feed', detail: 'CCTV video' },
      { title: 'Detect', detail: 'Ultralytics YOLO' },
      { title: 'Track', detail: 'ByteTrack' },
      { title: 'Evaluate zones', detail: 'Polygon rules' },
      { title: 'Record', detail: 'Incidents & evidence' },
      { title: 'Monitor', detail: 'Live dashboard' },
    ],
    // TODO: add repository and demo URLs when available
    links: { github: '', live: '' },
    preview: { kind: 'vizshield' },
  },
]
