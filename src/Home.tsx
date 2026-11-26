import { Button } from './components/Button'
import { Card } from './components/Card'
import { Contact } from './components/Contact'
import { Footer } from './components/Footer'
import { Header } from './components/Header'
import { PricingCard } from './components/PricingCard'
import type { Plan } from './components/PricingCard'
import { TestimonialCard } from './components/TestimonialCard'

const solutions = [
  { id: 'marketing', icon: 'award', title: 'Plano de vendas', description: 'Organize a divulgação dos seus produtos e acompanhe cada etapa do processo de vendas.' },
  { id: 'dados', icon: 'chart', title: 'Análise de mercado', description: 'Reúna os dados do seu negócio para entender seu desempenho e planejar os próximos passos.' },
  { id: 'integracoes', icon: 'layers', title: 'Gestão integrada', description: 'Centralize tarefas da equipe e mantenha as informações importantes em um só lugar.' },
] as const

const testimonials = [
  {
    name: 'Rafael Martins', role: 'Gestor comercial', photo: '/portraits/rafael.jpg', stars: 4,
    quote: 'Agora consigo acompanhar as metas da equipe sem juntar informações de três planilhas.',
  },
  {
    name: 'Bruno Alves', role: 'Empreendedor', photo: '/portraits/bruno.jpg', stars: 4,
    quote: 'Ficou mais fácil ver quais produtos vendem melhor e decidir onde investir meu tempo.',
  },
  {
    name: 'Marina Costa', role: 'Analista de operações', photo: '/portraits/marina.jpg', stars: 5,
    quote: 'Cada pessoa sabe o que precisa fazer e onde encontrar os dados para seguir com o trabalho.',
  },
]

const plans: Plan[] = [
  {
    name: 'Básico', description: 'Comece a usar a ferramenta agora mesmo.', price: 'Grátis',
    benefits: ['Com anúncios', 'Até 10 produtos por dia', 'Acesso aos recursos básicos'],
  },
  {
    name: 'Premium', description: 'Para quem deseja utilizar nossa ferramenta sem limitações.', price: 'R$ 19,90', period: '/mês', featured: true,
    benefits: ['Sem anúncios', 'Produtos ilimitados', 'Todos os recursos da plataforma'],
  },
  {
    name: 'Empresarial', description: 'Organize o trabalho da sua equipe em um só lugar.', price: 'R$ 12,90', period: '/mês por pessoa',
    benefits: ['Espaço compartilhado', 'Produtos ilimitados', 'Gestão de acessos da equipe'],
  },
]

export function Home() {
  return (
    <>
      <a href="#conteudo" className="skip-link">Ir para o conteúdo</a>
      <div id="home" className="intro">
        <Header />
        <main id="conteudo">
          <section className="hero container" aria-labelledby="hero-title">
            <span className="eyebrow">Olá</span>
            <h1 id="hero-title">Uma solução para organizar seu negócio</h1>
            <p>Você sabe que, para alcançar o sucesso, é fundamental ter parceiros que te impulsionem a ir mais longe.</p>
            <div className="hero-actions">
              <Button href="#precos">Cadastre-se</Button>
              <Button href="#solucoes" variant="secondary">Veja mais</Button>
            </div>
          </section>
          <section id="solucoes" className="section solutions" aria-labelledby="solutions-title">
            <div className="container">
              <header className="section-heading">
                <span className="eyebrow">Soluções</span>
                <h2 id="solutions-title"><span className="desktop-title">Sob medida para você</span><span className="mobile-title">Soluções</span></h2>
                <p>A <strong>AktieTech</strong> reúne ferramentas para planejar vendas, analisar dados e organizar o trabalho da sua equipe.</p>
              </header>
              <div className="solution-grid">
                {solutions.map(({ id, ...solution }) => <div id={id} key={id}><Card {...solution} /></div>)}
              </div>
            </div>
          </section>
          <section id="depoimentos" className="section testimonials" aria-labelledby="testimonials-title">
            <div className="container">
              <header className="section-heading">
                <span className="eyebrow">Conselho de quem conhece</span>
                <h2 id="testimonials-title">Cada cliente importa!</h2>
                <p>Depoimentos ilustrativos de como as ferramentas podem ajudar no dia a dia.</p>
              </header>
              <div className="testimonial-carousel" tabIndex={0} role="region" aria-label="Carrossel de depoimentos">
                {testimonials.map((item) => <TestimonialCard key={item.name} {...item} />)}
              </div>
            </div>
          </section>
          <section id="precos" className="section pricing" aria-labelledby="pricing-title">
            <div className="container">
              <header className="section-heading">
                <span className="eyebrow">Planos e preços</span>
                <h2 id="pricing-title">Nossos planos</h2>
              </header>
              <div className="pricing-grid">
                {plans.map((plan) => <PricingCard key={plan.name} {...plan} />)}
              </div>
            </div>
          </section>
          <Contact />
        </main>
      </div>
      <Footer />
    </>
  )
}
