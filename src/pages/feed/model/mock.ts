import { avatarUrl, DEMO_POST_IMAGES } from '@/shared/assets/demoMedia'

export interface Story {
  id: string
  username: string
  avatar?: string
  storyImage?: string
  hasStory: boolean
}

export interface FeedPostData {
  id: string
  userId: string
  username: string
  avatar?: string
  isVerified?: boolean
  timeAgo: string
  imageUrl?: string
  imageAlt: string
  likes: number
  comments: number
  shares?: number
  caption: string
  hashtags?: string
  hasCarousel?: boolean
  isVideo?: boolean
  createdAt?: number
}

export interface Suggestion {
  id: string
  username: string
  avatar?: string
  subtitle: string
}

export const STORIES: Story[] = [
  { id: '1', username: '_rozii_y_', avatar: avatarUrl('_rozii_y_'), storyImage: avatarUrl('_rozii_y_'), hasStory: true },
  { id: '2', username: '_saydu11_', avatar: avatarUrl('_saydu11_'), storyImage: avatarUrl('_saydu11_'), hasStory: true },
  { id: '3', username: 'fcbarcelona', avatar: avatarUrl('fcbarcelona'), storyImage: avatarUrl('fcbarcelona'), hasStory: true },
  { id: '4', username: 'mubina_21', avatar: avatarUrl('mubina_21'), storyImage: avatarUrl('mubina_21'), hasStory: true },
  { id: '5', username: 'mirzaliev', avatar: avatarUrl('mirzaliev'), storyImage: avatarUrl('mirzaliev'), hasStory: true },
  { id: '6', username: 'zwwb_09', avatar: avatarUrl('zwwb_09'), storyImage: avatarUrl('zwwb_09'), hasStory: true },
]

export const POSTS: FeedPostData[] = [
  {
    id: '1',
    userId: 'u1',
    username: 'cinemoviiee',
    avatar: avatarUrl('cinemoviiee'),
    timeAgo: '11 hafta',
    imageUrl: DEMO_POST_IMAGES.cinema,
    imageAlt: 'Kino sahna',
    likes: 279907,
    comments: 402,
    shares: 38414,
    caption: 'Twilight saga — eng yaxshi sahnalar 🎬',
    hashtags: '#twilight #cinema',
    isVideo: true,
    createdAt: Date.now() - 11 * 7 * 24 * 60 * 60 * 1000,
  },
  {
    id: '2',
    userId: 'u2',
    username: 'fcbarcelona',
    avatar: avatarUrl('fcbarcelona'),
    isVerified: true,
    timeAgo: '3 daq.',
    imageUrl: DEMO_POST_IMAGES.football,
    imageAlt: 'Futbol',
    likes: 12400,
    comments: 89,
    caption: 'TOP 20 GOALS SEASON 25/26 (PART 2)',
    hashtags: '#barcelona #futbol',
    hasCarousel: true,
    createdAt: Date.now() - 3 * 60 * 1000,
  },
  {
    id: '3',
    userId: 'u3',
    username: 'mubina_21',
    avatar: avatarUrl('mubina_21'),
    timeAgo: '1 soat',
    imageUrl: DEMO_POST_IMAGES.portrait,
    imageAlt: 'Portret',
    likes: 342,
    comments: 12,
    caption: 'Yangi kun, yangi suratlar 📸',
    hashtags: '#portrait #mood',
    createdAt: Date.now() - 60 * 60 * 1000,
  },
  {
    id: '4',
    userId: 'u4',
    username: 'tokiedts',
    avatar: avatarUrl('tokiedts'),
    timeAgo: '10 soat',
    imageUrl: DEMO_POST_IMAGES.sunset,
    imageAlt: 'Qora oq portret',
    likes: 20472,
    comments: 19,
    caption: 'you can pretend......',
    createdAt: Date.now() - 10 * 60 * 60 * 1000,
  },
  {
    id: '5',
    userId: 'u5',
    username: 'travel.uz',
    avatar: avatarUrl('travel.uz'),
    timeAgo: '2 kun',
    imageUrl: DEMO_POST_IMAGES.travel,
    imageAlt: 'Tog\'lar',
    likes: 1840,
    comments: 56,
    caption: 'Tabiat eng chiroyli rassom 🏔️',
    hashtags: '#travel #nature',
    createdAt: Date.now() - 2 * 24 * 60 * 60 * 1000,
  },
]

export const SUGGESTIONS: Suggestion[] = [
  { id: 's1', username: 'Asemgul', avatar: avatarUrl('Asemgul'), subtitle: 'mirzaliev obuna' },
  { id: 's2', username: 'Bahar Ozbek', avatar: avatarUrl('Bahar Ozbek'), subtitle: 'mirzaliev obuna' },
  { id: 's3', username: 'Тот самый Али', avatar: avatarUrl('totsamiyali'), subtitle: 'mirzaliev obuna' },
  { id: 's4', username: 'zwwb_09', avatar: avatarUrl('zwwb_09_sug'), subtitle: 'Siz uchun tavsiya' },
  { id: 's5', username: 'muxammadrizo0710', avatar: avatarUrl('muxammadrizo'), subtitle: 'mubina_21 obuna' },
]
