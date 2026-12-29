import { siteName, brands, family, boards } from './data'
import { picture, card } from './layout'
import timeline from './history.json'

export const heroData = {
  introduce: [
    `${siteName}<br>Creating Talent`,
    'company1',
    '<strong>세상이 원하는 사람을 만들다</strong>각자의 재능을 발견하고 실무에서 자신 있게 펼칠 수 있도록<br>배움에서 취업까지 함께합니다.',
  ],
  global: ['Globalization of<br>Professional education', 'company3'],
  activity: ['Connecting People.<br>Creating Impact.', 'company2'],
  library: ['Connecting People.<br>Creating Impact.', 'hero4'],
  press: ['Our Stories<br>in the Media', 'company1'],
  exhibition: ['The Moment<br>You Reach the World', 'art6'],
  video: ['Stories Rooted<br>in People', 'hero3'],
  sustainable_01: ['Learning Starts<br>with Sharing', 'company4'],
  sustainable_02: ['Grow Today,<br>Lead Tomorrow', 'company3'],
  sustainable_03: ['Today’s learning,<br>Tomorrow’s impact', 'hero4'],
  sustainable_04: ['Slow Steps,<br>Lasting Change', 'company2'],
  index: [
    'People First<br>Future Connected',
    'company2',
    '교육의 내일을 함께 만드는 사람들.<br>우리와 함께 성장할 동료를 기다립니다.',
  ],
  life: [
    'Grow Together,<br>Learn Always',
    'company4',
    '사내 교육과 직무 개발, 새로운 분야에 도전할 기회.<br>동료와 함께 배우며 성장하는 일터를 만듭니다.',
  ],
  story: [
    'Stories That<br>Shape Us',
    'hero4',
    `서로 다른 길을 걸어온 사람들이 만나<br>${siteName}의 오늘을 만들어가는 이야기입니다.`,
  ],
  recruit: [
    'Find Your Fit,<br>Build the Future',
    'company1',
    '각 분야에서 활약하는 동료들과 함께<br>당신의 역량을 펼칠 자리를 찾아보세요.',
  ],
  information: [
    'Your First Step,<br>Our Shared Future',
    'company4',
    '서류 접수에서 최종 합격까지 채용 절차를 안내합니다.',
  ],
  faq: [
    'Your Career,<br>Our Commitment',
    'company2',
    '지원과 면접, 근무 환경에 대해 자주 묻는 질문을 모았습니다.',
  ],
}

const stories = {
  introduce: [
    [
      'People First,<br>Future Connected',
      '배움의 중심에는 사람이 있습니다',
      '무엇을 만들고 싶은지, 어떤 일을 하고 싶은지 묻는 것에서 교육을 시작합니다. 스스로 정한 목표에 맞춰 수업과 실습, 피드백을 이어갑니다.',
      'hero4',
    ],
    [
      '2006 — 2025',
      '한 곳의 교실에서 전국의 캠퍼스로',
      '강남의 컴퓨터아트학원에서 시작해 디자인과 게임, 뷰티, 요리 등 다양한 분야의 전문 교육으로 영역을 넓혔습니다.',
      'company4',
    ],
    [
      'Our Education',
      '현장에서 필요한 힘을 키웁니다',
      '전문가와 함께 실무 과제를 수행하며 결과물을 완성하고, 자신의 성장을 담은 포트폴리오로 새로운 도전을 준비합니다.',
      'hero3',
    ],
    [
      'Global Network',
      '세계와 이어지는 배움',
      '전시와 국제 경연, 해외 기관과의 협력을 통해 교육생의 활동 무대를 넓힙니다.',
      'news3',
    ],
  ],
  global: [
    [
      'Expanding Education Globally',
      '지역 산업과 교육을 연결합니다',
      '현지 기관 및 기업과 함께 산업의 수요를 조사하고 학생이 직무를 경험할 수 있는 수업을 설계합니다.',
      'news11',
    ],
    [
      'Global Partnership',
      '해외 교육 협력',
      '국가별 산업 환경과 학습자의 목표를 반영한 교육과정을 운영하고 현지 취업과 연계합니다.',
      'company2',
    ],
    [
      'Global Challenge',
      '국제 무대에서 만나는 동료들',
      '디자인과 요리 등 여러 분야의 국제 대회를 통해 전 세계 참가자들과 기술과 경험을 나눕니다.',
      'feature1',
    ],
  ],
  sustainable_01: [
    [
      'Learning for All',
      '배움과 나눔으로 여는 내일',
      '경제적인 어려움으로 직업 교육을 시작하기 힘든 청년이 첫 수업부터 취업 준비까지 꾸준히 배울 기회를 만듭니다.',
      'hero4',
    ],
    [
      'Sharing Skills',
      '교육나눔',
      '현업 전문가와 교육생이 이웃과 재능을 나누는 수업을 통해 자신이 익힌 기술을 지역사회에 돌려줍니다.',
      'art1',
    ],
  ],
  sustainable_02: [
    [
      'Promise for Tomorrow',
      '오늘의 수업에서 내일의 환경까지 생각합니다',
      '수업에 쓰이는 재료와 에너지의 쓰임을 살피고, 일상적인 실습 과정에서도 낭비를 줄이는 방법을 함께 찾습니다.',
      'brand1',
    ],
    [
      'Together',
      '사람과 환경을 위한 약속',
      '교실에서 실천한 습관을 직장과 가정으로 이어가는 방법을 찾아갑니다.',
      'art8',
    ],
  ],
  sustainable_03: [
    [
      'Change Begins',
      '작은 배움에서 시작되는 변화',
      '처음 손에 쥔 도구, 첫 번째 실습, 첫 고객과의 만남. 하나의 경험이 다음 도전에 필요한 자신감이 됩니다.',
      'hero2',
    ],
    [
      'Impact',
      '개인의 경험이 지역의 기회가 됩니다',
      '교육생이 직업인으로 성장하고 이웃의 멘토가 되기까지, 지역과 캠퍼스가 함께 참여합니다.',
      'news5',
    ],
  ],
  life: [
    [
      `${siteName} Benefits`,
      '배우고 싶은 분야에 도전하세요',
      '업무 밖의 관심사도 배움으로 이어질 수 있도록 계열 교육 브랜드의 수업과 가족 수강 혜택을 지원합니다.',
      'hero2',
    ],
    [
      'Life Support',
      '생활 안정을 위한 지원',
      '주거와 생활 안정을 위한 사내 대출 제도를 운영합니다. 대상과 적용 조건은 사내 안내를 통해 확인할 수 있습니다.',
      'company3',
    ],
    [
      'Refresh Club',
      '일과 쉼의 균형',
      '여가와 취미를 위한 제휴 혜택으로 일상에 재충전의 시간을 더합니다.',
      'art3',
    ],
  ],
}

export const brandGrid = () =>
  `<div class="grid">${brands.map(([path, title], i) => card({ image: 'brand' + (i + 1), title, href: '/brand/' + path + '.asp' })).join('')}</div>`
export function editorial(key) {
  return `<div class="editorial">
    ${stories[key]
      .map(
        ([heading, label, copy, image]) => `<section class="split">
      <div><h2>${heading}</h2><h3>${label}</h3><p>${copy}</p></div>
      <div class="cut">${picture(image)}</div>
    </section>`,
      )
      .join('')}
    ${key === 'introduce' ? `<section class="brand-list"><h2>${siteName} Brands</h2>${brandGrid()}</section>` : ''}
  </div>`
}

export function brandBody(brand) {
  const [path, label, , slogan, title, description, courses, , site] = brand
  const collection = {
    design: ['brand1', 'art2', 'news5'],
    game: ['art9', 'art6', 'hero3'],
    beauty: ['news4', 'art1', 'brand3'],
    ai: ['brand9', 'news5', 'company2'],
    cook: ['news12', 'feature1', 'news8'],
    airline: ['brand6', 'news3', 'news14'],
    entertainment: ['news15', 'news9', 'brand7'],
    pet: ['brand8', 'company4', 'hero4'],
    online: ['art2', 'hero4', 'hero3'],
  }
  return `<section class="brand-copy">
    <div><h2>${slogan}</h2><h3>${title}</h3><p>${description}</p></div>
    <div class="triptych">${collection[path].map((image) => `<div class="cut">${picture(image)}</div>`).join('')}</div>
    <h2>${label} 교육과정</h2><p>${courses}</p>
    <a class="academy" target="_blank" rel="noopener" href="https://${family[site][1]}/">${family[site][0]} <span>↗</span></a>
  </section>`
}

export function historyPage() {
  return `<section class="history-banner">${picture('company1', '', 'eager')}<div>
    <h1>2006</h1><p>한 사람의 성장을 응원하는 마음으로<br>첫 교실의 문을 열었습니다.</p>
    <h2>2025</h2><p>이제 더 많은 분야에서<br>새로운 시작을 함께합니다.</p>
  </div></section>
  <div class="timeline">${Object.entries(timeline)
    .reverse()
    .map(
      ([year, list]) => `
    <section><h2>${year}</h2><div>${list.map(([month, event]) => `<p><b>${month}</b>${event}</p>`).join('')}</div></section>`,
    )
    .join('')}</div>`
}

export function recruiting() {
  return `<div class="wrap hiring"><h2>Our Stories</h2>
    <div class="grid">${boards.story.slice(0, 3).map(card).join('')}</div>
    <h2>Now Hiring</h2>
    <div class="openings">${[`${siteName} 본사`, 'BLER', 'inKEG', ...family.slice(0, 10).map((row) => row[0])]
      .map(
        (name) => `
      <a href="/recruitment/recruit.asp?group=${encodeURIComponent(name)}">${name}<span>진행 중 공고 <b>0</b>건 ↗</span></a>`,
      )
      .join('')}</div></div>`
}
export const steps = `<section class="wrap steps">
  <ol>${['지원접수', '직무역량 인터뷰', '조직적합도 검증', '처우협의', '최종합격'].map((item, i) => `<li>0${i + 1}<br>${item}</li>`).join('')}</ol>
  <p>직무에 따라 전형이 추가될 수 있으며, 경력직 인터뷰에서는 포트폴리오 또는 사전 과제 발표를 요청할 수 있습니다.</p>
  <h2>Join ${siteName}</h2>
  <a class="btn cut" href="/recruitment/recruit.asp">채용공고</a> <a class="btn cut" href="/recruitment/faq.asp">FAQ</a>
</section>`
