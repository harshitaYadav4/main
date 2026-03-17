import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Feature from "./pages/Feature";
import PricingPage from "./pages/Pricing";
import Changelog from "./pages/Changelog";
import Demo from "./pages/Demo";
import ApiDocs from "./pages/ApiDocs";
import Dashboard from "./pages/Dashboard";
import TestApi from "./pages/TestApi";

// ✅ FIXED IMPORTS (based on your structure)
import Auth from "./pages/Auth";
import ApiKeys from "./pages/ApiKeys";

import Payments from "./components/Payments";
import Profile from "./components/Profile";
import Support from "./components/Support";
import Faq from "./components/Faq";

import ProtectedRoute from "./components/ProtectedRoute";
import HowToIntegrateSection from "./components/HowToIntegrateSection";

function PageWrapper({ children }) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.2 }}
    >
      {children}
    </motion.div>
  );
}

function AppLayout() {
  const location = useLocation();
  const isDemo = location.pathname === "/demo";

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white">
      {!isDemo && <Navbar />}

      <AnimatePresence mode="wait">
        <Routes location={location} key={location.pathname}>
          
          <Route path="/" element={<PageWrapper><Home /></PageWrapper>} />
          <Route path="/features" element={<PageWrapper><Feature /></PageWrapper>} />
          <Route path="/pricing" element={<PageWrapper><PricingPage /></PageWrapper>} />
          <Route path="/changelog" element={<PageWrapper><Changelog /></PageWrapper>} />
          <Route path="/demo" element={<PageWrapper><Demo /></PageWrapper>} />

          {/* ✅ Auth (single page) */}
          <Route path="/auth" element={<PageWrapper><Auth /></PageWrapper>} />

          {/* Docs */}
          <Route path="/docs" element={<PageWrapper><ApiDocs /></PageWrapper>} />

          {/* Protected */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <PageWrapper><Dashboard /></PageWrapper>
              </ProtectedRoute>
            }
          />

          <Route
            path="/payments"
            element={
              <ProtectedRoute>
                <PageWrapper><Payments /></PageWrapper>
              </ProtectedRoute>
            }
          />

          {/* User */}
          <Route path="/apikeys" element={<PageWrapper><ApiKeys /></PageWrapper>} />

          {/* Extra */}
          <Route path="/profile" element={<PageWrapper><Profile /></PageWrapper>} />
          <Route path="/support" element={<PageWrapper><Support /></PageWrapper>} />
          <Route path="/faq" element={<PageWrapper><Faq /></PageWrapper>} />
          <Route path="/integrate" element={<PageWrapper><HowToIntegrateSection /></PageWrapper>} />

          <Route path="/test-api" element={<PageWrapper><TestApi /></PageWrapper>} />

        </Routes>
      </AnimatePresence>

      {!isDemo && <Footer />}
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppLayout />
    </BrowserRouter>
  );
}