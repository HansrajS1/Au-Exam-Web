import { Routes, Route, useLocation } from "react-router-dom";
import Home from "./pages/Home";
import AddPaper from "./pages/AddPaper";
import EditPaper from "./pages/EditPaper";
import About from "./pages/About";
import Profile from "./pages/Profile";
import Auth from "./pages/auth";
import Navbar from "./components/Navbar";
import BottomNav from "./components/BottomNav";
import RouterGuard from "./RouterGuard";
import { useIsMobile } from "./hook/useIsMobile";
import ResetPassword from "./pages/ResetPassword";
import VerifyEmail from "./pages/VerifyEmail";
import AppDownload from "./pages/AppDownload";
import AskAI from "./pages/AskAI";
import { Snowfall } from "react-snowfall/lib/Snowfall";


function AppRoutes() {
  const location = useLocation();
  const isAuthPage = location.pathname === "/auth";
  const isResetPasswordPage = location.pathname === "/reset-password";
  const isVerifyEmailPage = location.pathname === "/verify-email";
  const isAppDownloadPage = location.pathname === "/app-download";
  const isAskAIPage = location.pathname === "/ask-ai";
  const isMobile = useIsMobile();

  return (
    <>{(new Date().getMonth() === 10 ||
      new Date().getMonth() === 11 ||
      new Date().getMonth() === 0) && (
        <Snowfall
          color="#ffffff"
          snowflakeCount={isMobile ? 40 : 100}
          speed={[0.5, 1.5]}
          radius={[0.5, 3]}
          wind={[-0.5, 1]}
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 9999,
            pointerEvents: "none",
          }}
        />
      )}
      {!isAuthPage && !isResetPasswordPage && !isVerifyEmailPage && !isAppDownloadPage && <Navbar />}
      <div className={!isAuthPage && !isMobile && !isResetPasswordPage && !isVerifyEmailPage && !isAppDownloadPage && !isAskAIPage ? "pt-16" : ""}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/auth" element={<Auth />} />
          <Route path="/add-paper" element={<AddPaper />} />
          <Route path="/edit-paper" element={<EditPaper />} />
          <Route path="/about" element={<About />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/reset-password" element={<ResetPassword />} />
          <Route path="/ask-ai" element={<AskAI />} />
          <Route path="/verify-email" element={<VerifyEmail />} />
          <Route path="/app-download" element={<AppDownload />} />
        </Routes>
      </div>

      {!isAuthPage && !isResetPasswordPage && !isVerifyEmailPage && !isAppDownloadPage && <BottomNav />}
    </>
  );
}

export default function App() {
  return (
    <RouterGuard>
      <AppRoutes />
    </RouterGuard>
  );
}
