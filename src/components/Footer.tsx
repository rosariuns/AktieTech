import { Icon } from './Icon'

const socials = [
  ['instagram', 'Instagram', 'https://www.instagram.com/'],
  ['facebook', 'Facebook', 'https://www.facebook.com/'],
  ['youtube', 'YouTube', 'https://www.youtube.com/'],
] as const

const columns = [
  { title: 'Empresa', links: [['Sobre nós', '#home'], ['Faça parte do time', '#contato'], ['Blog', '#solucoes']] },
  { title: 'Funcionalidades', links: [['Marketing', '#marketing'], ['Análise de dados', '#dados'], ['Bot Discord', '#integracoes']] },
  { title: 'Recursos', links: [['iOS & Android', '#solucoes'], ['Teste a demo', '#precos'], ['Clientes', '#depoimentos'], ['API', '#contato']] },
]

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <a className="brand" href="#home">AktieTech</a>
          <div className="social-links">
            {socials.map(([icon, label, url]) => (
              <a key={icon} href={url} aria-label={label}><Icon name={icon} size={22} /></a>
            ))}
          </div>
        </div>
        {columns.map(({ title, links }) => (
          <nav key={title} aria-label={title}>
            <h3>{title}</h3>
            <ul>
              {links.map(([label, href]) => <li key={label}><a href={href}>{label}</a></li>)}
            </ul>
          </nav>
        ))}
      </div>
      <div className="footer-end">
        <p>Feito com amor na aula de Programação Web <span aria-hidden="true">💙</span> © {new Date().getFullYear()} AktieTech. Todos os direitos reservados.</p>
      </div>
    </footer>
  )
}
