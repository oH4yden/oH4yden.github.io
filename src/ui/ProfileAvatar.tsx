import { profile, type ProfileImage } from '../content/profile'

export function ProfileAvatar({ image = profile.avatar, size = 96 }: { image?: ProfileImage | null; size?: number }) {
  if (!image) return null

  return <img className="profile-avatar" src={image.src} alt={image.alt} width={size} height={size}
    style={{ objectPosition: image.position }} draggable={false} />
}
