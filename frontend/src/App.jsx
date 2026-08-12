import {Routes, Route} from 'react-router-dom';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProfilePage from './pages/ProfilePage';
import DashboardPage from './pages/DashboardPage';
import FormPage from './pages/FormPage';
import MainLayout from './components/MainLayout';
import OnboardingPage from './pages/OnboardingPage';

import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return(
    <Routes>
      {/* Public area */}
      <Route path="/" element={<LandingPage />} />
      <Route path="register" element={<RegisterPage />} />
      <Route path="login" element={<LoginPage />} />

      {/* private area */}
      <Route element={<ProtectedRoute />}>

        <Route path="onboarding" element={<OnboardingPage />} />

        <Route element={<MainLayout />}>
          <Route path="dashboard" element={<DashboardPage />} />
          <Route path="form" element={<FormPage />} />
          <Route path="profile" element={<ProfilePage />} />
        </Route>
        
      </Route>

    </Routes>
  )
}

export default App


