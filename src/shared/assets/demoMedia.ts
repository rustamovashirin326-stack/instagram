/** Ishonchli avatar URL — picsum o'rniga */

const COLORS = ['f09433', 'e6683c', 'dc2743', 'cc2366', 'bc1888', '405de6', '5851db', '833ab4']

export const avatarUrl = (username: string) => {
  const name = username.replace(/[_@.]/g, ' ').trim() || 'User'
  const color = COLORS[name.charCodeAt(0) % COLORS.length]
  return `https://ui-avatars.com/api/?name=${encodeURIComponent(name)}&size=256&background=${color}&color=fff&bold=true&format=png`
}

export const DEMO_POST_IMAGES = {
  cinema: 'https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1080&auto=format&fit=crop&q=80',
  football: 'https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=1080&auto=format&fit=crop&q=80',
  portrait: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=1080&auto=format&fit=crop&q=80',
  travel: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1080&auto=format&fit=crop&q=80',
  food: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=1080&auto=format&fit=crop&q=80',
  sunset: 'https://images.unsplash.com/photo-1495616811223-4d98c6e9c869?w=1080&auto=format&fit=crop&q=80',
} as const
