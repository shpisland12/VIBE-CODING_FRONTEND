# 🔧 백엔드 500 Internal Server Error 해결 가이드

## 문제 상황
프론트엔드에서 `https://vibe-coding-todo-backend.onrender.com/api/todos`에 요청 시 500 에러 발생

## 가능한 원인 및 해결 방법

### 1. MongoDB 연결 실패 (가장 흔한 원인)

#### 확인 방법
백엔드 로그를 확인하세요:
```
MongoDB 연결 실패: MongooseServerSelectionError
```

#### 해결 방법
1. **MongoDB Atlas 확인**
   - MongoDB Atlas에 로그인
   - 클러스터가 실행 중인지 확인
   - IP 화이트리스트 설정 확인 (0.0.0.0/0 허용 권장)

2. **환경변수 확인**
   백엔드 서버의 환경변수에 MongoDB URI가 올바르게 설정되어 있는지 확인:
   ```bash
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/todo-app
   ```

3. **MongoDB 연결 문자열 확인**
   - 사용자명과 비밀번호가 올바른지
   - 특수문자가 URL 인코딩되어 있는지
   - 데이터베이스 이름이 올바른지

### 2. 백엔드 라우터 경로 문제

#### 확인 방법
백엔드 `index.js` 파일 확인:
```javascript
app.use('/api/todos', todoRoutes);
```

#### 해결 방법
백엔드 코드에서 라우터 경로가 다음과 같이 설정되어 있는지 확인:

**index.js**
```javascript
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const todoRoutes = require('./routes/todoRoutes');

const app = express();

// CORS 설정
app.use(cors());
app.use(express.json());

// MongoDB 연결
const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/todo-app';
mongoose
  .connect(mongoURI)
  .then(() => console.log('MongoDB 연결 성공'))
  .catch((err) => console.error('MongoDB 연결 실패:', err));

// 라우터 설정 - 이 부분이 중요!
app.use('/api/todos', todoRoutes);

app.listen(process.env.PORT || 5000);
```

### 3. Todo 모델 스키마 문제

#### 확인 방법
백엔드에 `models/Todo.js` 파일이 있는지 확인

#### 해결 방법
Todo 모델이 올바르게 정의되어 있는지 확인:

**models/Todo.js**
```javascript
const mongoose = require('mongoose');

const todoSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    default: '',
  },
  startTime: {
    type: String,
  },
  endTime: {
    type: String,
  },
  // 이전 버전 호환성
  estimatedTime: {
    type: Number,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});

module.exports = mongoose.model('Todo', todoSchema);
```

### 4. Render.com 배포 설정 문제

#### 확인 방법
Render.com 대시보드에서:
1. 서비스 상태 확인
2. 로그 확인
3. 환경변수 확인

#### 해결 방법

1. **환경변수 설정**
   - Render.com 대시보드 → 해당 서비스 → Environment
   - 다음 환경변수 추가:
     ```
     MONGODB_URI=mongodb+srv://...
     PORT=5000
     NODE_ENV=production
     ```

2. **서비스 재배포**
   - Manual Deploy → Deploy latest commit 클릭

3. **로그 확인**
   - Logs 탭에서 에러 메시지 확인
   - MongoDB 연결 상태 확인

### 5. CORS 설정 문제

#### 확인 방법
브라우저 콘솔에서 CORS 관련 에러 메시지 확인

#### 해결 방법
백엔드에 CORS 설정 추가:

```javascript
const cors = require('cors');

// 모든 도메인 허용
app.use(cors());

// 또는 특정 도메인만 허용
app.use(cors({
  origin: ['http://localhost:5173', 'https://your-frontend-domain.com'],
  credentials: true,
}));
```

## 빠른 체크리스트

백엔드 서버를 확인할 때 다음 사항들을 체크하세요:

- [ ] MongoDB Atlas 클러스터가 실행 중인가?
- [ ] MongoDB 연결 문자열이 올바른가?
- [ ] IP 화이트리스트가 설정되어 있는가?
- [ ] 백엔드 환경변수가 설정되어 있는가?
- [ ] 라우터 경로가 `/api/todos`로 설정되어 있는가?
- [ ] Todo 모델이 올바르게 정의되어 있는가?
- [ ] CORS가 활성화되어 있는가?
- [ ] Render.com 서비스가 실행 중인가?
- [ ] 백엔드 로그에 에러 메시지가 있는가?

## 테스트 방법

### 1. 백엔드 API 직접 테스트

브라우저나 Postman에서 직접 요청:
```
GET https://vibe-coding-todo-backend.onrender.com/api/todos
```

예상 응답:
- 성공: `200 OK` + JSON 배열
- 실패: `500 Internal Server Error` + 에러 메시지

### 2. 헬스 체크 엔드포인트 추가

백엔드에 헬스 체크 엔드포인트 추가 (권장):

```javascript
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    mongodb: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
    timestamp: new Date(),
  });
});
```

테스트:
```
GET https://vibe-coding-todo-backend.onrender.com/health
```

## 추가 도움말

### MongoDB Atlas 무료 티어 제한
- M0 (무료) 클러스터는 512MB 저장 공간 제한
- 일정 시간 비활성 시 일시 중지될 수 있음
- 첫 요청 시 응답이 느릴 수 있음 (콜드 스타트)

### Render.com 무료 티어 제한
- 15분 비활성 시 서비스 일시 중지
- 다음 요청 시 자동으로 재시작 (30초~1분 소요)
- 첫 요청은 실패할 수 있으므로 재시도 필요

## 문제가 계속되는 경우

1. **백엔드 로그 확인**
   ```
   Render.com → 서비스 선택 → Logs
   ```

2. **MongoDB 로그 확인**
   ```
   MongoDB Atlas → Clusters → Monitoring
   ```

3. **로컬에서 테스트**
   ```bash
   # 백엔드 로컬 실행
   cd backend
   npm install
   npm start
   
   # 프론트엔드에서 로컬 백엔드 사용
   # .env.local 파일 생성
   VITE_API_URL=http://localhost:5000/api
   ```

## 해결되었는지 확인

프론트엔드에서 "🔄 다시 시도" 버튼을 클릭하거나 페이지를 새로고침하여 확인하세요.

성공하면:
- ✅ 에러 메시지 사라짐
- ✅ 할일 목록 표시
- ✅ 차트 표시 (시간이 설정된 할일이 있는 경우)

