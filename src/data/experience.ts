import type { Experience } from '@/types'

export const experiences: Experience[] = [
  {
    id: 'tata-steel-snti',
    organization: 'Tata Steel Ltd.',
    unit: 'SNTI',
    program: 'Tata Parikshan SNTI Internship',
    type: 'Internship',
    project: 'Software Development for CCTV Systems',
    period: '04 August 2026 – 01 September 2026',
    highlights: [
      'Developed VizShield, an AI-assisted CCTV surveillance system using Python, FastAPI and Ultralytics YOLO.',
      'Implemented object detection and multi-object tracking using YOLO and ByteTrack, with polygon-based zone monitoring for intrusion, loitering and high-occupancy detection.',
      'Built backend services and an incident-monitoring workflow using FastAPI and SQLite to manage detected events, evidence images and live dashboard updates.',
    ],
    projectSlug: 'vizshield',
  },
]
