import profilePhoto from '@/assets/images/profile.webp'
import type { NavLink } from '@/types'

/**
 * Personal details — the single source of truth used by the navbar, hero,
 * about, contact and footer. Empty strings render as disabled "Soon" states.
 */
export const profile = {
  name: 'Tushar Moonka',
  initials: 'TM',
  roles: ['Computer Science Student', 'Software Developer', 'Full Stack Developer'],
  location: 'Bengaluru, India',
  email: 'moonkatushar@gmail.com',
  /**
   * Resume — currently unavailable, so every Resume button shows "Soon".
   * To activate: copy your PDF to public/resume.pdf and set this to '/resume.pdf'.
   */
  resumeUrl: '',
  photo: profilePhoto,
}

export const socials = {
  github: 'https://github.com/Tushar-3240',
  linkedin: 'https://www.linkedin.com/in/tusharmoonka/',
}

export const navLinks: NavLink[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
]

export const sectionIds = navLinks.map((link) => link.id)
