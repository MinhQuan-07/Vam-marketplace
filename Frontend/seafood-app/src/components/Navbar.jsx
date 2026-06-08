import { useState } from 'react';
import { Menu, X, ShoppingCart, User } from 'lucide-react';
import { Logo } from './Logo';


export function Navbar({ currentPage, onNavigate }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Trang chủ' },
    { id: 'supply', label: 'Sản lượng' },
    { id: 'suppliers', label: 'Tìm nguồn hải sản' },
    { id: 'retail', label: 'Mua lẻ' },
    { id: 'dashboard', label: 'Quản lý' },
    { id: 'checkout', label: 'Thanh toán' },
    { id: 'contact', label: 'Liên hệ' },
  ];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <button 
            onClick={() => onNavigate('home')}
            className="flex-shrink-0 cursor-pointer"
          >
            <Logo />
          </button>

          {/* Desktop Menu */}
          <div className="hidden lg:flex items-center space-x-6">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => onNavigate(item.id)}
                className={`px-3 py-2 rounded-md transition-colors whitespace-nowrap ${
                  currentPage === item.id
                    ? 'text-white'
                    : 'hover:bg-gray-100'
                }`}
                style={{
                  backgroundColor: currentPage === item.id ? '#0A2647' : 'transparent',
                  color: currentPage === item.id ? 'white' : '#0A2647',
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Right Side Icons */}
          <div className="hidden lg:flex items-center gap-4">
            <button 
              onClick={() => onNavigate('cart')}
              className="p-2 hover:bg-gray-100 rounded-full relative flex-shrink-0"
            >
              <ShoppingCart className="w-6 h-6" style={{ color: '#0A2647' }} />
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                3
              </span>
            </button>
            <button 
              onClick={() => onNavigate('login')}
              className="px-4 py-2 rounded-md text-white hover:opacity-90 whitespace-nowrap flex-shrink-0"
              style={{ backgroundColor: '#00BCD4' }}
            >
              Đăng nhập / Đăng ký
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2"
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6" style={{ color: '#0A2647' }} />
            ) : (
              <Menu className="w-6 h-6" style={{ color: '#0A2647' }} />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="lg:hidden border-t">
          <div className="px-2 pt-2 pb-3 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  onNavigate(item.id);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-2 rounded-md ${
                  currentPage === item.id
                    ? 'text-white'
                    : 'hover:bg-gray-100'
                }`}
                style={{
                  backgroundColor: currentPage === item.id ? '#0A2647' : 'transparent',
                  color: currentPage === item.id ? 'white' : '#0A2647',
                }}
              >
                {item.label}
              </button>
            ))}
            <div className="flex gap-2 pt-2">
              <button 
                onClick={() => {
                  onNavigate('cart');
                  setIsMobileMenuOpen(false);
                }}
                className="flex-1 px-4 py-2 rounded-md border"
                style={{ borderColor: '#0A2647', color: '#0A2647' }}
              >
                <ShoppingCart className="w-5 h-5 inline mr-2" />
                Giỏ hàng
              </button>
              <button 
                onClick={() => {
                  onNavigate('login');
                  setIsMobileMenuOpen(false);
                }}
                className="flex-1 px-4 py-2 rounded-md text-white"
                style={{ backgroundColor: '#00BCD4' }}
              >
                Đăng nhập
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
