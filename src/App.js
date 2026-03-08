import './App.css';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import WorkoutPlansPage from './pages/WorkoutPlansPage';
import ClassBookingPage from './pages/ClassBookingPage';
import "./styles/Dashboard.css";
import LoginPage from './pages/Login';
import RegisterPage from './pages/Register';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import MemberDashboard from './pages/MemberDashboard';
import SubscriptionPage from './pages/SubscriptionPage';
import TrainerListPage from './pages/TrainerListPage';
import Navbar from './components/Navbar';
import Footer from './components/Footer';

function App() {
  return (
   <div>
    <BrowserRouter>
    <Navbar />
    <Routes>
      <Route path="/" element={<LoginPage/>}></Route>
      <Route path="/register" element={<RegisterPage/>}></Route>
      <Route path="/home" element={<HomePage/>}></Route>
      <Route path="/dashboard" element={<Dashboard/>}></Route>
      <Route path="/memberdashboard" element={<MemberDashboard/>}></Route>
      <Route path="/subscriptions" element={<SubscriptionPage/>}></Route>
      <Route path="/trainers" element={<TrainerListPage/>}></Route>
      <Route path="/workouts" element={<WorkoutPlansPage/>}></Route>
      <Route path="/classes" element={<ClassBookingPage/>}></Route>
    </Routes>
    <Footer />
    </BrowserRouter>
   </div>
  );
}

export default App;
