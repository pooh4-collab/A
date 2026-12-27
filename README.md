# AI Infra & Semiconductor Weekly

임원 주간보고(Executive Briefing)용 **AI 인프라·반도체 주간 리포트** 정적 웹사이트입니다.
밝은 라이트모드, 반응형(모바일/태블릿/데스크톱), 인쇄·PDF 저장에 최적화되어 있습니다.

- **라이브 주소**: https://pooh4-collab.github.io/A/
- **저장소**: https://github.com/pooh4-collab/A
- **발행 주기**: 매주 월요일 08:00 KST (누적 아카이브)
- **데이터 원천**: 삼성 이영진 글로벌 AI/SW(`Samsung_Global_AI_SW`) · 루팡(`bornlupin`) 공개 텔레그램 채널 및 각 항목에 표기한 1차·외부 출처

## 최신 호 (2026-12-28)

- 발행일: 2026-12-28 (월)
- 조사 기간: 2026-12-21 00:00 ~ 2026-12-28 08:05 KST
- 제목: 「AI 인프라 자금조달의 균열과 메모리 실수요 — 2027년 1분기, 누가 위험을 지는가」
- 원본 리포트: `reports/ai-infra-semi-weekly-20261228.md`

## 페이지 구성

| 경로 | 설명 |
|---|---|
| `index.html` | 최신 호 전체 화면 (매주 새 호로 덮어쓰기) |
| `issues/2026-12-28.html` | 2026-12-28 호 영구 아카이브 사본 |
| `issues/index.json` | 회차 메타데이터 배열 (`date`, `title`, `period`, `path`) |
| `assets/style.css` | 라이트모드 스타일, 반응형, `@media print` |
| `assets/app.js` | 회차 아카이브 드롭다운, 정보 성격 필터, 복사 버튼, 목차 스크롤스파이 |
| `.nojekyll` | GitHub Pages Jekyll 처리 방지 |

### 주요 기능

- **상단 고정 헤더**: 사이트명, 호 날짜·조사 기간, 회차 아카이브 드롭다운(`issues/index.json` 연동), 인쇄/PDF 버튼
- **KPI 하이라이트 카드 4개**: 반도체 수출 `$39.3B (+237.3%)` · OpenAI 2027 컴퓨팅 `≥$90B` · 마이크론 RPO `$172B` · 엔비디아 보증 `$105B (조건부)`
- **Quick Nav**: 00 요약 → 01 채널 범위 → 02 뉴스 10건 → 03 투자 테마 → 04 품목별 영향 → 05 모니터링 → 06 부록
- **복사 버튼**: 제목 후보 3개, 핵심 보고 문안 5줄(개별·전체 복사)
- **정보 성격 필터**: `[공식 확인]` `[언론 보도]` `[채널 의견]` `[미확인 루머]` `[자체 추정]` (`?tag=official` 등 URL 파라미터 지원)
- **부록 `<details>`**: 단신 22건 접기/펼치기 (인쇄 시 자동 펼침)

## 새 호 추가 방법 (매주 월요일)

1. `reports/`의 새 마크다운 리포트를 바탕으로 새 호 HTML을 만든다.
   - 기존 `issues/2026-12-28.html`의 본문(`<main>` 아래)을 템플릿으로 사용하고,
     상대경로 접두사(`../assets/`, `../index.html`)와 `data-page="archive"`를 유지한다.
2. `issues/YYYY-MM-DD.html`로 저장한다.
3. `issues/index.json` 배열 맨 앞에 새 회차 항목을 추가한다.
   ```json
   {"date":"YYYY-MM-DD","title":"...","period":"YYYY-MM-DD ~ YYYY-MM-DD","path":"issues/YYYY-MM-DD.html"}
   ```
4. 새 호 본문을 `index.html`에 반영한다. (`index.html`은 `base=""`, `data-page="index"`, 자산 경로 `assets/...`)
   - `body`, `issues/index.json`을 불러오면 아카이브 드롭다운이 자동으로 늘어난다.
   - 헤더의 이슈 칩(`2026-12-28 · 조사 12-21 ~ 12-28`), `<title>`, `data-date`, 아카이브 버튼 링크, KPI 카드도 새 호 값으로 바꾼다.
5. 커밋·푸시하면 GitHub Pages(`main` 브랜치 루트)가 자동 배포한다.

## 로컬 미리보기

```bash
cd sites/A
python3 -m http.server 8000
# http://localhost:8000/
```
