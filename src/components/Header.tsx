import { useEffect, useRef, useState } from 'react'
import { Button } from './Button'
import { Icon } from './Icon'

const links = [
  ['#home', 'Home'],
  ['#solucoes', 'Soluções'],
  ['#depoimentos', 'Depoimentos'],
  ['#precos', 'Preços'],
  ['#contato', 'Contato'],
]

const mobileLinks = [links[0], links[1], links[3], links[2], links[4]]

export function Header() {
  const dialog = useRef<HTMLDialogElement>(null)
  const opener = useRef<HTMLButtonElement>(null)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return

    const desktop = window.matchMedia('(min-width: 900px)')
    const closeOnDesktop = () => {
      if (desktop.matches) dialog.current?.close()
    }
    desktop.addEventListener('change', closeOnDesktop)
    document.body.classList.add('menu-open')

    return () => {
      desktop.removeEventListener('change', closeOnDesktop)
      document.body.classList.remove('menu-open')
    }
  }, [open])

  function openMenu() {
    dialog.current?.showModal()
    setOpen(true)
  }

  function onMenuClose() {
    setOpen(false)
    if (opener.current?.offsetWidth) opener.current.focus({ preventScroll: true })
  }

  return (
    <header className="site-header">
      <div className="container header-row">
        <a className="brand" href="#home">AktieTech</a>
        <nav className="desktop-nav" aria-label="Navegação principal">
          {links.map(([href, label]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <div className="header-actions">
          <a className="login" href="#contato">Fale conosco</a>
          <Button href="#precos">Ver planos<Icon name="arrow" size={17} /></Button>
        </div>
        <button ref={opener} className="icon-button menu-trigger" type="button"
          aria-label="Abrir menu" aria-controls="menu-mobile" aria-expanded={open} onClick={openMenu}>
          <Icon name="menu" />
        </button>
      </div>
      <dialog ref={dialog} className="mobile-menu" id="menu-mobile" aria-label="Menu principal" onClose={onMenuClose}>
        <button className="icon-button menu-close" type="button" aria-label="Fechar menu"
          onClick={() => dialog.current?.close()} autoFocus>
          <Icon name="close" />
        </button>
        <nav aria-label="Navegação mobile">
          {mobileLinks.map(([href, label]) => (
            <a key={href} href={href} onClick={() => dialog.current?.close()}>{label}</a>
          ))}
          <a className="login" href="#contato" onClick={() => dialog.current?.close()}>Login</a>
        </nav>
      </dialog>
    </header>
  )
}
