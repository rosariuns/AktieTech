import { Icon } from './Icon'

type TestimonialCardProps = {
  name: string
  role: string
  quote: string
  photo: string
  stars: number
}

export function TestimonialCard({ name, role, quote, photo, stars }: TestimonialCardProps) {
  return (
    <figure className="testimonial-card">
      <img src={photo} alt="" width={128} height={128} loading="lazy" />
      <blockquote>{quote}</blockquote>
      <div className="stars" role="img" aria-label={`${stars} de 5 estrelas`}>
        {Array.from({ length: 5 }, (_, index) => (
          <Icon key={index} name="star" size={20} filled={index < stars} />
        ))}
      </div>
      <figcaption><strong>{name}</strong><span>{role}</span></figcaption>
    </figure>
  )
}
