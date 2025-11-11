import React, { useState, useEffect } from 'react';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { LogOut, Moon, Sun, BookOpen, Calendar, TrendingUp, Users, Edit2, Trash2, X, CheckSquare, Plus, Home, ChevronLeft, ChevronRight } from 'lucide-react';

const API_BASE_URL = 'http://localhost:8080/api';

// Theme Context
const ThemeContext = React.createContext();

const useTheme = () => {
  const context = React.useContext(ThemeContext);
  if (!context) throw new Error('useTheme must be used within ThemeProvider');
  return context;
};

const ThemeProvider = ({ children }) => {
  const [isDark, setIsDark] = useState(false);
  const toggleTheme = () => setIsDark(!isDark);
  
  return (
    <ThemeContext.Provider value={{ isDark, toggleTheme }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Login Component
const LoginPage = ({ onLogin }) => {
  const { isDark, toggleTheme } = useTheme();
  const [isRegistering, setIsRegistering] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rollNo, setRollNo] = useState('');
  const [department, setDepartment] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async () => {
    setError('');
    setLoading(true);

    try {
      const url = isRegistering ? `${API_BASE_URL}/auth/register` : `${API_BASE_URL}/auth/login`;
      const body = isRegistering 
        ? { name, email, password, rollNo, department }
        : { email, password };

      const response = await fetch(url, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({}));
        throw new Error(errorData.message || (isRegistering ? 'Registration failed' : 'Invalid credentials'));
      }

      const data = await response.json();
      onLogin(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  const bgClass = isDark ? 'bg-gray-900' : 'bg-gradient-to-br from-blue-50 to-indigo-100';
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const inputBg = isDark ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900';

  return (
    <div className={`min-h-screen ${bgClass} flex items-center justify-center p-4 transition-colors duration-300`}>
      <button
        onClick={toggleTheme}
        className={`absolute top-4 right-4 p-3 rounded-full ${isDark ? 'bg-gray-700 text-yellow-400' : 'bg-white text-gray-700'} shadow-lg hover:scale-110 transition-transform`}
      >
        {isDark ? <Sun size={20} /> : <Moon size={20} />}
      </button>

      <div className={`${cardBg} rounded-2xl shadow-2xl p-8 w-full max-w-md`}>
        <div className="text-center mb-8">
          <div className={`inline-block p-3 rounded-full ${isDark ? 'bg-blue-900' : 'bg-blue-100'} mb-4`}>
            <BookOpen size={32} className="text-blue-600" />
          </div>
          <h1 className={`text-3xl font-bold ${textClass} mb-2`}>Student Dashboard</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            {isRegistering ? 'Create a new account' : 'Sign in to your account'}
          </p>
        </div>

        <div className="space-y-6">
          {isRegistering && (
            <div>
              <label className={`block text-sm font-medium ${textClass} mb-2`}>Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                onKeyPress={handleKeyPress}
                className={`w-full px-4 py-3 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                placeholder="John Doe"
              />
            </div>
          )}

          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onKeyPress={handleKeyPress}
              className={`w-full px-4 py-3 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="student@example.com"
            />
          </div>

          {isRegistering && (
            <>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Roll No</label>
                <input
                  type="text"
                  value={rollNo}
                  onChange={(e) => setRollNo(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className={`w-full px-4 py-3 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="2024001"
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Department</label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  onKeyPress={handleKeyPress}
                  className={`w-full px-4 py-3 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
                  placeholder="Computer Science"
                />
              </div>
            </>
          )}

          <div>
            <label className={`block text-sm font-medium ${textClass} mb-2`}>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onKeyPress={handleKeyPress}
              className={`w-full px-4 py-3 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500`}
              placeholder="••••••••"
            />
          </div>

          {error && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
              {error}
            </div>
          )}

          <button
            onClick={handleSubmit}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {loading ? (isRegistering ? 'Registering...' : 'Signing in...') : (isRegistering ? 'Register' : 'Sign In')}
          </button>

          <div className="text-center">
            <button
              onClick={() => {
                setIsRegistering(!isRegistering);
                setError('');
                setName('');
                setEmail('');
                setPassword('');
                setRollNo('');
                setDepartment('');
              }}
              className={`text-sm ${isDark ? 'text-blue-400' : 'text-blue-600'} hover:underline`}
            >
              {isRegistering ? 'Already have an account? Sign in' : "Don't have an account? Register"}
            </button>
          </div>
        </div>

        {!isRegistering && (
          <div className={`mt-6 text-center text-sm ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>
            <p>Demo Accounts:</p>
            <p>Student: student@test.com / password</p>
            <p>Admin: admin@test.com / password</p>
          </div>
        )}
      </div>
    </div>
  );
};

// Calendar & Todo Component
const CalendarTodoPage = ({ user }) => {
  const { isDark } = useTheme();
  const [startDate, setStartDate] = useState(new Date());
  const [todosByDate, setTodosByDate] = useState({});
  const [newTasks, setNewTasks] = useState({});
  const [loading, setLoading] = useState({});

  // Get 4 days starting from startDate
  const getFourDays = () => {
    const days = [];
    for (let i = 0; i < 4; i++) {
      const date = new Date(startDate);
      date.setDate(date.getDate() + i);
      days.push(date);
    }
    return days;
  };

  useEffect(() => {
    const days = getFourDays();
    days.forEach(day => {
      fetchTodosForDate(day);
    });
  }, [startDate]);

  const days = getFourDays();

  const fetchTodosForDate = async (date) => {
    const dateStr = date.toISOString().split('T')[0];
    setLoading(prev => ({ ...prev, [dateStr]: true }));
    try {
      const response = await fetch(`${API_BASE_URL}/todos/student/${user.id}/date/${dateStr}`);
      if (response.ok) {
        const data = await response.json();
        setTodosByDate(prev => ({ ...prev, [dateStr]: data }));
      }
    } catch (err) {
      console.error('Error fetching todos:', err);
    } finally {
      setLoading(prev => ({ ...prev, [dateStr]: false }));
    }
  };

  const handleAddTodo = async (date) => {
    const dateStr = date.toISOString().split('T')[0];
    const task = newTasks[dateStr]?.trim();
    if (!task) return;

    try {
      const response = await fetch(`${API_BASE_URL}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          studentId: user.id,
          date: dateStr,
          task: task,
          completed: false
        })
      });

      if (response.ok) {
        setNewTasks(prev => ({ ...prev, [dateStr]: '' }));
        fetchTodosForDate(date);
      }
    } catch (err) {
      console.error('Error adding todo:', err);
    }
  };

  const handleToggleTodo = async (id, date) => {
    try {
      await fetch(`${API_BASE_URL}/todos/${id}/toggle`, { method: 'PUT' });
      fetchTodosForDate(date);
    } catch (err) {
      console.error('Error toggling todo:', err);
    }
  };

  const handleDeleteTodo = async (id, date) => {
    try {
      await fetch(`${API_BASE_URL}/todos/${id}`, { method: 'DELETE' });
      fetchTodosForDate(date);
    } catch (err) {
      console.error('Error deleting todo:', err);
    }
  };

  const changeWeek = (days) => {
    const newDate = new Date(startDate);
    newDate.setDate(newDate.getDate() + days);
    setStartDate(newDate);
  };

  const goToToday = () => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    setStartDate(today);
  };

  const bgClass = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-600';
  const inputBg = isDark ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900';

  const formatDate = (date) => {
    return date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  const isToday = (date) => {
    const today = new Date();
    return date.toDateString() === today.toDateString();
  };

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <div className={`${cardBg} p-6 rounded-xl shadow-lg mb-6`}>
        <div className="flex items-center justify-between mb-6">
          <h2 className={`text-2xl font-bold ${textClass}`}>Calendar & Todo List</h2>
          <div className="flex items-center gap-3">
            <button
              onClick={() => changeWeek(-4)}
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              <ChevronLeft size={20} className={textClass} />
            </button>
            <button
              onClick={goToToday}
              className={`px-4 py-2 ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} ${textClass} rounded-lg transition-colors text-sm`}
            >
              Today
            </button>
            <button
              onClick={() => changeWeek(4)}
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              <ChevronRight size={20} className={textClass} />
            </button>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          {days.map((day) => {
            const dateStr = day.toISOString().split('T')[0];
            const todos = todosByDate[dateStr] || [];
            const isLoading = loading[dateStr];
            const isTodayDate = isToday(day);

            return (
              <div
                key={dateStr}
                className={`${cardBg} border-2 ${isTodayDate ? 'border-blue-500' : isDark ? 'border-gray-700' : 'border-gray-200'} rounded-lg p-4`}
              >
                <div className="mb-3">
                  <h3 className={`text-lg font-semibold ${textClass} ${isTodayDate ? 'text-blue-600' : ''}`}>
                    {formatDate(day)}
                    {isTodayDate && <span className="ml-2 text-xs">(Today)</span>}
                  </h3>
                </div>

                <div className="flex gap-2 mb-3">
                  <input
                    type="text"
                    value={newTasks[dateStr] || ''}
                    onChange={(e) => setNewTasks(prev => ({ ...prev, [dateStr]: e.target.value }))}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddTodo(day)}
                    placeholder="Add task..."
                    className={`flex-1 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm`}
                  />
                  <button
                    onClick={() => handleAddTodo(day)}
                    className="px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    <Plus size={16} />
                  </button>
                </div>

                <div className="space-y-2 max-h-64 overflow-y-auto">
                  {isLoading ? (
                    <div className="text-center py-4">
                      <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600 mx-auto"></div>
                    </div>
                  ) : todos.length === 0 ? (
                    <div className={`text-center py-4 ${textMuted} text-sm`}>
                      <p>No tasks</p>
                    </div>
                  ) : (
                    todos.map((todo) => (
                      <div
                        key={todo.id}
                        className={`flex items-center gap-2 p-2 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'} transition-colors`}
                      >
                        <button
                          onClick={() => handleToggleTodo(todo.id, day)}
                          className={`flex-shrink-0 w-4 h-4 rounded border-2 flex items-center justify-center ${
                            todo.completed
                              ? 'bg-green-500 border-green-500'
                              : isDark ? 'border-gray-500' : 'border-gray-300'
                          }`}
                        >
                          {todo.completed && <CheckSquare size={10} className="text-white" />}
                        </button>
                        <span
                          className={`flex-1 text-sm ${todo.completed ? 'line-through ' + textMuted : textClass}`}
                        >
                          {todo.task}
                        </span>
                        <button
                          onClick={() => handleDeleteTodo(todo.id, day)}
                          className="p-1 text-red-500 hover:bg-red-100 rounded transition-colors"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

// Student Dashboard
const StudentDashboard = ({ user, onLogout }) => {
  const { isDark, toggleTheme } = useTheme();
  const [currentView, setCurrentView] = useState('dashboard'); // 'dashboard' or 'calendar'
  const [studentData, setStudentData] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStudentData();
  }, []);

  const fetchStudentData = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/students/${user.id}`);
      const data = await response.json();
      setStudentData(data);
    } catch (err) {
      console.error('Error fetching student data:', err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const bgClass = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-600';

  const marksData = studentData?.marks || [];
  const attendanceData = studentData?.attendance || [];
  const courses = studentData?.courses || [];

  const hasPortfolioData = marksData.length > 0 || attendanceData.length > 0 || courses.length > 0;
  const avgMarks = marksData.length > 0 ? marksData.reduce((acc, m) => acc + m.score, 0) / marksData.length : 0;
  const avgAttendance = attendanceData.length > 0 ? attendanceData.reduce((acc, a) => acc + a.percentage, 0) / attendanceData.length : 0;

  if (currentView === 'calendar') {
    return (
      <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
        <header className={`${cardBg} shadow-md`}>
          <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-900' : 'bg-blue-100'}`}>
                <BookOpen size={24} className="text-blue-600" />
              </div>
              <div>
                <h1 className={`text-xl font-bold ${textClass}`}>Student Dashboard</h1>
                <p className={`text-sm ${textMuted}`}>{user.name}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={() => setCurrentView('dashboard')}
                className={`flex items-center gap-2 px-4 py-2 ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} ${textClass} rounded-lg transition-colors`}
              >
                <Home size={18} />
                Dashboard
              </button>
              <button
                onClick={toggleTheme}
                className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
              >
                {isDark ? <Sun size={20} /> : <Moon size={20} />}
              </button>
              <button
                onClick={onLogout}
                className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut size={18} />
                Logout
              </button>
            </div>
          </div>
        </header>
        <main className="max-w-7xl mx-auto px-4 py-8">
          <CalendarTodoPage user={user} />
        </main>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <header className={`${cardBg} shadow-md`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-blue-900' : 'bg-blue-100'}`}>
              <BookOpen size={24} className="text-blue-600" />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${textClass}`}>Student Dashboard</h1>
              <p className={`text-sm ${textMuted}`}>{user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('calendar')}
              className={`flex items-center gap-2 px-4 py-2 ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} ${textClass} rounded-lg transition-colors`}
            >
              <Calendar size={18} />
              Calendar & Todos
            </button>
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        {!hasPortfolioData ? (
          <div className={`${cardBg} p-12 rounded-xl shadow-lg text-center`}>
            <div className="max-w-md mx-auto">
              <div className={`inline-block p-4 rounded-full ${isDark ? 'bg-blue-900' : 'bg-blue-100'} mb-6`}>
                <BookOpen size={48} className="text-blue-600" />
              </div>
              <h2 className={`text-2xl font-bold ${textClass} mb-4`}>Welcome to Your Dashboard</h2>
              <p className={`${textMuted} text-lg mb-2`}>
                Your information will be updated by the admin account.
              </p>
              <p className={`${textMuted} text-base`}>
                Please contact the admin to update your information.
              </p>
            </div>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className={`${cardBg} p-6 rounded-xl shadow-lg`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${textMuted}`}>Average Marks</p>
                    <p className={`text-3xl font-bold ${textClass} mt-2`}>{avgMarks.toFixed(1)}%</p>
                  </div>
                  <div className="p-3 bg-blue-100 rounded-full">
                    <TrendingUp size={24} className="text-blue-600" />
                  </div>
                </div>
              </div>

              <div className={`${cardBg} p-6 rounded-xl shadow-lg`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${textMuted}`}>Attendance</p>
                    <p className={`text-3xl font-bold ${textClass} mt-2`}>{avgAttendance.toFixed(1)}%</p>
                  </div>
                  <div className="p-3 bg-green-100 rounded-full">
                    <Calendar size={24} className="text-green-600" />
                  </div>
                </div>
              </div>

              <div className={`${cardBg} p-6 rounded-xl shadow-lg`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm ${textMuted}`}>Active Courses</p>
                    <p className={`text-3xl font-bold ${textClass} mt-2`}>{courses.length}</p>
                  </div>
                  <div className="p-3 bg-purple-100 rounded-full">
                    <BookOpen size={24} className="text-purple-600" />
                  </div>
                </div>
              </div>
            </div>

            {marksData.length > 0 && attendanceData.length > 0 && (
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
                <div className={`${cardBg} p-6 rounded-xl shadow-lg`}>
                  <h2 className={`text-lg font-semibold ${textClass} mb-4`}>Marks Distribution</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <BarChart data={marksData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="subject" stroke={isDark ? '#9ca3af' : '#6b7280'} />
                      <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
                      <Tooltip contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', border: 'none', borderRadius: '8px' }} />
                      <Bar dataKey="score" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>

                <div className={`${cardBg} p-6 rounded-xl shadow-lg`}>
                  <h2 className={`text-lg font-semibold ${textClass} mb-4`}>Attendance Trend</h2>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={attendanceData}>
                      <CartesianGrid strokeDasharray="3 3" stroke={isDark ? '#374151' : '#e5e7eb'} />
                      <XAxis dataKey="month" stroke={isDark ? '#9ca3af' : '#6b7280'} />
                      <YAxis stroke={isDark ? '#9ca3af' : '#6b7280'} />
                      <Tooltip contentStyle={{ backgroundColor: isDark ? '#1f2937' : '#fff', border: 'none', borderRadius: '8px' }} />
                      <Line type="monotone" dataKey="percentage" stroke="#10b981" strokeWidth={3} dot={{ fill: '#10b981', r: 5 }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>
            )}

            {courses.length > 0 && (
              <div className={`${cardBg} rounded-xl shadow-lg overflow-hidden`}>
                <div className="p-6 border-b border-gray-200">
                  <h2 className={`text-lg font-semibold ${textClass}`}>Active Courses</h2>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead className={isDark ? 'bg-gray-700' : 'bg-gray-50'}>
                      <tr>
                        <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Code</th>
                        <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Subject</th>
                        <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Professor</th>
                        <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Credits</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-gray-200">
                      {courses.map((course, idx) => (
                        <tr key={idx} className={isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${textClass}`}>{course.code}</td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm ${textClass}`}>{course.subject}</td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm ${textMuted}`}>{course.professor}</td>
                          <td className={`px-6 py-4 whitespace-nowrap text-sm ${textClass}`}>{course.credits}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
};

// Admin Dashboard
const AdminDashboard = ({ user, onLogout }) => {
  const { isDark, toggleTheme } = useTheme();
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editingStudent, setEditingStudent] = useState(null);
  const [showEditModal, setShowEditModal] = useState(false);

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    try {
      const response = await fetch(`${API_BASE_URL}/students`);
      const data = await response.json();
      setStudents(data);
    } catch (err) {
      console.error('Error fetching students:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this student?')) return;

    try {
      await fetch(`${API_BASE_URL}/students/${id}`, { method: 'DELETE' });
      setStudents(students.filter(s => s.id !== id));
    } catch (err) {
      console.error('Error deleting student:', err);
    }
  };

  const handleEdit = (student) => {
    setEditingStudent({ ...student });
    setShowEditModal(true);
  };

  const handleSaveEdit = async () => {
    try {
      // Clean up and ensure proper structure
      const studentToSave = { ...editingStudent };
      
      // Filter out empty entries and ensure arrays are properly formatted
      if (Array.isArray(studentToSave.marks)) {
        studentToSave.marks = studentToSave.marks.filter(m => m.subject && m.subject.trim() !== '');
      } else {
        studentToSave.marks = [];
      }
      
      if (Array.isArray(studentToSave.attendance)) {
        studentToSave.attendance = studentToSave.attendance.filter(a => a.month && a.month.trim() !== '');
      } else {
        studentToSave.attendance = [];
      }
      
      if (Array.isArray(studentToSave.courses)) {
        studentToSave.courses = studentToSave.courses.filter(c => c.code && c.code.trim() !== '');
      } else {
        studentToSave.courses = [];
      }
      
      await fetch(`${API_BASE_URL}/students/${editingStudent.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(studentToSave)
      });
      setStudents(students.map(s => s.id === editingStudent.id ? studentToSave : s));
      setShowEditModal(false);
    } catch (err) {
      console.error('Error updating student:', err);
      alert('Error updating student. Please try again.');
    }
  };

  const bgClass = isDark ? 'bg-gray-900' : 'bg-gray-50';
  const cardBg = isDark ? 'bg-gray-800' : 'bg-white';
  const textClass = isDark ? 'text-gray-100' : 'text-gray-900';
  const textMuted = isDark ? 'text-gray-400' : 'text-gray-600';
  const inputBg = isDark ? 'bg-gray-700 text-white' : 'bg-gray-50 text-gray-900';

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className={`min-h-screen ${bgClass} transition-colors duration-300`}>
      <header className={`${cardBg} shadow-md`}>
        <div className="max-w-7xl mx-auto px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg ${isDark ? 'bg-purple-900' : 'bg-purple-100'}`}>
              <Users size={24} className="text-purple-600" />
            </div>
            <div>
              <h1 className={`text-xl font-bold ${textClass}`}>Admin Dashboard</h1>
              <p className={`text-sm ${textMuted}`}>{user.name}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={toggleTheme}
              className={`p-2 rounded-lg ${isDark ? 'bg-gray-700 hover:bg-gray-600' : 'bg-gray-100 hover:bg-gray-200'} transition-colors`}
            >
              {isDark ? <Sun size={20} /> : <Moon size={20} />}
            </button>
            <button
              onClick={onLogout}
              className="flex items-center gap-2 px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
            >
              <LogOut size={18} />
              Logout
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 py-8">
        <div className={`${cardBg} rounded-xl shadow-lg overflow-hidden`}>
          <div className="p-6 border-b border-gray-200">
            <h2 className={`text-lg font-semibold ${textClass}`}>Student Management</h2>
            <p className={`text-sm ${textMuted} mt-1`}>Total Students: {students.length}</p>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className={isDark ? 'bg-gray-700' : 'bg-gray-50'}>
                <tr>
                  <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Name</th>
                  <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Email</th>
                  <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Roll No</th>
                  <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Department</th>
                  <th className={`px-6 py-3 text-left text-xs font-medium ${textMuted} uppercase tracking-wider`}>Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {students.map((student) => (
                  <tr key={student.id} className={isDark ? 'hover:bg-gray-700' : 'hover:bg-gray-50'}>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm font-medium ${textClass}`}>{student.name}</td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textMuted}`}>{student.email}</td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textClass}`}>{student.rollNo}</td>
                    <td className={`px-6 py-4 whitespace-nowrap text-sm ${textClass}`}>{student.department}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm">
                      <div className="flex gap-2">
                        <button
                          onClick={() => handleEdit(student)}
                          className="p-2 bg-blue-100 text-blue-600 rounded-lg hover:bg-blue-200 transition-colors"
                        >
                          <Edit2 size={16} />
                        </button>
                        <button
                          onClick={() => handleDelete(student.id)}
                          className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition-colors"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {showEditModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50 overflow-y-auto">
          <div className={`${cardBg} rounded-xl p-6 w-full max-w-2xl my-8`}>
            <div className="flex items-center justify-between mb-4">
              <h3 className={`text-xl font-semibold ${textClass}`}>Edit Student</h3>
              <button onClick={() => setShowEditModal(false)} className={textMuted}>
                <X size={24} />
              </button>
            </div>
            <div className="space-y-4 max-h-[70vh] overflow-y-auto pr-2">
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Name</label>
                <input
                  type="text"
                  value={editingStudent.name || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, name: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Email</label>
                <input
                  type="email"
                  value={editingStudent.email || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, email: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Roll No</label>
                <input
                  type="text"
                  value={editingStudent.rollNo || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, rollNo: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}
                />
              </div>
              <div>
                <label className={`block text-sm font-medium ${textClass} mb-2`}>Department</label>
                <input
                  type="text"
                  value={editingStudent.department || ''}
                  onChange={(e) => setEditingStudent({ ...editingStudent, department: e.target.value })}
                  className={`w-full px-4 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'}`}
                />
              </div>
              
              <div className="border-t pt-4 mt-4">
                <h4 className={`text-lg font-semibold ${textClass} mb-4`}>Portfolio Data</h4>
                
                {/* Marks Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <label className={`text-sm font-medium ${textClass}`}>Marks</label>
                    <button
                      type="button"
                      onClick={() => {
                        const marks = editingStudent.marks || [];
                        setEditingStudent({ ...editingStudent, marks: [...marks, { subject: '', score: 0 }] });
                      }}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={14} className="inline mr-1" />
                      Add Mark
                    </button>
                  </div>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {(editingStudent.marks || []).map((mark, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Subject"
                          value={mark.subject || ''}
                          onChange={(e) => {
                            const marks = [...(editingStudent.marks || [])];
                            marks[idx] = { ...marks[idx], subject: e.target.value };
                            setEditingStudent({ ...editingStudent, marks });
                          }}
                          className={`flex-1 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                        />
                        <input
                          type="number"
                          placeholder="Score"
                          value={mark.score || ''}
                          onChange={(e) => {
                            const marks = [...(editingStudent.marks || [])];
                            marks[idx] = { ...marks[idx], score: parseInt(e.target.value) || 0 };
                            setEditingStudent({ ...editingStudent, marks });
                          }}
                          className={`w-24 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const marks = editingStudent.marks || [];
                            setEditingStudent({ ...editingStudent, marks: marks.filter((_, i) => i !== idx) });
                          }}
                          className="p-2 text-red-500 hover:bg-red-100 rounded"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                    {(!editingStudent.marks || editingStudent.marks.length === 0) && (
                      <p className={`text-sm ${textMuted} text-center py-2`}>No marks added</p>
                    )}
                  </div>
                </div>

                {/* Attendance Section */}
                <div className="mb-6">
                  <div className="flex items-center justify-between mb-3">
                    <label className={`text-sm font-medium ${textClass}`}>Attendance</label>
                    <button
                      type="button"
                      onClick={() => {
                        const attendance = editingStudent.attendance || [];
                        setEditingStudent({ ...editingStudent, attendance: [...attendance, { month: '', percentage: 0 }] });
                      }}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={14} className="inline mr-1" />
                      Add Attendance
                    </button>
                  </div>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {(editingStudent.attendance || []).map((att, idx) => (
                      <div key={idx} className="flex gap-2 items-center">
                        <input
                          type="text"
                          placeholder="Month"
                          value={att.month || ''}
                          onChange={(e) => {
                            const attendance = [...(editingStudent.attendance || [])];
                            attendance[idx] = { ...attendance[idx], month: e.target.value };
                            setEditingStudent({ ...editingStudent, attendance });
                          }}
                          className={`flex-1 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                        />
                        <input
                          type="number"
                          placeholder="Percentage"
                          value={att.percentage || ''}
                          onChange={(e) => {
                            const attendance = [...(editingStudent.attendance || [])];
                            attendance[idx] = { ...attendance[idx], percentage: parseInt(e.target.value) || 0 };
                            setEditingStudent({ ...editingStudent, attendance });
                          }}
                          className={`w-32 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                        />
                        <button
                          type="button"
                          onClick={() => {
                            const attendance = editingStudent.attendance || [];
                            setEditingStudent({ ...editingStudent, attendance: attendance.filter((_, i) => i !== idx) });
                          }}
                          className="p-2 text-red-500 hover:bg-red-100 rounded"
                        >
                          <X size={16} />
                        </button>
                      </div>
                    ))}
                    {(!editingStudent.attendance || editingStudent.attendance.length === 0) && (
                      <p className={`text-sm ${textMuted} text-center py-2`}>No attendance records</p>
                    )}
                  </div>
                </div>

                {/* Courses Section */}
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-3">
                    <label className={`text-sm font-medium ${textClass}`}>Courses</label>
                    <button
                      type="button"
                      onClick={() => {
                        const courses = editingStudent.courses || [];
                        setEditingStudent({ ...editingStudent, courses: [...courses, { code: '', subject: '', professor: '', credits: 0 }] });
                      }}
                      className="px-3 py-1 bg-blue-600 text-white text-sm rounded-lg hover:bg-blue-700"
                    >
                      <Plus size={14} className="inline mr-1" />
                      Add Course
                    </button>
                  </div>
                  <div className="space-y-3 max-h-60 overflow-y-auto">
                    {(editingStudent.courses || []).map((course, idx) => (
                      <div key={idx} className={`p-3 rounded-lg ${isDark ? 'bg-gray-700' : 'bg-gray-50'}`}>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          <input
                            type="text"
                            placeholder="Course Code"
                            value={course.code || ''}
                            onChange={(e) => {
                              const courses = [...(editingStudent.courses || [])];
                              courses[idx] = { ...courses[idx], code: e.target.value };
                              setEditingStudent({ ...editingStudent, courses });
                            }}
                            className={`px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                          />
                          <input
                            type="text"
                            placeholder="Subject"
                            value={course.subject || ''}
                            onChange={(e) => {
                              const courses = [...(editingStudent.courses || [])];
                              courses[idx] = { ...courses[idx], subject: e.target.value };
                              setEditingStudent({ ...editingStudent, courses });
                            }}
                            className={`px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                          />
                        </div>
                        <div className="grid grid-cols-2 gap-2 mb-2">
                          <input
                            type="text"
                            placeholder="Professor"
                            value={course.professor || ''}
                            onChange={(e) => {
                              const courses = [...(editingStudent.courses || [])];
                              courses[idx] = { ...courses[idx], professor: e.target.value };
                              setEditingStudent({ ...editingStudent, courses });
                            }}
                            className={`px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                          />
                          <div className="flex gap-2">
                            <input
                              type="number"
                              placeholder="Credits"
                              value={course.credits || ''}
                              onChange={(e) => {
                                const courses = [...(editingStudent.courses || [])];
                                courses[idx] = { ...courses[idx], credits: parseInt(e.target.value) || 0 };
                                setEditingStudent({ ...editingStudent, courses });
                              }}
                              className={`flex-1 px-3 py-2 rounded-lg ${inputBg} border ${isDark ? 'border-gray-600' : 'border-gray-300'} text-sm`}
                            />
                            <button
                              type="button"
                              onClick={() => {
                                const courses = editingStudent.courses || [];
                                setEditingStudent({ ...editingStudent, courses: courses.filter((_, i) => i !== idx) });
                              }}
                              className="p-2 text-red-500 hover:bg-red-100 rounded"
                            >
                              <X size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                    {(!editingStudent.courses || editingStudent.courses.length === 0) && (
                      <p className={`text-sm ${textMuted} text-center py-2`}>No courses added</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={handleSaveEdit}
                  className="flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setShowEditModal(false)}
                  className={`flex-1 ${isDark ? 'bg-gray-700' : 'bg-gray-200'} ${textClass} py-2 rounded-lg hover:opacity-80 transition-opacity`}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

// Main App
const App = () => {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <ThemeProvider>
      {!user ? (
        <LoginPage onLogin={handleLogin} />
      ) : user.role === 'STUDENT' ? (
        <StudentDashboard user={user} onLogout={handleLogout} />
      ) : (
        <AdminDashboard user={user} onLogout={handleLogout} />
      )}
    </ThemeProvider>
  );
};

export default App;
