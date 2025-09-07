import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import 'react-toastify/dist/ReactToastify.css';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Unauthorized from './pages/Unauthorized';
import Dashboard from './pages/Dashboard';
import TopicList from './pages/Topics';
import TopicForm from './pages/TopicForm';
import QuizList from './pages/Quizzes';
import QuizForm from './pages/QuizForm';
import ProgressList from './pages/Progress';
import ProgressForm from './pages/ProgressForm';
import UserList from './pages/UserList';
import UserForm from './pages/UserForm';
import Recommendations from './pages/Recommendations';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      <Layout> {/* Layout wraps all routes, including public ones */}
        <ToastContainer />
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/unauthorized" element={<Unauthorized />} />
          {/* Add About and Contact routes here */}
          <Route path="/about" element={<div>About Page</div>} /> {/* Placeholder */}
          <Route path="/contact" element={<div>Contact Page</div>} /> {/* Placeholder */}

          {/* Protected Routes - accessible to admin, teacher, or student */}
          <Route element={<ProtectedRoute allowedRoles={["admin", "teacher", "student"]} />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/topics" element={<TopicList />} />
            <Route path="/topics/new" element={<TopicForm />} />
            <Route path="/topics/edit/:id" element={<TopicForm />} />
            <Route path="/quizzes" element={<QuizList />} />
            <Route path="/quizzes/new" element={<QuizForm />} />
            <Route path="/quizzes/edit/:id" element={<QuizForm />} />
            <Route path="/progress" element={<ProgressList />} />
            <Route path="/progress/new" element={<ProgressForm />} />
            <Route path="/progress/edit/:id" element={<ProgressForm />} />
            <Route path="/users" element={<UserList />} />
            <Route path="/users/new" element={<UserForm />} />
            <Route path="/users/edit/:id" element={<UserForm />} />
            <Route path="/recommendations" element={<Recommendations />} />
          </Route>

        </Routes>
      </Layout>
    </Router>
  );
}

export default App;