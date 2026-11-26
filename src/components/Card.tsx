import { Icon } from './Icon'
import type { IconName } from './Icon'

type CardProps = {
  icon: IconName
  title: string
  description: string
}

export function Card({ icon, title, description }: CardProps) {
  return (
    <article className="solution-card">
      <Icon name={icon} size={56} />
      <h3>{title}</h3>
      <p>{description}</p>
    </article>
  )
}
