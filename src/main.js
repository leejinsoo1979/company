import '@fontsource/outfit/latin-900.css'
import 'swiper/css/a11y'
import { header, footer, setupLayout } from './layout'
import { home, setupHome } from './home'
import { page, setupPage } from './pages'
import './site.css'
import './home.css'
import './pages.css'

const isHome = ['/', '/index.asp', '/index.html'].includes(location.pathname)
document.querySelector('#app').innerHTML = header + `<main>${isHome ? home() : page()}</main>` + footer
setupLayout()
if (isHome) setupHome()
else setupPage()
