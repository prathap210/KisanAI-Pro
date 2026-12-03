import React from 'react'
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { LanguageProvider, useLanguage } from './context/LanguageContext'
import Navbar        from './components/Navbar'
import BottomNav     from './components/BottomNav'
import ChatbotWidget from './components/ChatbotWidget'
import Toast         from './components/Toast'
import LanguageSelectionPage  from './pages/LanguageSelectionPage'
import HomePage               from './pages/HomePage'
import CropRecommendationPage from './pages/CropRecommendationPage'
import DiseaseDetectionPage   from './pages/DiseaseDetectionPage'
import YieldProfitPage        from './pages/YieldProfitPage'
import WeatherPage            from './pages/WeatherPage'
import MarketPage             from './pages/MarketPage'
import SchemesPage            from './pages/SchemesPage'
import FarmToolsPage          from './pages/FarmToolsPage'
import HistoryPage            from './pages/HistoryPage'

function AppRoutes() {
  const { lang } = useLanguage()
  const isLangSelectionPage = window.location.pathname === '/select-language'
  
  if (!lang && !isLangSelectionPage) {
    return (
      <Routes>
        <Route path="/select-language" element={<LanguageSelectionPage />} />
        <Route path="*" element={<Navigate to="/select-language" replace />} />
      </Routes>
    )
  }
  
  return (
    <>
      {!isLangSelectionPage && <Navbar />}
      <main style={{ position:'relative', zIndex:1 }}>
        <Routes>
          <Route path="/"                    element={<HomePage />} />
          <Route path="/crop-recommendation" element={<CropRecommendationPage />} />
          <Route path="/disease-detection"   element={<DiseaseDetectionPage />} />
          <Route path="/yield-profit"        element={<YieldProfitPage />} />
          <Route path="/weather"             element={<WeatherPage />} />
          <Route path="/market"              element={<MarketPage />} />
          <Route path="/schemes"             element={<SchemesPage />} />
          <Route path="/farm-tools"          element={<FarmToolsPage />} />
          <Route path="/history"             element={<HistoryPage />} />
          <Route path="/select-language"     element={<LanguageSelectionPage />} />
          <Route path="*"                    element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      {!isLangSelectionPage && <BottomNav />}
      {!isLangSelectionPage && <ChatbotWidget />}
      <Toast />
    </>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <LanguageProvider>
        <div className="app-bg"><AppRoutes /></div>
      </LanguageProvider>
    </BrowserRouter>
  )
}
