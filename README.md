# NEXT : KOREA 교육그룹 웹사이트

[참고 사이트](https://koreaedugroup.com/)의 공개 메뉴와 화면 구조를 구현한 Vite 프로젝트입니다. 사진과 전시 이미지는 새로 생성했습니다.

## 실행

Node.js 22.12 이상에서 `npm ci` 후 `npm run dev`를 실행합니다. 터미널에 표시되는 주소로 접속하세요. 빌드 명령은 `npm run build`이고, `npm run preview`로 결과물을 확인할 수 있습니다.

## 로고

- `public/brand/next-korea.svg`는 검정 단색 로고입니다. 어두운 배경에서는 흰색 로고 `next-korea-white.svg`를 사용합니다.
- `next-korea-cube.svg`와 `next-korea-cube-white.svg`는 왼쪽의 N, 윗면의 E, 오른쪽의 X와 T가 하나의 큐브를 이루는 엠블럼입니다. 네 파일 모두 투명 배경 PNG도 제공합니다.
- `public/mark.svg`는 브라우저의 밝은 테마와 어두운 테마에 맞춰 흑백이 전환되는 파비콘입니다. 사이트 표시 이름은 `src/data.js`의 `siteName`과 `index.html`의 제목에 있습니다.

## 수정 위치

- `src/data.js`에서 메뉴, 브랜드, 패밀리사이트, 기사 데이터를 수정합니다.
- `src/history.json`은 참고 사이트가 공개한 연혁의 날짜 및 행사 정보입니다.
- `src/home.js`와 `src/home.css`는 메인 화면과 슬라이드, 스크롤에 따른 사진 이동을 담당합니다.
- `src/layout.js`와 `src/site.css`에서 공통 헤더와 푸터를 변경합니다.
- `src/pages.js`, `src/sections.js`, `src/boards.js`, `src/pages.css`에서 하위 페이지와 검색, 전시 및 영상 뷰어를 관리합니다.
- `public/images`에 생성한 WebP 이미지 44장이 있습니다. 메인 배너는 hero1부터 hero5까지, 교육 분야 사진은 brand1부터 brand9까지입니다.

## 운영 전 확인할 사항

- 기존 링크 형식인 `.asp` 경로를 브라우저에서 해석합니다. 별도의 ASP 서버는 필요하지 않습니다. 정적 호스팅 시 파일이 없는 페이지 경로를 `/index.html`로 다시 쓰도록 설정합니다.
- 게시글과 하위 페이지 내용은 예시 또는 요약본입니다. 원본의 내부 게시판, 채용 시스템, 문의 서버와 동기화하지 않습니다. 채용공고는 등록된 데이터가 없는 상태이며 제휴 양식은 브라우저에서 입력만 검사합니다.
- 브랜드와 메인 화면의 배경 영상 영역에 생성 사진을 사용합니다. 영상콘텐츠 메뉴는 선택 시 외부 YouTube 플레이어를 엽니다. 패밀리사이트, 메일 주소, 소셜 링크, 소개서 PDF는 원본에서 연결한 외부 주소입니다.
- 한글은 Pretendard, 영문 제목은 Outfit을 로컬에서 불러옵니다. 배포용 파일의 글꼴 및 Swiper 라이선스는 `public/licenses`에 포함되어 있습니다.
- 실제 게시 전에 조직명, 연락처, 정책, 기사 내용과 이미지, 외부 링크를 확인하세요. 현재 검색 색인을 막는 메타 태그가 설정되어 있습니다.
