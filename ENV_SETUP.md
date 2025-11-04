# 환경변수 설정 가이드

이 프로젝트는 환경변수를 통해 백엔드 API 주소를 설정할 수 있습니다.

## 환경변수 파일 종류

프로젝트에는 다음 환경변수 파일들이 있습니다:

### 1. `.env.local` (로컬 개발용)
- **용도**: 로컬 개발 환경에서 사용
- **우선순위**: 가장 높음 (다른 .env 파일보다 우선)
- **Git 추적**: ❌ (`.gitignore`에 포함됨)

```
VITE_API_URL=http://localhost:5000/api
```

### 2. `.env.development` (개발 모드)
- **용도**: `npm run dev` 실행 시 사용
- **Git 추적**: ✅

```
VITE_API_URL=http://localhost:5000/api
```

### 3. `.env.production` (프로덕션 모드)
- **용도**: `npm run build` 실행 시 사용
- **Git 추적**: ✅

```
VITE_API_URL=https://vibe-coding-todo-backend.onrender.com/api
```

## 사용 방법

### 로컬 백엔드 사용 (개발)

로컬에서 백엔드 서버를 실행하는 경우:

1. `.env.local` 파일이 이미 생성되어 있습니다
2. 개발 서버 실행:
   ```bash
   npm run dev
   ```
3. `http://localhost:5000/api`로 API 호출

### 배포된 백엔드 사용

배포된 백엔드를 사용하는 경우:

1. `.env.local` 파일 삭제 또는 이름 변경:
   ```bash
   # Windows
   del .env.local
   
   # Mac/Linux
   rm .env.local
   ```

2. 개발 서버 실행:
   ```bash
   npm run dev
   ```
3. `https://vibe-coding-todo-backend.onrender.com/api`로 API 호출

### 프로덕션 빌드

배포를 위한 빌드:

```bash
npm run build
```

이 경우 `.env.production` 파일의 설정이 사용됩니다.

## 환경변수 우선순위

Vite는 다음 순서로 환경변수를 로드합니다 (높은 것이 우선):

1. `.env.local` (항상 로드, git에서 무시됨)
2. `.env.[mode].local` (예: `.env.development.local`)
3. `.env.[mode]` (예: `.env.development`)
4. `.env`

## 커스텀 백엔드 주소 사용

다른 백엔드 주소를 사용하려면:

1. `.env.local` 파일 수정:
   ```
   VITE_API_URL=https://your-custom-backend.com/api
   ```

2. 개발 서버 재시작

## 주의사항

⚠️ **중요**: 
- 환경변수는 빌드 시점에 코드에 포함됩니다
- 환경변수 변경 후 개발 서버를 재시작해야 합니다
- Vite에서는 `VITE_` 접두사가 붙은 환경변수만 클라이언트에 노출됩니다
- API 키 같은 민감한 정보는 `.env.local`에 저장하세요 (Git에 포함되지 않음)

## 현재 설정 확인

App.jsx에서 다음과 같이 설정되어 있습니다:

```javascript
const API_URL = import.meta.env.VITE_API_URL || 'https://vibe-coding-todo-backend.onrender.com/api';
```

환경변수가 없으면 기본적으로 배포된 백엔드 주소를 사용합니다.

