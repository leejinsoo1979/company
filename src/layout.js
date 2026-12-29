import { siteName, menu, brands } from './data.js'

export const $ = (selector) => document.querySelector(selector)
export const picture = (name, alt = '', loading = 'lazy', priority = 'auto') =>
  `<img src="/images/${name}.webp?v=2" alt="${alt}" loading="${loading}" fetchpriority="${priority}" decoding="async">`
export const card = ({ image, title, href, body }) => `
  <a class="card" href="${href}">
    <div class="cut">${picture(image)}</div><h3>${title}</h3>${body ? `<p>${body}</p>` : ''}
  </a>`
const svg = (path) =>
  `<svg aria-hidden="true" width="24" height="24" fill="none" stroke="currentColor" stroke-width="1.7" viewBox="0 0 24 24">${path}</svg>`
export const house = svg('<path d="M2 11 12 2l10 9v11h-7v-7H9v7H2z"/>')
const logo = `<a class="mark" aria-label="${siteName} 홈" href="/">
  <img src="/brand/next-korea.svg?v=6" alt="${siteName}" width="1912" height="288">
</a>`
const mail = svg('<path d="M1 1h22v15l-7 7H1z M1 1l11 11L23 1"/>')
const close = svg('<path d="m1 1 22 22M23 1 1 23"/>')
const links = (folder, items) =>
  items.map(([path, title]) => `<a href="/${folder}/${path}.asp">${title}</a>`).join('')

export const header = `
  <header>
    ${logo}
    <nav aria-label="주 메뉴">
      ${menu
        .map(
          ([title, folder, items], i) => `
        <div class="group">
          <a href="/${folder}/${i < 4 ? items[0][0] : 'index'}.asp">${title}${i === 5 ? '<span>↗</span>' : ''}</a>
          <div class="dropdown">${links(folder, items)}</div>
        </div>`,
        )
        .join('')}
    </nav>
    <a href="/cooperation/index.asp#coop-inquiry" class="mail" aria-label="제휴 문의">${mail}</a>
    <button class="hamburger" aria-haspopup="dialog" aria-label="전체 메뉴"><i></i></button>
  </header>
  <dialog class="sitemap" aria-label="전체 메뉴">
    <div class="map-top">${logo}<button aria-label="전체 메뉴 닫기">${close}</button></div>
    ${menu
      .map(
        ([title, folder, items], i) => `
      <div class="map-row">
        ${items.length ? `<button data-page="/${folder}/${i === 5 ? 'index' : items[0][0]}.asp" aria-expanded="false">${i === 0 ? '그룹소개' : title}</button>` : `<a href="/${folder}/index.asp">${title}</a>`}
        <div>${i === 5 ? '<a class="mobile-recruit" href="/recruitment/index.asp">채용 홈</a>' : ''}${links(folder, items)}</div>
      </div>`,
      )
      .join('')}
  </dialog>`

export const footer = `
  <footer>
    <div>
      <div>${logo}<p>서울 강남구 언주로97길 7, 3~5F<span>대표이사 이진수</span></p>© ${siteName}</div>
      <div class="footer-links">
        <a href="/company/privacy.asp">개인정보처리방침</a>
        <div>
          <a href="/" aria-label="홈">${house}</a>
          <a href="/mediaroom/video.asp" aria-label="영상콘텐츠">${svg('<rect x="1" y="4" width="22" height="16" rx="5" fill="currentColor"/><path fill="white" stroke="none" d="M10 8v8l6-4z"/>')}</a>
          <a href="/mediaroom/library.asp" aria-label="이미지 라이브러리">${svg('<rect x="2" y="2" width="20" height="20" rx="6"/><circle cx="8" cy="8" r="2"/><path d="m3 18 5-5 3 3 5-6 6 7"/>')}</a>
        </div>
        <select id="family" aria-label="교육 분야 바로가기"><option value="">교육 분야 바로가기</option>
          ${brands.map(([path, title]) => `<option value="/brand/${path}.asp">${title}</option>`).join('')}
        </select>
      </div>
    </div>
  </footer>`

export function setupLayout() {
  const head = $('header'),
    sitemap = $('.sitemap')
  let previous = scrollY
  function onScroll() {
    head.classList.toggle('white', scrollY > 200)
    if (Math.abs(previous - scrollY) > 4) {
      head.classList.toggle('hide', scrollY > 90 && scrollY > previous)
      previous = scrollY
    }
  }
  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
  $('.hamburger').onclick = () => sitemap.showModal()
  $('.map-top button').onclick = () => sitemap.close()
  const rows = document.querySelectorAll('.map-row button')
  rows.forEach(
    (button) =>
      (button.onclick = () => {
        if (innerWidth > 1280) {
          location.href = button.dataset.page
          return
        }
        rows.forEach((b) =>
          b.setAttribute('aria-expanded', b === button && b.getAttribute('aria-expanded') !== 'true'),
        )
      }),
  )
  $('#family').onchange = (e) => {
    if (e.target.value) location.assign(e.target.value)
    e.target.selectedIndex = 0
  }
}
