import { Navigate, Route, Routes, useLocation } from 'react-router-dom'
import { BottomNav } from './components/BottomNav'
import { MobileShell } from './components/MobileShell'
import { BusinessPage } from './pages/BusinessPage'
import { ChatDetailPage } from './pages/ChatDetailPage'
import { ChatPage } from './pages/ChatPage'
import { CreditScorePage } from './pages/CreditScorePage'
import { HomePage } from './pages/HomePage'
import { KhataPage } from './pages/KhataPage'
import { KycPage } from './pages/KycPage'
import { LoanPage } from './pages/LoanPage'
import { LoginPage } from './pages/LoginPage'
import { MarketplacePage } from './pages/MarketplacePage'
import { OnboardingPage } from './pages/OnboardingPage'
import { PaymentPage } from './pages/PaymentPage'
import { PaymentQrPage } from './pages/PaymentQrPage'
import { PaymentSendPage } from './pages/PaymentSendPage'
import { ProfilePage } from './pages/ProfilePage'
import { SecurityPage } from './pages/SecurityPage'
import { ServicesPage } from './pages/ServicesPage'

const noBottomNavRoutes = ['/onboarding', '/login', '/kyc']

function AppLayout() {
  const location = useLocation()
  const showBottomNav =
    !noBottomNavRoutes.includes(location.pathname) &&
    !location.pathname.startsWith('/chat/')

  return (
    <MobileShell bottomInset={showBottomNav}>
      <Routes>
        <Route path="/" element={<Navigate to="/onboarding" replace />} />
        <Route path="/onboarding" element={<OnboardingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/kyc" element={<KycPage />} />
        <Route path="/home" element={<HomePage />} />
        <Route path="/chat" element={<ChatPage />} />
        <Route path="/chat/:id" element={<ChatDetailPage />} />
        <Route path="/payment" element={<PaymentPage />} />
        <Route path="/payment/send" element={<PaymentSendPage />} />
        <Route path="/payment/qr" element={<PaymentQrPage />} />
        <Route path="/business" element={<BusinessPage />} />
        <Route path="/khata" element={<KhataPage />} />
        <Route path="/marketplace" element={<MarketplacePage />} />
        <Route path="/credit-score" element={<CreditScorePage />} />
        <Route path="/loan" element={<LoanPage />} />
        <Route path="/services" element={<ServicesPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/security" element={<SecurityPage />} />
        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
      {showBottomNav ? <BottomNav /> : null}
    </MobileShell>
  )
}

export default function App() {
  return <AppLayout />
}
