export interface User {
  _id: string
  username: string
  fullName: string
  avatar?: string
}

export interface UserProfile extends User {
  bio?: string
  website?: string
  email?: string
  followers?: string[]
  following?: string[]
  isFollowing?: boolean
}

export interface SuggestedUser extends User {
  subtitle?: string
}
