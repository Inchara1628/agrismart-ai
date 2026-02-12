import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AuthProvider } from "./contexts/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import Sidebar from "./components/dashboard/Sidebar";
import Navbar from "./components/dashboard/Navbar";

// Pages
import Home from "./pages/Home";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import DashboardPage from "./pages/DashboardPage";
import ProfilePage from "./pages/ProfilePage";
import SettingsPage from "./pages/SettingsPage";
import CropRecommendationPage from "./pages/CropRecommendationPage";
import DiseaseDetectionPage from "./pages/DiseaseDetectionPage";
import WeatherPage from "./pages/WeatherPage";
import GamificationPage from "./pages/GamificationPage";
import CommunityPage from "./pages/CommunityPage";
import IrrigationPage from "./pages/IrrigationPage";
import SoilAnalysisPage from "./pages/SoilAnalysisPage";
import Sustainability from "./pages/Sustainability";
import Schemes from "./pages/Schemes";
import Market from "./pages/Market";
import KnowledgeHubPage from "./pages/KnowledgeHubPage";
import StubbleBurningPage from "./pages/StubbleBurningPage";
import NotFoundPage from "./pages/NotFoundPage";

// Layout wrapper for dashboard pages
const DashboardLayout = ({ children }) => {
  return (
    <div className="flex min-h-screen bg-dark-bg">
      <Sidebar />
      <div className="flex-1">
        <Navbar />
        <main className="min-h-screen">{children}</main>
      </div>
    </div>
  );
};


function App() {
  return (
    <AuthProvider>
      <Router>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />

          {/* Protected Routes with Dashboard Layout */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DashboardPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/profile"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <ProfilePage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/settings"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <SettingsPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/crops"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <CropRecommendationPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/disease"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <DiseaseDetectionPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/weather"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <WeatherPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/gamification"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <GamificationPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/community"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <CommunityPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Irrigation, Soil, Sustainability, Schemes, Market */}
          <Route
            path="/irrigation"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <IrrigationPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/soil-analysis"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <SoilAnalysisPage />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/sustainability"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Sustainability />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/schemes"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Schemes />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          <Route
            path="/market"
            element={
              <ProtectedRoute>
                <DashboardLayout>
                  <Market />
                </DashboardLayout>
              </ProtectedRoute>
            }
          />

          {/* Placeholder routes */}
          <Route
  path="/stubble"
  element={
    <ProtectedRoute>
      <DashboardLayout>
        <StubbleBurningPage />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>

<Route
  path="/knowledge"
  element={
    <ProtectedRoute>
      <DashboardLayout>
        <KnowledgeHubPage />
      </DashboardLayout>
    </ProtectedRoute>
  }
/>

          {/* 404 Catch-all */}
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
