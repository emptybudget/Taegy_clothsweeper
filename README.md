# TAEGY 옷입히기

레트로 픽셀아트 옷입히기 게임. React + 인라인 SVG, 빌드 과정 없음.

## 실행
`index.html`을 정적 호스팅에 올리거나 로컬에서 열기. 모든 JSX는 브라우저 Babel로 트랜스파일됩니다.

```bash
# 로컬 미리보기 (Python)
python3 -m http.server 8000
# → http://localhost:8000
```

## 배포 (Vercel)
1. GitHub에 푸시
2. Vercel → Add New Project → repo 선택
3. Framework: **Other** (자동 감지), Build Command 비움
4. Deploy

## 구조
```
index.html        ← 진입점
src/
  pixel.jsx       픽셀 렌더 헬퍼
  character.jsx   캐릭터 (몸 + 팔 분리 레이어)
  items.jsx       72개 아이템 (TOP/BTM/SHO/OUT/HAT/ACC)
  scenes.jsx      7개 배경
  app.jsx         메인 앱
  styles.css
```

## 키보드
- **R** 랜덤 코디
- **N** 전부 벗기기
- **S** 스크린샷
