import { siteName, menu, boards } from './data'
import { $, house, picture } from './layout'
import { brandBody, brandGrid, editorial, heroData, historyPage, recruiting, steps } from './sections'
import { article, boardPage, setupBoard, media, setupMedia } from './boards'

const [, folder, file = ''] = location.pathname.split('/')
const key = file.replace('.asp', '')
const section = menu.find((entry) => entry[1] === folder)
const base = key.replace(/_detail$/, '')
const entry = section?.[2].find((row) => row[0] === base)
const list = Object.hasOwn(boards, key) || ['faq', 'recruit'].includes(key)
const showcase = ['exhibition', 'video'].includes(key)

function hero() {
  const brand = folder === 'brand'
  const [title, image, copy] = brand ? ['BRAND :<br>' + entry[2], entry[7]] : heroData[key]
  return `<section class="subhero ${key} ${brand ? 'brand' : ''}">
    ${picture(image, '', 'eager')}
    <div><h1>${title}</h1>
      ${copy ? `<p>${copy}</p>` : `<div class="crumb"><a href="/" aria-label="홈">${house}</a> <span>›</span> ${section[0]} <span>›</span> ${entry[1]}</div>`}
    </div>
  </section>`
}

const policy = `<article class="wrap policy">
  <h1>개인정보 처리방침</h1>
  <h3>사이트 미리보기</h3><p>이 화면은 ${siteName}의 로컬 미리보기입니다. 제휴 문의는 입력 형식만 확인하며 서버로 전송하거나 저장하지 않습니다.</p>
  <h3>외부 서비스</h3><p>영상 재생 화면을 열면 YouTube에 연결됩니다. 패밀리사이트와 외부 링크에는 각 운영사의 정책이 적용됩니다.</p>
  <a href="https://koreaedugroup.com/company/privacy.asp" rel="noopener" target="_blank">참고 사이트 개인정보 처리방침 원문 ↗</a>
</article>`

function cooperation() {
  const pdf =
    '<a class="pdf" href="https://koreaedugroup.com/download/KEG_company_profile_2026.pdf" target="_blank" rel="noopener">회사소개서 PDF ↓</a>'
  const info = [
    [
      'Network',
      '전국 직영 교육 네트워크',
      '수도권과 전국 주요 도시의 캠퍼스를 연결해 교육 장소와 일정을 조율합니다.',
      'company3',
    ],
    [
      'Infrastructure',
      '직무별 실습 환경',
      '디지털 디자인 스튜디오, 조리 실습실, 뷰티 교육장 등 현장과 가까운 공간에서 수업을 진행합니다.',
      'feature1',
    ],
    [
      'Process',
      '교육 기획부터 성과 분석까지',
      '직무 분석과 과정 설계, 교육생 모집, 실습 운영, 결과 평가까지 하나의 계획에 따라 진행합니다.',
      'company2',
    ],
    [
      'Business',
      '공공기관과 기업에 맞춘 교육',
      '구직자를 위한 직무 훈련과 기업 재직자를 위한 맞춤 교육을 설계합니다.',
      'news14',
    ],
    [
      'Government',
      '산업 변화에 대비한 인재 양성',
      'K-디지털 트레이닝과 정부 지원 사업을 통해 기업의 과제를 수업에 반영합니다.',
      'brand4',
    ],
    [
      `Why ${siteName}`,
      '실무 프로젝트 중심의 수업',
      '현업 전문가가 프로젝트에 참여해 결과물의 완성도와 업무 적용 방법을 직접 피드백합니다.',
      'hero3',
    ],
    [
      'Partners',
      '함께하는 사업 파트너',
      '기관과 기업의 수요에 맞춰 교육 방식과 목표를 정하고 성과를 함께 점검합니다.',
      'news11',
    ],
  ]
  return `<div class="cooperation"><section class="subhero">
    ${picture('company1', '', 'eager')}<div>
    Education connects a brighter tomorrow
    <h1>교육을 넘어<br>산업의 미래를 만듭니다</h1>
    <p>기업과 공공기관에 필요한 직무를 분석하고<br>교육 기획부터 운영과 성과 관리까지 함께합니다.</p>
    <a href="#coop-inquiry">제휴 문의하기 →</a> ${pdf}
    <div class="crumb"><a href="/" aria-label="홈">${house}</a> › 대외협력 › 사업 파트너십</div>
    </div></section>
    <section class="wrap glance"><h2>${siteName} at a glance</h2>
      <div>${['20년+ 교육 운영', '8개 전문 분야', '63개 직영 캠퍼스', '100만+ 수강생', '2,000억+ 2025년 연매출'].map((stat) => `<p><b>${stat.split(' ')[0]}</b>${stat.slice(stat.indexOf(' '))}</p>`).join('')}</div>
    </section>
    <section class="wrap"><h2>산업별 전문 교육과정</h2>${brandGrid()}</section>
    <div class="editorial">${info.map(([title, label, text, image]) => `<section class="split"><div><h2>${title}</h2><h3>${label}</h3><p>${text}</p></div><div class="cut">${picture(image)}</div></section>`).join('')}</div>
    <section class="wrap" id="coop-inquiry"><div><h2>Partnership inquiry</h2><h3>교육 사업 제휴 문의</h3><p>01 문의 접수<br>02 교육 대상과 요구사항 협의<br>03 제안서와 운영 계획 전달</p>${pdf}</div>
      <form id="inquiry">
        <p>미리보기용 양식입니다. 입력 정보는 전송하거나 저장하지 않습니다.</p>
        ${['회사 · 기관명', '담당자명', '연락처', '이메일'].map((field, i) => `<label>${field} *<input required type="${['text', 'text', 'tel', 'email'][i]}"></label>`).join('')}
        <fieldset><legend>제휴분야 * (중복 선택 가능)</legend>
          ${['K-뉴딜 아카데미', 'K-디지털 트레이닝(KDT)', '기업맞춤형교육', '기타정부지원사업'].map((type) => `<label><input type="checkbox"> ${type}</label>`).join('')}
        </fieldset>
        <label>문의 내용 *<textarea rows="5" required placeholder="교육 대상, 인원, 희망 시기와 목적을 알려주세요."></textarea></label>
        <button class="btn">문의 내용 확인</button><output role="status"></output>
      </form>
    </section></div>`
}

export function page() {
  document.title = (entry?.[1] || section?.[0] || '홈') + ` | ${siteName}`
  if (key === 'privacy') return policy
  if (folder === 'cooperation') return cooperation()
  if (key === 'history') return historyPage()
  if (!entry && !(folder === 'recruitment' && key === 'index'))
    return '<section class="wrap empty">페이지를 찾을 수 없습니다. <a href="/">홈으로</a></section>'
  if (base !== key && Object.hasOwn(boards, base))
    return article(base, Number(new URLSearchParams(location.search).get('id')), folder)
  if (folder === 'brand') return hero() + brandBody(entry)
  if (showcase) return hero() + media(key)
  if (list) return hero() + boardPage(key)
  if (key === 'index') return hero() + recruiting()
  if (key === 'information') return hero() + steps
  return hero() + editorial(key)
}
export function setupPage() {
  if (list && $('.board')) setupBoard(key)
  if (showcase && $('.media')) setupMedia(key)
  const inquiry = $('#inquiry')
  if (inquiry)
    inquiry.onsubmit = (e) => {
      e.preventDefault()
      const valid = inquiry.querySelector('fieldset input:checked')
      inquiry.querySelector('output').textContent = valid
        ? '입력 확인을 마쳤습니다. 미리보기에서는 전송되지 않습니다.'
        : '제휴분야를 선택해 주세요.'
      if (!valid) inquiry.querySelector('fieldset input').focus()
    }
}
