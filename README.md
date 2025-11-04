# 📝 BRAD'S TODO LIST

React + Vite로 구축된 할일 관리 애플리케이션입니다.

## 🚀 주요 기능

- ✅ 할일 추가, 수정, 삭제
- ⏰ 시작/종료 시간 설정
- 📊 원형 차트로 할일 시간 분포 시각화
- 🎨 현대적이고 반응형 UI
- 🔄 실시간 데이터 동기화

## 🛠️ 기술 스택

- **Frontend**: React 18 + Vite
- **UI**: CSS3 (그라데이션, 애니메이션)
- **차트**: Recharts
- **HTTP 클라이언트**: Axios
- **Backend**: Node.js + Express + MongoDB

## 📦 설치 및 실행

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경변수 설정

#### 로컬 백엔드 사용 (기본 설정)

`.env.local` 파일이 이미 생성되어 있습니다:

```bash
VITE_API_URL=http://localhost:5000/api
```

로컬 백엔드 서버를 실행하고 프론트엔드를 시작하세요.

#### 배포된 백엔드 사용

`.env.local` 파일을 삭제하거나 이름을 변경하세요:

```bash
# Windows
del .env.local

# Mac/Linux
rm .env.local
```

자동으로 배포된 백엔드(`https://vibe-coding-todo-backend.onrender.com`)를 사용합니다.

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:5173` 접속

### 4. 프로덕션 빌드

```bash
npm run build
npm run preview
```

## 🔧 환경변수 설정

자세한 환경변수 설정 방법은 [ENV_SETUP.md](./ENV_SETUP.md)를 참조하세요.

### 환경변수 파일

- `.env.local` - 로컬 개발용 (Git에서 무시됨)
- `.env.development` - 개발 모드용
- `.env.production` - 프로덕션 빌드용

### 사용 가능한 환경변수

| 변수명 | 설명 | 기본값 |
|--------|------|--------|
| `VITE_API_URL` | 백엔드 API 주소 | `https://vibe-coding-todo-backend.onrender.com/api` |

## 📝 사용 방법

### 할일 추가

1. 할일 제목 입력
2. 설명 입력 (선택사항)
3. 시작 시간 선택
4. 종료 시간 선택
5. "추가하기" 버튼 클릭

### 할일 수정

1. 할일 카드의 "수정" 버튼 클릭
2. 내용 수정
3. "저장" 버튼 클릭

### 할일 삭제

1. 할일 카드의 "삭제" 버튼 클릭
2. 확인 대화상자에서 확인

### 시간 분포 차트

- 시작/종료 시간이 설정된 할일들의 시간 분포를 원형 차트로 표시
- 마우스를 올리면 상세 정보 확인 가능

## 📂 프로젝트 구조

```
todo-react/
├── src/
│   ├── App.jsx          # 메인 애플리케이션 컴포넌트
│   ├── App.css          # 스타일시트
│   ├── main.jsx         # 진입점
│   └── index.css        # 전역 스타일
├── public/              # 정적 파일
├── .env.local          # 로컬 환경변수
├── .env.development    # 개발 환경변수
├── .env.production     # 프로덕션 환경변수
├── package.json        # 프로젝트 설정
└── vite.config.js      # Vite 설정
```

## 🔗 백엔드 API

### API 엔드포인트

- `GET /todos` - 할일 목록 조회
- `POST /todos` - 할일 추가
- `PUT /todos/:id` - 할일 수정
- `DELETE /todos/:id` - 할일 삭제

### 데이터 형식

```javascript
{
  _id: "string",
  title: "string",
  description: "string",
  startTime: "HH:MM",
  endTime: "HH:MM",
  createdAt: "Date"
}
```

## 🎨 스타일 특징

- 보라색 그라데이션 배경
- 부드러운 카드 애니메이션
- 반응형 디자인 (모바일 지원)
- 한글 폰트 (Noto Sans KR)

## 🐛 문제 해결

### 백엔드 500 Internal Server Error

백엔드 서버에서 500 에러가 발생하는 경우:
- **자세한 해결 방법**: [BACKEND_TROUBLESHOOTING.md](./BACKEND_TROUBLESHOOTING.md) 참조
- 프론트엔드에서 "🔄 다시 시도" 버튼 클릭
- MongoDB 연결 상태 확인
- Render.com 서비스 상태 확인

### 백엔드 연결 오류

1. 백엔드 서버가 실행 중인지 확인
2. `.env.local` 파일의 API URL 확인
3. CORS 설정 확인 (백엔드)
4. 개발 서버 재시작

### 차트가 표시되지 않는 경우

1. 할일에 시작/종료 시간이 설정되어 있는지 확인
2. 브라우저 콘솔에서 에러 확인
3. 페이지 새로고침

## 📄 라이센스

MIT

## 👤 작성자

BRAD

---

## React + Vite 템플릿 정보

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh
