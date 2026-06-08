import { useState } from 'react';
import { CreditCard, Wallet, Banknote } from 'lucide-react';


export function CheckoutPage({ onNavigate }) {
  const [paymentMethod, setPaymentMethod] = useState('bank');

  const orderItems = [
    {
      id: '1',
      name: 'Tôm sú tươi sống size 20-25',
      quantity: 2,
      price: 450000
    },
    {
      id: '2',
      name: 'Cua biển tươi sống',
      quantity: 1,
      price: 320000
    },
    {
      id: '3',
      name: 'Cá Tra phi lê tươi nguyên chất',
      quantity: 3,
      price: 85000
    }
  ];

  const subtotal = orderItems.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const shipping = 50000;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="mb-8" style={{ color: '#0A2647' }}>Thanh toán</h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Shipping Information */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="mb-6" style={{ color: '#0A2647' }}>Thông tin giao hàng</h2>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm mb-2">Họ và tên *</label>
                  <input 
                    type="text" 
                    className="w-full p-3 border rounded-md"
                    style={{ borderColor: '#e5e7eb' }}
                    placeholder="Nguyễn Văn A"
                  />
                </div>
                <div>
                  <label className="block text-sm mb-2">Số điện thoại *</label>
                  <input 
                    type="tel" 
                    className="w-full p-3 border rounded-md"
                    style={{ borderColor: '#e5e7eb' }}
                    placeholder="0901234567"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm mb-2">Email</label>
                <input 
                  type="email" 
                  className="w-full p-3 border rounded-md"
                  style={{ borderColor: '#e5e7eb' }}
                  placeholder="email@example.com"
                />
              </div>

              <div className="mt-4">
                <label className="block text-sm mb-2">Địa chỉ giao hàng *</label>
                <input 
                  type="text" 
                  className="w-full p-3 border rounded-md mb-3"
                  style={{ borderColor: '#e5e7eb' }}
                  placeholder="Số nhà, tên đường"
                />
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                  <select className="p-3 border rounded-md" style={{ borderColor: '#e5e7eb' }}>
                    <option>Chọn Tỉnh/Thành phố</option>
                    <option>TP. Hồ Chí Minh</option>
                    <option>Hà Nội</option>
                    <option>Cà Mau</option>
                  </select>
                  <select className="p-3 border rounded-md" style={{ borderColor: '#e5e7eb' }}>
                    <option>Chọn Quận/Huyện</option>
                  </select>
                  <select className="p-3 border rounded-md" style={{ borderColor: '#e5e7eb' }}>
                    <option>Chọn Phường/Xã</option>
                  </select>
                </div>
              </div>

              <div className="mt-4">
                <label className="block text-sm mb-2">Ghi chú đơn hàng (tuỳ chọn)</label>
                <textarea 
                  rows={3}
                  className="w-full p-3 border rounded-md"
                  style={{ borderColor: '#e5e7eb' }}
                  placeholder="Ghi chú về đơn hàng, ví dụ: thời gian hay chỉ dẫn địa điểm giao hàng chi tiết hơn."
                />
              </div>
            </div>

            {/* Payment Methods */}
            <div className="bg-white rounded-lg shadow-sm p-6">
              <h2 className="mb-6" style={{ color: '#0A2647' }}>Phương thức thanh toán</h2>
              
              <div className="space-y-3">
                <label 
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                    paymentMethod === 'bank' ? 'border-[#00BCD4] bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="payment" 
                    value="bank"
                    checked={paymentMethod === 'bank'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <CreditCard className="w-5 h-5" style={{ color: '#0A2647' }} />
                  <span>Chuyển khoản ngân hàng</span>
                </label>

                <label 
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                    paymentMethod === 'ewallet' ? 'border-[#00BCD4] bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="payment" 
                    value="ewallet"
                    checked={paymentMethod === 'ewallet'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <Wallet className="w-5 h-5" style={{ color: '#0A2647' }} />
                  <span>Ví điện tử (Momo, ZaloPay)</span>
                </label>

                <label 
                  className={`flex items-center gap-3 p-4 border rounded-lg cursor-pointer ${
                    paymentMethod === 'cod' ? 'border-[#00BCD4] bg-blue-50' : 'border-gray-200'
                  }`}
                >
                  <input 
                    type="radio" 
                    name="payment" 
                    value="cod"
                    checked={paymentMethod === 'cod'}
                    onChange={(e) => setPaymentMethod(e.target.value)}
                    className="w-4 h-4"
                  />
                  <Banknote className="w-5 h-5" style={{ color: '#0A2647' }} />
                  <span>Thanh toán khi nhận hàng (COD)</span>
                </label>
              </div>

              {paymentMethod === 'bank' && (
                <div className="mt-4 p-4 bg-gray-50 rounded-lg">
                  <p className="text-sm text-gray-600 mb-2">
                    Quý khách vui lòng chuyển khoản theo thông tin sau:
                  </p>
                  <div className="text-sm space-y-1">
                    <p><strong>Ngân hàng:</strong> Vietcombank - Chi nhánh TP.HCM</p>
                    <p><strong>Số tài khoản:</strong> 1234567890</p>
                    <p><strong>Chủ tài khoản:</strong> Công ty VAM</p>
                    <p><strong>Nội dung:</strong> Thanh toán đơn hàng #[Mã đơn hàng]</p>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Order Summary */}
          <div>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <h3 className="mb-4" style={{ color: '#0A2647' }}>Đơn hàng của bạn</h3>
              
              <div className="space-y-3 mb-4 pb-4 border-b" style={{ borderColor: '#e5e7eb' }}>
                {orderItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm">
                    <span className="text-gray-600">
                      {item.name} <span className="text-gray-400">x{item.quantity}</span>
                    </span>
                    <span>{(item.price * item.quantity).toLocaleString('vi-VN')}đ</span>
                  </div>
                ))}
              </div>

              <div className="space-y-2 mb-4 pb-4 border-b" style={{ borderColor: '#e5e7eb' }}>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Tạm tính</span>
                  <span>{subtotal.toLocaleString('vi-VN')}đ</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Phí vận chuyển</span>
                  <span>{shipping.toLocaleString('vi-VN')}đ</span>
                </div>
              </div>

              <div className="flex justify-between mb-6">
                <span className="font-medium" style={{ color: '#0A2647' }}>Tổng cộng</span>
                <span className="text-xl font-bold" style={{ color: '#d4183d' }}>
                  {total.toLocaleString('vi-VN')}đ
                </span>
              </div>

              <button 
                onClick={() => {
                  alert('Đặt hàng thành công!');
                  onNavigate('home');
                }}
                className="w-full py-3 rounded-md text-white hover:opacity-90 transition-opacity"
                style={{ backgroundColor: '#00BCD4' }}
              >
                Xác nhận thanh toán
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
