import { useState, useEffect } from 'react'
import axios from 'axios'
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts'
import './App.css'

// 환경변수 또는 배포된 백엔드 주소 사용
const API_URL = import.meta.env.VITE_API_URL || 'https://vibe-coding-todo-backend.onrender.com/api';

const COLORS = ['#667eea', '#764ba2', '#f093fb', '#4facfe', '#43e97b'];

function App() {
  const [todos, setTodos] = useState([]);
  const [newTitle, setNewTitle] = useState('');
  const [newDescription, setNewDescription] = useState('');
  const [newStartTime, setNewStartTime] = useState('');
  const [newEndTime, setNewEndTime] = useState('');
  const [editingId, setEditingId] = useState(null);
  const [editTitle, setEditTitle] = useState('');
  const [editDescription, setEditDescription] = useState('');
  const [editStartTime, setEditStartTime] = useState('');
  const [editEndTime, setEditEndTime] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  // 할일 목록 불러오기
  useEffect(() => {
    fetchTodos();
  }, []);

  const fetchTodos = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await axios.get(`${API_URL}/todos`);
      setTodos(response.data);
    } catch (err) {
      console.error('Error fetching todos:', err);
      
      // 에러 타입에 따른 메시지 설정
      if (err.response) {
        // 서버가 응답했지만 에러 상태 코드
        if (err.response.status === 500) {
          setError('백엔드 서버에 문제가 발생했습니다. 잠시 후 다시 시도해주세요.');
        } else if (err.response.status === 404) {
          setError('API 경로를 찾을 수 없습니다. 백엔드 설정을 확인해주세요.');
        } else {
          setError(`서버 오류: ${err.response.status} - ${err.response.data?.error || err.message}`);
        }
      } else if (err.request) {
        // 요청이 전송되었지만 응답을 받지 못함
        setError('백엔드 서버에 연결할 수 없습니다. 네트워크를 확인해주세요.');
      } else {
        // 요청 설정 중 에러 발생
        setError('요청 처리 중 오류가 발생했습니다.');
      }
    } finally {
      setLoading(false);
    }
  };

  // 할일 추가
  const handleAddTodo = async (e) => {
    e.preventDefault();
    if (!newTitle.trim()) {
      alert('할일 제목을 입력해주세요.');
      return;
    }

    try {
      setError('');
      const response = await axios.post(`${API_URL}/todos`, {
        title: newTitle,
        description: newDescription,
        startTime: newStartTime,
        endTime: newEndTime,
      });
      setTodos([response.data, ...todos]);
      setNewTitle('');
      setNewDescription('');
      setNewStartTime('');
      setNewEndTime('');
    } catch (err) {
      setError('할일 추가에 실패했습니다.');
      console.error('Error adding todo:', err);
    }
  };

  // 할일 수정 모드 진입
  const handleEditMode = (todo) => {
    setEditingId(todo._id);
    setEditTitle(todo.title);
    setEditDescription(todo.description || '');
    setEditStartTime(todo.startTime || '');
    setEditEndTime(todo.endTime || '');
  };

  // 할일 수정
  const handleUpdateTodo = async (id) => {
    if (!editTitle.trim()) {
      alert('할일 제목을 입력해주세요.');
      return;
    }

    try {
      setError('');
      const response = await axios.put(`${API_URL}/todos/${id}`, {
        title: editTitle,
        description: editDescription,
        startTime: editStartTime,
        endTime: editEndTime,
      });
      setTodos(todos.map(todo => todo._id === id ? response.data : todo));
      setEditingId(null);
      setEditTitle('');
      setEditDescription('');
      setEditStartTime('');
      setEditEndTime('');
    } catch (err) {
      setError('할일 수정에 실패했습니다.');
      console.error('Error updating todo:', err);
    }
  };

  // 할일 수정 취소
  const handleCancelEdit = () => {
    setEditingId(null);
    setEditTitle('');
    setEditDescription('');
    setEditStartTime('');
    setEditEndTime('');
  };

  // 시간 차이 계산 (시간 단위)
  const calculateTimeDiff = (startTime, endTime) => {
    if (!startTime || !endTime) return 0;
    const [startHour, startMin] = startTime.split(':').map(Number);
    const [endHour, endMin] = endTime.split(':').map(Number);
    const startInMin = startHour * 60 + startMin;
    const endInMin = endHour * 60 + endMin;
    return (endInMin - startInMin) / 60; // 시간 단위로 반환
  };

  // 차트 데이터 생성
  const getChartData = () => {
    if (todos.length === 0) return [];
    
    return todos
      .map(todo => {
        // 새 형식: startTime과 endTime 사용
        if (todo.startTime && todo.endTime) {
          const duration = calculateTimeDiff(todo.startTime, todo.endTime);
          return {
            name: todo.title.length > 15 ? todo.title.substring(0, 15) + '...' : todo.title,
            value: duration > 0 ? duration : 0,
            timeRange: `${todo.startTime}~${todo.endTime}`,
          };
        }
        // 이전 형식: estimatedTime 사용 (하위 호환성)
        else if (todo.estimatedTime && parseFloat(todo.estimatedTime) > 0) {
          return {
            name: todo.title.length > 15 ? todo.title.substring(0, 15) + '...' : todo.title,
            value: parseFloat(todo.estimatedTime),
            timeRange: `${todo.estimatedTime}시간`,
          };
        }
        return null;
      })
      .filter(item => item !== null && item.value > 0);
  };

  // 할일 삭제
  const handleDeleteTodo = async (id) => {
    if (!confirm('정말 삭제하시겠습니까?')) {
      return;
    }

    try {
      setError('');
      await axios.delete(`${API_URL}/todos/${id}`);
      setTodos(todos.filter(todo => todo._id !== id));
    } catch (err) {
      setError('할일 삭제에 실패했습니다.');
      console.error('Error deleting todo:', err);
    }
  };

  return (
    <div className="app">
      <div className="container">
        <h1 className="title">📝 BRAD'S TODO LIST</h1>

        {error && (
          <div className="error-message">
            <p>{error}</p>
            <button onClick={fetchTodos} className="btn btn-retry">
              🔄 다시 시도
            </button>
          </div>
        )}

        {/* 원형 다이어그램 */}
        <div className="chart-container">
          <h2 className="chart-title">📊 할일 시간 분포</h2>
          {getChartData().length > 0 ? (
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={getChartData()}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {getChartData().map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  formatter={(value, name, props) => [
                    `${value.toFixed(1)}시간 (${props.payload.timeRange})`,
                    name
                  ]} 
                />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          ) : (
            <div className="chart-empty">
              <p>📝 할일에 시간을 추가하면 차트가 표시됩니다.</p>
              <p className="chart-hint">할일을 추가하거나 수정할 때 시작/종료 시간을 입력해보세요!</p>
            </div>
          )}
        </div>

        {/* 할일 추가 폼 */}
        <form onSubmit={handleAddTodo} className="add-form">
          <div className="form-group">
            <input
              type="text"
              placeholder="할일 제목"
              value={newTitle}
              onChange={(e) => setNewTitle(e.target.value)}
              className="input-field"
            />
            <textarea
              placeholder="할일 설명 (선택사항)"
              value={newDescription}
              onChange={(e) => setNewDescription(e.target.value)}
              className="textarea-field"
              rows="2"
            />
            <div className="time-input-group">
              <div className="time-input-wrapper">
                <label>시작 시간</label>
                <input
                  type="time"
                  value={newStartTime}
                  onChange={(e) => setNewStartTime(e.target.value)}
                  className="input-field time-input"
                />
              </div>
              <span className="time-separator">~</span>
              <div className="time-input-wrapper">
                <label>종료 시간</label>
                <input
                  type="time"
                  value={newEndTime}
                  onChange={(e) => setNewEndTime(e.target.value)}
                  className="input-field time-input"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-primary">추가하기</button>
          </div>
        </form>

        {/* 할일 목록 */}
        {loading ? (
          <div className="loading">로딩 중...</div>
        ) : (
          <div className="todos-list">
            {todos.length === 0 ? (
              <div className="empty-state">할일이 없습니다. 새로운 할일을 추가해보세요!</div>
            ) : (
              todos.map((todo) => (
                <div key={todo._id} className="todo-item">
                  {editingId === todo._id ? (
                    // 수정 모드
                    <div className="edit-form">
                      <input
                        type="text"
                        value={editTitle}
                        onChange={(e) => setEditTitle(e.target.value)}
                        className="input-field"
                      />
                      <textarea
                        value={editDescription}
                        onChange={(e) => setEditDescription(e.target.value)}
                        className="textarea-field"
                        rows="2"
                      />
                      <div className="time-input-group">
                        <div className="time-input-wrapper">
                          <label>시작 시간</label>
                          <input
                            type="time"
                            value={editStartTime}
                            onChange={(e) => setEditStartTime(e.target.value)}
                            className="input-field time-input"
                          />
                        </div>
                        <span className="time-separator">~</span>
                        <div className="time-input-wrapper">
                          <label>종료 시간</label>
                          <input
                            type="time"
                            value={editEndTime}
                            onChange={(e) => setEditEndTime(e.target.value)}
                            className="input-field time-input"
                          />
                        </div>
                      </div>
                      <div className="button-group">
                        <button
                          onClick={() => handleUpdateTodo(todo._id)}
                          className="btn btn-success"
                        >
                          저장
                        </button>
                        <button
                          onClick={handleCancelEdit}
                          className="btn btn-secondary"
                        >
                          취소
                        </button>
                      </div>
                    </div>
                  ) : (
                    // 일반 모드
                    <>
                      <div className="todo-content">
                        <h3 className="todo-title">{todo.title}</h3>
                        {todo.description && (
                          <p className="todo-description">{todo.description}</p>
                        )}
                        {todo.startTime && todo.endTime ? (
                          <p className="todo-time">⏱️ {todo.startTime} ~ {todo.endTime}</p>
                        ) : todo.estimatedTime ? (
                          <p className="todo-time">⏱️ 예상 시간: {todo.estimatedTime}시간</p>
                        ) : null}
                        <span className="todo-date">
                          {new Date(todo.createdAt).toLocaleString('ko-KR')}
                        </span>
                      </div>
                      <div className="button-group">
                        <button
                          onClick={() => handleEditMode(todo)}
                          className="btn btn-edit"
                        >
                          수정
                        </button>
                        <button
                          onClick={() => handleDeleteTodo(todo._id)}
                          className="btn btn-delete"
                        >
                          삭제
                        </button>
                      </div>
                    </>
                  )}
                </div>
              ))
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default App
