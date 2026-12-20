import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Toaster } from "react-hot-toast";
import AuthProvider from "./context/AuthProvider.tsx";
import LoginPage from "./pages/LoginPage.tsx";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import RegisterPage from "./pages/RegisterPage.tsx";
import ProtectedRoute from "./components/ProtectedRoute.tsx";
import AnalyticsPage from "./pages/AnalyticsPage.tsx";
import DataProvider from "./context/data/DataProvider.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <Toaster />
        <Routes>
          <Route
            path="/"
            element={
              <ProtectedRoute>
                <DataProvider>
                  <App />
                </DataProvider>
              </ProtectedRoute>
            }
          ></Route>
          <Route
            path="/analytics"
            element={
              <ProtectedRoute>
                <DataProvider>
                  <AnalyticsPage />
                </DataProvider>
              </ProtectedRoute>
            }
          ></Route>
          <Route path="/login" element={<LoginPage />}></Route>
          <Route path="/register" element={<RegisterPage />}></Route>
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
);
