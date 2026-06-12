# CMP Experimental Operating Platform v4.2

## 로컬 실행
```bash
npm install
npm run dev
```
접속: http://localhost:5173

## 외부 배포용 빌드
```bash
npm run build
```
생성된 `dist` 폴더를 Vercel, Netlify, AWS S3/CloudFront, Nginx 서버에 배포합니다.

## Docker 실행
```bash
docker build -t cmp-platform-v42 .
docker run -p 80:80 cmp-platform-v42
```

## v4.2 변경점
- 화면 상단 v4.2 표기
- Cloud Ready 구조 반영
- npm run dev 기본 host 0.0.0.0 적용
- Prediction 입력/Run 추가 기능
- Materials DB 기본값
- JSON Export 기능
- Dockerfile/Nginx 설정 포함
