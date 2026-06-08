import { useState } from 'react';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { SupplyCard } from '../components/SupplyCard';


export function SupplyPage({ onNavigate }) {
  const [showFilters, setShowFilters] = useState(true);

  const supplyData = [
    {
      id: '1',
      species: 'Tôm sú',
      image: 'https://images.unsplash.com/photo-1759244566095-d6047dfde9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNocmltcCUyMHNlYWZvb2R8ZW58MXx8fHwxNzcyNjA3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '20-25 con/kg',
      harvestTime: '15/03/2026',
      quantity: '5 tấn',
      location: 'Cà Mau',
      farmerName: 'Nguyễn Văn A'
    },
    {
      id: '2',
      species: 'Cá Tra',
      image: 'https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZnJlc2glMjBtYXJrZXR8ZW58MXx8fHwxNzcyNzExNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '0.8-1.2 kg/con',
      harvestTime: '20/03/2026',
      quantity: '10 tấn',
      location: 'An Giang',
      farmerName: 'Trần Thị B'
    },
    {
      id: '3',
      species: 'Tôm thẻ chân trắng',
      image: 'https://images.unsplash.com/photo-1759244566095-d6047dfde9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNocmltcCUyMHNlYWZvb2R8ZW58MXx8fHwxNzcyNjA3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '60-70 con/kg',
      harvestTime: '10/03/2026',
      quantity: '3 tấn',
      location: 'Bạc Liêu',
      farmerName: 'Lê Văn C'
    },
    {
      id: '4',
      species: 'Cua biển',
      image: 'https://images.unsplash.com/photo-1609834272245-8ca8337f81f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmFiJTIwc2VhZm9vZCUyMGZyZXNofGVufDF8fHx8MTc3MjYzNTMzM3ww&ixlib=rb-4.1.0&q=80&w=1080',
      size: '300-400g/con',
      harvestTime: '12/03/2026',
      quantity: '2 tấn',
      location: 'Kiên Giang',
      farmerName: 'Phạm Văn D'
    },
    {
      id: '5',
      species: 'Tôm sú xuất khẩu',
      image: 'https://images.unsplash.com/photo-1759244566095-d6047dfde9c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVzaCUyMHNocmltcCUyMHNlYWZvb2R8ZW58MXx8fHwxNzcyNjA3NzAwfDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '15-20 con/kg',
      harvestTime: '18/03/2026',
      quantity: '8 tấn',
      location: 'Sóc Trăng',
      farmerName: 'Hoàng Văn E'
    },
    {
      id: '6',
      species: 'Cá Basa',
      image: 'https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZnJlc2glMjBtYXJrZXR8ZW58MXx8fHwxNzcyNzExNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '1.0-1.5 kg/con',
      harvestTime: '22/03/2026',
      quantity: '15 tấn',
      location: 'Đồng Tháp',
      farmerName: 'Võ Thị F'
    },
    {
      id: '7',
      species: 'Mực ống',
      image: 'https://images.unsplash.com/photo-1762305195844-94479ea6aca4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcXVpZCUyMGZyZXNoJTIwc2VhZm9vZHxlbnwxfHx8fDE3NzI3MTE1NDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '200-300g/con',
      harvestTime: '08/03/2026',
      quantity: '1 tấn',
      location: 'Vũng Tàu',
      farmerName: 'Đặng Văn G'
    },
    {
      id: '8',
      species: 'Cá Điêu Hồng',
      image: 'https://images.unsplash.com/photo-1674066620888-4878aad91094?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmaXNoJTIwZnJlc2glMjBtYXJrZXR8ZW58MXx8fHwxNzcyNzExNTQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
      size: '500-700g/con',
      harvestTime: '25/03/2026',
      quantity: '6 tấn',
      location: 'Tiền Giang',
      farmerName: 'Bùi Văn H'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="mb-2" style={{ color: '#0A2647' }}>Sản lượng hải sản</h1>
          <p className="text-gray-600">Tìm nguồn hải sản chất lượng từ các hộ nuôi uy tín</p>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filter */}
          <div className={`${showFilters ? 'block' : 'hidden'} lg:block w-full lg:w-64 flex-shrink-0`}>
            <div className="bg-white rounded-lg shadow-sm p-6 sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="flex items-center gap-2" style={{ color: '#0A2647' }}>
                  <Filter className="w-5 h-5" />
                  Bộ lọc
                </h3>
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Loại hải sản</label>
                  <div className="space-y-2">
                    {['Tôm', 'Cá', 'Cua', 'Mực', 'Khác'].map((type) => (
                      <label key={type} className="flex items-center gap-2 text-sm text-gray-600">
                        <input type="checkbox" className="rounded" style={{ color: '#00BCD4' }} />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Địa điểm</label>
                  <select className="w-full p-2 border rounded-md text-sm" style={{ borderColor: '#e5e7eb' }}>
                    <option>Tất cả tỉnh thành</option>
                    <option>Cà Mau</option>
                    <option>Bạc Liêu</option>
                    <option>Sóc Trăng</option>
                    <option>An Giang</option>
                    <option>Đồng Tháp</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Thời gian thu hoạch</label>
                  <input 
                    type="date" 
                    className="w-full p-2 border rounded-md text-sm" 
                    style={{ borderColor: '#e5e7eb' }}
                  />
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Sản lượng tối thiểu</label>
                  <input 
                    type="number" 
                    placeholder="Nhập số tấn"
                    className="w-full p-2 border rounded-md text-sm" 
                    style={{ borderColor: '#e5e7eb' }}
                  />
                </div>

                <button 
                  className="w-full py-2 rounded-md text-white"
                  style={{ backgroundColor: '#0A2647' }}
                >
                  Áp dụng
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            <div className="flex items-center justify-between mb-6">
              <p className="text-sm text-gray-600">
                Tìm thấy <span className="font-medium">{supplyData.length}</span> sản lượng
              </p>
              <div className="flex items-center gap-4">
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden flex items-center gap-2 px-4 py-2 border rounded-md text-sm"
                  style={{ borderColor: '#0A2647', color: '#0A2647' }}
                >
                  <SlidersHorizontal className="w-4 h-4" />
                  Bộ lọc
                </button>
                <select className="p-2 border rounded-md text-sm" style={{ borderColor: '#e5e7eb' }}>
                  <option>Mới nhất</option>
                  <option>Sản lượng cao</option>
                  <option>Thu hoạch sớm nhất</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {supplyData.map((supply) => (
                <SupplyCard key={supply.id} {...supply} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
