import Swiper from 'swiper'
import { Autoplay, EffectFade, Navigation, Pagination, A11y } from 'swiper/modules'
import 'swiper/css'
import 'swiper/css/effect-fade'
import { $, picture, card } from './layout'
import { siteName, brands, connection, highlights, growth, press, tomorrow } from './data'

const heroSlides = [
  { image: 'glass-towers', alt: '푸른 하늘 아래 햇빛이 비치는 유리 외벽 빌딩', focus: 52 },
  { image: 'team-workshop', alt: '작업실에서 사진 인쇄물을 함께 검토하는 수강생들', focus: 77 },
  { image: 'hero3', alt: '디지털 아트 실습', focus: 49 },
  { image: 'studio-camera', alt: '무용수의 동작을 카메라로 담는 영상 촬영 실습', focus: 51 },
  { image: 'hero5', alt: '항공서비스 실습', focus: 49 },
]

function arrows(hero = false) {
  return `<div class="arrows">
    <button class="prev" aria-label="이전 슬라이드"></button>
    ${hero ? '<button class="pause" aria-label="일시정지"></button>' : ''}
    <button class="next" aria-label="다음 슬라이드"></button>
  </div>`
}
function carousel(name, content, list) {
  return `<section class="stories ${name === 'Growth' ? 'growth' : 'tomorrow'}">
    <div class="lead"><div class="intro"><h2>${name}</h2><p>${content}</p></div>${arrows()}</div>
    <div class="swiper"><div class="swiper-wrapper">
      ${list.map(({ image, title, href }) => `<div class="swiper-slide">${card({ image, title, href })}</div>`).join('')}
    </div></div>
  </section>`
}
const newsText = (item) => `<div><h3>${item.title}</h3>${item.date ? `<time>${item.date}</time>` : ''}</div>`
const news = `<section class="news">
  <h2>Newsroom</h2>
  <div class="news-grid">
    <a class="cover" href="${press[0].href}"><div class="cut">${picture(press[0].image)}</div>${newsText(press[0])}</a>
    <div class="headlines">${press
      .slice(1)
      .map(
        (item) =>
          `<a href="${item.href}">${newsText(item)}<div class="cut">${picture(item.image)}</div></a>`,
      )
      .join('')}</div>
  </div>
  <a class="btn cut" href="/mediaroom/press.asp">언론보도 더보기</a>
</section>`

export function home() {
  return `<section class="hero swiper" aria-label="${siteName} 메인 배너">
    <div class="swiper-wrapper">
      ${heroSlides
        .map(
          ({ image, alt, focus }, index) => `
        <div class="swiper-slide" style="--focus:${focus}%">${picture(image, alt, 'eager', index === 0 ? 'high' : 'low')}</div>`,
        )
        .join('')}
    </div>
    <div class="hero-title"><h1>Where the<br>Real Me Begins</h1><p>당신의 인생을 바꿀 순간, <span class="brand-name">${siteName}에서 시작됩니다.</span></p></div>
    <div class="controls"><div class="dots"></div>${arrows(true)}</div>
  </section>
  <section class="connection">
    <div class="intro"><h2>Connection</h2>
      <p><b><span class="brand-name">${siteName}는</span> 사람과 사람, 지식과 세상, 배움과 미래를 연결</b>합니다.<br>
      한 사람이 배운 기술은 동료와 함께 만드는 작품이 되고, 더 넓은 세상으로 나아갈 기회가 됩니다.<br>
      교실에서 시작해 전시와 국제 대회로 이어진 만남을 소개합니다.</p>
    </div>
    <div class="portfolio">
      ${connection.map((item) => `<a href="${item.href}"><div class="cut">${picture(item.image)}</div><h3>${item.title}</h3></a>`).join('')}
    </div>
    <div class="highlights">${highlights.map(({ image, title, href }) => card({ image, title, href })).join('')}</div>
  </section>
  <section class="expansion">
    <div class="intro"><h2>Expansion</h2>
      <p>관심이 전문성이 되고, 배움이 일로 이어집니다.<br><b>교실과 현장을 연결하는 실무 교육으로</b><br>아홉 가지 분야에서 가능성을 넓혀 갑니다.</p>
    </div>
    <div class="mosaic">
      ${brands.map(([path, name], i) => `<div><a href="/brand/${path}.asp">${picture('brand' + (i + 1), name)}<span>${name} ↗</span></a></div>`).join('')}
    </div>
  </section>
  ${carousel('Growth', '새로운 지식은 세상을 보는 시야를 넓혀 줍니다.<br>함께 배우고 도전하며 한 걸음씩 성장한 수강생들의 이야기를 전합니다.<br><b>교실에서 갈고닦은 실력으로</b> 더 큰 무대를 준비합니다.', growth)}
  ${news}
  ${carousel('Sustainable Tomorrow', '오늘 우리가 나누는 경험은 누군가의 내일에 힘이 됩니다.<br><b>동료와 이웃이 함께 성장할 수 있는 자리를 만들어 갑니다.</b>', tomorrow)}`
}

export function setupHome() {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches
  const config = {
    modules: [Autoplay, EffectFade, Pagination, Navigation, A11y],
    loop: true,
    speed: reduced ? 0 : 1000,
    navigation: { prevEl: '.prev', nextEl: '.next', addIcons: false },
  }
  const hero = new Swiper('.hero', {
    ...config,
    effect: 'fade',
    fadeEffect: { crossFade: true },
    autoplay: { enabled: !reduced, delay: 5000, disableOnInteraction: false },
    pagination: { el: '.dots', clickable: true },
  })
  const toggle = $('.pause')
  function updatePause() {
    toggle.classList.toggle('play', !hero.autoplay.running)
    toggle.setAttribute('aria-label', hero.autoplay.running ? '일시정지' : '자동 재생')
  }
  updatePause()
  toggle.onclick = () => {
    hero.autoplay.running ? hero.autoplay.stop() : hero.autoplay.start()
    updatePause()
  }
  document.querySelectorAll('.stories').forEach((section) => {
    new Swiper(section.querySelector('.swiper'), {
      ...config,
      modules: [Navigation, A11y],
      navigation: {
        prevEl: section.querySelector('.prev'),
        nextEl: section.querySelector('.next'),
        addIcons: false,
      },
      slidesPerView: 'auto',
      spaceBetween: 15,
      breakpoints: { 750: { spaceBetween: 80 } },
    })
  })
  if (reduced) return
  const portfolio = $('.portfolio')
  const smallPhotos = portfolio.querySelectorAll('a:nth-child(3),a:nth-child(4)')
  const images = document.querySelectorAll('.mosaic a')
  const expansion = $('.expansion')
  const clamp = (n) => Math.max(0, Math.min(1, n))
  function move() {
    // Use the grid's coordinates so an element's transform never affects its own scroll position.
    const gridTop = portfolio.getBoundingClientRect().top
    const expansionBox = expansion.getBoundingClientRect()
    const progress = clamp(-expansionBox.top / Math.max(1, expansionBox.height - innerHeight))
    const photos = Array.from(smallPhotos, (el) => {
      const height = el.offsetHeight
      const t = clamp((innerHeight - gridTop - el.offsetTop) / (innerHeight + height))
      return (t * 0.75 - 0.1) * height
    })
    const positions = Array.from(images, (el) => {
      const rect = el.parentElement.getBoundingClientRect()
      return clamp((rect.top + rect.height) / (innerHeight + rect.height))
    })
    smallPhotos.forEach((el, i) => el.style.setProperty('--drift', photos[i] + 'px'))
    images.forEach((el, i) => {
      el.style.setProperty('--drift', positions[i] * 30 + '%')
      el.style.setProperty('--scale', 1 - positions[i] * 0.05)
    })
    expansion.style.setProperty('--lift', -progress * 12 + 'vh')
  }
  move()
  window.addEventListener('scroll', move, { passive: true })
  window.addEventListener('resize', move)
  document.fonts.ready.then(move)
}
