import './App.css'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { MainLayout } from './components/Layout/MainLayout'
import { LandingPage } from './pages/LandingPage'
import { DashboardPage } from './pages/DashboardPage'
import { CommutePage } from './pages/CommutePage'
import { BudgetPage } from './pages/BudgetPage'
import { AreaExplorerPage } from './pages/AreaExplorerPage'
import { AreaComparisonPage } from './pages/AreaComparisonPage'
import { InsightsPage } from './pages/InsightsPage'
import { DataInfoPage } from './pages/DataInfoPage'

function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/commute" element={<CommutePage />} />
          <Route path="/budget" element={<BudgetPage />} />
          <Route path="/areas" element={<AreaExplorerPage />} />
          <Route path="/compare" element={<AreaComparisonPage />} />
          <Route path="/insights" element={<InsightsPage />} />
          <Route path="/about-data" element={<DataInfoPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  )
}

export default App
