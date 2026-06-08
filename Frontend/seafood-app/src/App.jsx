import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Homepage } from './pages/Homepage';
import { SupplyPage } from './pages/SupplyPage';
import { SuppliersPage } from './pages/SuppliersPage';
import { RetailPage } from './pages/RetailPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { FarmProfilePage } from './pages/FarmProfilePage';
import { CartPage } from './pages/CartPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { DashboardPage } from './pages/DashboardPage';
import { LoginPage } from './pages/LoginPage';
import { ContactPage } from './pages/ContactPage';

export default function App() {
  const [currentPage, setCurrentPage] = useState('home');
  const [pageData, setPageData] = useState({});

  const handleNavigate = (page, id) => {
    setCurrentPage(page);
    setPageData({ id });
    window.scrollTo(0, 0);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Homepage onNavigate={handleNavigate} />;
      case 'supply':
        return <SupplyPage onNavigate={handleNavigate} />;
      case 'suppliers':
        return <SuppliersPage onNavigate={handleNavigate} />;
      case 'retail':
        return <RetailPage onNavigate={handleNavigate} />;
      case 'product-detail':
        return <ProductDetailPage productId={pageData.id} onNavigate={handleNavigate} />;
      case 'farm-profile':
        return <FarmProfilePage farmId={pageData.id} />;
      case 'cart':
        return <CartPage onNavigate={handleNavigate} />;
      case 'checkout':
        return <CheckoutPage onNavigate={handleNavigate} />;
      case 'dashboard':
        return <DashboardPage />;
      case 'login':
        return <LoginPage onNavigate={handleNavigate} />;
      case 'contact':
        return <ContactPage />;
      default:
        return <Homepage onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar currentPage={currentPage} onNavigate={handleNavigate} />
      <main className="flex-1">{renderPage()}</main>
      <Footer />
    </div>
  );
}
