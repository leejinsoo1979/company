import { siteName, boards, categories } from './data'
import { $, picture, card } from './layout'

const questions = [
  [
    '어떤 동료를 찾고 있나요?',
    '학습자의 입장에서 고민하고 동료와 함께 수업과 서비스를 개선할 수 있는 분을 기다립니다.',
  ],
  [
    '다른 계열사나 직무로 이동할 수 있나요?',
    '조직의 채용 수요와 개인의 경험을 고려해 사내 공모나 면담을 통해 이동을 검토합니다.',
  ],
  [
    '강사 지원 시 어떤 역량을 보여주면 좋을까요?',
    '실무 프로젝트 경험, 학습자와의 소통 방식, 교육과정 설계 사례를 중심으로 준비해 주세요.',
  ],
  [
    '이전에 지원했던 직무에 다시 지원할 수 있나요?',
    '동일 직무는 일반적으로 6개월 후에 다시 지원할 수 있습니다. 공고에 별도 안내가 있는지 확인해 주세요.',
  ],
  [
    '여러 공고에 동시 지원할 수 있나요?',
    '공고별로 중복 지원 조건이 다를 수 있습니다. 지원하려는 직무의 공고문을 먼저 확인해 주세요.',
  ],
  [
    '채용 결과는 어떻게 확인하나요?',
    '지원 시 남긴 연락처로 전형 결과를 안내합니다. 이메일과 문자 메시지를 확인해 주세요.',
  ],
]
const options = (items) => items.map((item) => `<option>${item}</option>`).join('')
export function boardPage(key) {
  const jobs = key === 'recruit',
    faq = key === 'faq'
  return `<section class="wrap board">
    <form class="search">
      ${faq ? '' : `<select aria-label="그룹사"><option value="">${jobs ? '그룹사 선택' : '전체'}</option>${options(categories)}</select>`}
      ${jobs ? `<select aria-label="직무"><option value="">직무 선택</option>${options(['교육부', '운영부', '인사', '회계'])}</select>` : ''}
      <label><input type="search" placeholder="검색어를 입력해주세요." aria-label="검색어"><button aria-label="검색"></button></label>
    </form>
    ${jobs ? `<div class="tabs">${['전체', '신입/인턴', '경력', '계약직'].map((label) => `<button>${label}</button>`).join('')}</div>` : ''}
    <div class="${jobs || faq ? 'list' : 'grid'}" id="results" aria-live="polite"></div>
    <button class="more" aria-label="더보기" hidden>＋</button>
  </section>`
}
export function setupBoard(key) {
  const form = $('.search'),
    results = $('#results'),
    more = $('.more')
  const group = form.querySelector('select'),
    input = form.querySelector('input')
  let count = 6,
    tab = '전체'
  function show() {
    const query = input.value.trim().toLowerCase()
    const matches = (str) => str.toLowerCase().includes(query)
    let items = []
    if (key === 'faq') {
      items = questions
        .filter((row) => matches(row.join(' ')))
        .map(([q, a]) => `<details name="faq"><summary>Q. ${q}</summary><p>A. ${a}</p></details>`)
    } else if (key !== 'recruit') {
      items = boards[key]
        .filter((item) => (!group.value || group.value === item.category) && matches(item.title))
        .map(card)
    }
    more.hidden = items.length <= count
    results.innerHTML =
      items.slice(0, count).join('') ||
      `<p class="empty">${key === 'recruit' ? `${tab} 분류에 진행 중인 채용공고가 없습니다.` : '검색 결과가 없습니다.'}</p>`
  }
  if (key === 'recruit') {
    const name = new URLSearchParams(location.search).get('group') || ''
    const match =
      categories.find((cat) => name.includes(cat)) ||
      (['BLER', 'inKEG'].includes(name) ? (name === 'BLER' ? '블러' : '인케이지') : '')
    group.value = match
    document.querySelectorAll('.tabs button').forEach((b, i) => {
      b.setAttribute('aria-pressed', i === 0)
      b.onclick = () => {
        $('.tabs [aria-pressed=true]').setAttribute('aria-pressed', false)
        b.setAttribute('aria-pressed', true)
        tab = b.innerText
        show()
      }
    })
  }
  form.onsubmit = (e) => {
    e.preventDefault()
    count = 6
    show()
  }
  form.onchange = () => {
    count = 6
    show()
  }
  input.onsearch = () => {
    count = 6
    show()
  }
  more.onclick = () => {
    count += 6
    show()
  }
  show()
}

export function article(key, id, folder) {
  const list = boards[key]
  const index = list.findIndex((row) => row.id === id)
  if (index === -1)
    return '<div class="wrap empty">게시물을 찾을 수 없습니다. <a href="/">홈으로</a></div>'
  const item = list[index]
  document.title = item.title + ` | ${siteName}`
  return `<article class="article">
    <div class="subhero">${picture(item.image, '', 'eager')}
      <div><span>${item.category}${item.date ? ' &nbsp; ' + item.date : ''}</span><h1>${item.title}</h1></div>
    </div>
    <div class="body-copy"><p>${item.body}</p>
      ${picture(item.image, item.title)}
      <small>이 페이지의 이미지는 이해를 돕기 위해 AI로 생성했습니다.</small>
      <div class="post-links">
        ${index > 0 ? `<a href="${list[index - 1].href}">← 이전 글</a>` : '<span></span>'}
        <a href="/${folder}/${key}.asp">목록</a>
        ${index < list.length - 1 ? `<a href="${list[index + 1].href}">다음 글 →</a>` : '<span></span>'}
      </div>
    </div>
  </article>`
}

const videos = [
  ['news6', '미국 월드챔피언십 결과 발표', 'EPSiWHzD-kc'],
  ['brand2', '게임잼 2화 · 사흘 만에 완성한 게임', 'NLz8l8QtqMc'],
  ['art2', '게임잼 1화 · 팀을 만나다', 'W7TcjLAFwok'],
  ['news10', '올댓뷰티아카데미 학생들의 섬세한 손길', 'PK7TBAHmSnw'],
  ['feature1', '부산마리나셰프챌린지 현장', 'JKGhaL-RQR0'],
  ['news3', '세계 대회에서 만난 친구들', '_5Qw92naYpg'],
]
const works = [
  '호랑이와 모란',
  '미래의 얼굴',
  '구름 위의 도시',
  '바다가 기억하는 것',
  '작은 지구',
  '노을이 머무는 언덕',
].map((title, i) => ['art' + (i + 4), title])
export function media(key) {
  const isVideo = key === 'video'
  return `<section class="wrap media ${key}"><div class="grid">
    ${(isVideo ? videos : works)
      .map(
        ([image, title], i) => `<button class="card" data-index="${i}">
      <div class="cut">${picture(image)}</div><h3>${title}</h3>
    </button>`,
      )
      .join('')}
    </div>
    ${isVideo ? '<a class="all-videos" href="https://www.youtube.com/@koreaedugrouptv/videos" target="_blank" rel="noopener">더보기 ↗</a>' : ''}
    <dialog class="viewer"><button aria-label="닫기">×</button><div></div></dialog>
  </section>`
}
export function setupMedia(key) {
  const dialog = $('.viewer')
  document.querySelectorAll('.media .card').forEach(
    (el) =>
      (el.onclick = () => {
        const [image, title, video] = (key === 'video' ? videos : works)[el.dataset.index]
        dialog.querySelector('div').innerHTML =
          `${video ? `<iframe title="${title}" allowfullscreen src="https://www.youtube-nocookie.com/embed/${video}"></iframe>` : picture(image, title, 'eager')}<h3>${title}</h3>${video ? `<a href="https://www.youtube.com/watch?v=${video}" target="_blank" rel="noopener">YouTube에서 보기 ↗</a>` : ''}`
        dialog.showModal()
      }),
  )
  dialog.querySelector('button').onclick = () => dialog.close()
  dialog.onclose = () => {
    dialog.querySelector('div').replaceChildren()
  }
  dialog.onclick = (e) => {
    if (e.target === dialog) dialog.close()
  }
}
