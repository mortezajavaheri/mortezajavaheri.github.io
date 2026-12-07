import type { SocialLink } from '@/types/content'
import { CONTACT_EMAIL } from './profile'

/** Public links (identical in every language). */
export const socials: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/mortezajavaheri', handle: '@mortezajavaheri' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/morteza-javaheri', handle: 'in/morteza-javaheri' },
  { id: 'email', label: 'Email', href: `mailto:${CONTACT_EMAIL}`, handle: CONTACT_EMAIL },
]
