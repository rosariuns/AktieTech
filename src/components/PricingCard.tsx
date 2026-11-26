import { Button } from './Button'
import { Icon } from './Icon'

export type Plan = {
  name: string
  description: string
  price: string
  period?: string
  benefits: readonly string[]
  featured?: boolean
}

export function PricingCard({ name, description, price, period, benefits, featured }: Plan) {
  return (
    <article className={`pricing-card${featured ? ' pricing-card--featured' : ''}`}>
      {featured && <span className="pricing-promo">1º mês grátis</span>}
      <h3>{name}</h3>
      <p>{description}</p>
      <div className="plan-price"><strong>{price}</strong>{period && <span>{period}</span>}</div>
      <Button href="#contato" variant={featured ? 'primary' : 'secondary'}>
        {featured ? 'Experimente de graça' : 'Solicitar acesso'}
      </Button>
      <ul>
        {benefits.map((benefit) => <li key={benefit}><Icon name="check" size={22} />{benefit}</li>)}
      </ul>
    </article>
  )
}
