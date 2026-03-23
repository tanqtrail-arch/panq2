import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, NavLink, Route, Routes } from 'react-router-dom'
import './styles.css'
import { HomePage } from './pages/HomePage'
import { ProductDetailPage } from './pages/ProductDetailPage'
import { CheckoutPage } from './pages/CheckoutPage'
import { PickupConfirmationPage } from './pages/PickupConfirmationPage'
import { MomentPage } from './pages/MomentPage'
import { FaqPage } from './pages/FaqPage'
import { CommunityPage } from './pages/CommunityPage'
import { RecommendPage } from './pages/RecommendPage'
import { OwnerListingPage } from './pages/OwnerListingPage'
import { OwnerStatsPage } from './pages/OwnerStatsPage'
import { RatingPage } from './pages/RatingPage'
import { SearchPage } from './pages/SearchPage'
import { MyPage } from './pages/MyPage'
import { OrdersPage } from './pages/OrdersPage'

const navItems = [
  ['/', 'ホーム'],
  ['/search', 'さがす'],
  ['/product-detail', '詳細'],
  ['/mypage', 'マイページ'],
  ['/orders', '注文管理'],
]

function AppShell() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <header className="topbar">
          <div>
            <p className="eyebrow">990円バッグ</p>
            <h1>PanQ!</h1>
          </div>
          <div className="pill">うち3.9円がこどもスペースに届きます</div>
        </header>

        <nav className="tabbar">
          {navItems.map(([to, label]) => (
            <NavLink key={to} to={to} className={({ isActive }) => `tablink ${isActive ? 'active' : ''}`}>
              {label}
            </NavLink>
          ))}
        </nav>

        <main className="page-wrap">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/product-detail" element={<ProductDetailPage />} />
            <Route path="/checkout" element={<CheckoutPage />} />
            <Route path="/pickup-confirmation" element={<PickupConfirmationPage />} />
            <Route path="/moment" element={<MomentPage />} />
            <Route path="/faq" element={<FaqPage />} />
            <Route path="/community" element={<CommunityPage />} />
            <Route path="/recommend" element={<RecommendPage />} />
            <Route path="/owner-listing" element={<OwnerListingPage />} />
            <Route path="/owner-stats" element={<OwnerStatsPage />} />
            <Route path="/rating" element={<RatingPage />} />
            <Route path="/search" element={<SearchPage />} />
            <Route path="/mypage" element={<MyPage />} />
            <Route path="/orders" element={<OrdersPage />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <AppShell />
  </React.StrictMode>,
)
