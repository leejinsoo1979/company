# NEXT : KOREA 교육그룹 웹사이트

NEXT : KOREA의 기업 소개, 교육 분야, 미디어룸, 대외협력과 채용 정보를 제공하는 Vite 프로젝트입니다.

## 실행

Node.js 22.12 이상에서 `npm ci` 후 `npm run dev`를 실행합니다. 터미널에 표시되는 주소로 접속하세요. 빌드 명령은 `npm run build`이고, `npm run preview`로 결과물을 확인할 수 있습니다.

## 로고

- `public/brand/next-korea.svg`는 검정 단색 로고입니다. 어두운 배경에서는 흰색 로고 `next-korea-white.svg`를 사용합니다.
- `next-korea-cube.svg`와 `next-korea-cube-white.svg`는 왼쪽의 N, 윗면의 E, 오른쪽의 X가 하나의 큐브를 이루는 엠블럼입니다. 네 파일 모두 투명 배경 PNG도 제공합니다.
- `public/mark.svg`는 브라우저의 밝은 테마와 어두운 테마에 맞춰 흑백이 전환되는 파비콘입니다. 사이트 표시 이름은 `src/data.js`의 `siteName`과 `index.html`의 제목에 있습니다.

## 수정 위치

- `src/data.js`에서 메뉴, 교육 분야, 기사 데이터를 수정합니다. 교육 분야는 하단 바로가기와 채용 분류에도 연동됩니다.
- `src/history.json`에는 확인된 연혁을 연도별로 입력합니다. 각 연도의 값은 월과 사건을 묶은 배열의 목록입니다. 비어 있으면 등록 전 안내가 표시됩니다.
- `src/home.js`와 `src/home.css`는 메인 화면과 슬라이드, 스크롤에 따른 사진 이동을 담당합니다.
- `src/layout.js`와 `src/site.css`에서 공통 헤더와 푸터를 변경합니다.
- `src/pages.js`, `src/sections.js`, `src/boards.js`, `src/pages.css`에서 하위 페이지와 검색, 전시 및 영상 뷰어를 관리합니다.
- `public/images`에 생성한 WebP 이미지 66장이 있습니다. 메인 배너는 빌딩 사진(`glass-towers.webp`)으로 시작하며 순서는 `src/home.js`의 `heroSlides`에서 조정합니다. 각 게시물의 대표 이미지와 본문 사진은 `src/data.js`의 `image`와 `detailImage`로 구분합니다.

## 운영 전 확인할 사항

- 브라우저에서 `.asp` 경로를 해석하므로 별도의 ASP 서버가 필요하지 않습니다. Vercel에서는 루트의 `vercel.json`이 `.asp` 요청에 `/index.html`을 제공합니다. 배포 후 `/brand/game.asp`와 `/mediaroom/library_detail.asp?id=57`의 직접 접속 및 새로고침을 확인하세요.
- 게시글과 하위 페이지는 예시 콘텐츠입니다. 채용공고와 연혁은 아직 등록되지 않았습니다. 헤더의 문의 버튼은 제휴 양식으로 이동하며 브라우저에서 입력만 검사합니다.
- `public/videos`의 MP4 여섯 편은 사이트 이미지와 자막을 사용한 무음 슬라이드 영상입니다. 영상 목록은 `src/boards.js`에서 관리합니다. 푸터 아이콘은 내부 영상콘텐츠와 이미지 라이브러리로 이동합니다.
- 한글은 Pretendard, 영문 제목은 Outfit을 로컬에서 불러옵니다. 배포용 파일의 글꼴 및 Swiper 라이선스는 `public/licenses`에 포함되어 있습니다.
- 실제 게시 전에 조직명, 연락처, 정책, 기사 내용과 이미지, 외부 링크를 확인하세요. 현재 검색 색인을 막는 메타 태그가 설정되어 있습니다.
