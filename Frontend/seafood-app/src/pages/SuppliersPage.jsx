import { useState } from 'react';
import { Filter, SlidersHorizontal, MapPin } from 'lucide-react';
import { SupplierCard } from '../components/SupplierCard';


export function SuppliersPage({ onNavigate }) {
  const [showFilters, setShowFilters] = useState(true);

  const suppliers = [
    {
      id: '1',
      name: 'Hộ nuôi Hải Sản Phát Đạt',
      image: 'https://images.unsplash.com/photo-1645692396914-4ca9df38cce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhY3VsdHVyZSUyMGZhcm0lMjBwb25kfGVufDF8fHx8MTc3MjcxMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'Cà Mau',
      rating: 5,
      reviews: 128,
      certifications: ['VietGAP', 'GlobalGAP'],
      availableSupply: 'Tôm sú, Tôm thẻ - 20 tấn/tháng',
      verified: true
    },
    {
      id: '2',
      name: 'Hộ nuôi Thủy Sản Miền Tây',
      image: 'https://images.unsplash.com/photo-1703756292793-287f082d3a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBmYXJtaW5nJTIwYXNpYXxlbnwxfHx8fDE3NzI3MTE1NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'An Giang',
      rating: 5,
      reviews: 95,
      certifications: ['VietGAP', 'ASC'],
      availableSupply: 'Cá Tra, Cá Basa - 50 tấn/tháng',
      verified: true
    },
    {
      id: '3',
      name: 'Hộ nuôi Hải Phong',
      image: 'https://images.unsplash.com/photo-1645692396914-4ca9df38cce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhY3VsdHVyZSUyMGZhcm0lMjBwb25kfGVufDF8fHx8MTc3MjcxMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'Bạc Liêu',
      rating: 4,
      reviews: 67,
      certifications: ['VietGAP'],
      availableSupply: 'Tôm thẻ - 15 tấn/tháng',
      verified: false
    },
    {
      id: '4',
      name: 'Hộ nuôi Hải Sản Vạn Phát',
      image: 'https://images.unsplash.com/photo-1703756292793-287f082d3a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBmYXJtaW5nJTIwYXNpYXxlbnwxfHx8fDE3NzI3MTE1NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'Sóc Trăng',
      rating: 5,
      reviews: 143,
      certifications: ['VietGAP', 'GlobalGAP', 'ASC'],
      availableSupply: 'Tôm sú - 30 tấn/tháng',
      verified: true
    },
    {
      id: '5',
      name: 'Hộ nuôi Thủy Sản Đồng Bằng',
      image: 'https://images.unsplash.com/photo-1645692396914-4ca9df38cce3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhcXVhY3VsdHVyZSUyMGZhcm0lMjBwb25kfGVufDF8fHx8MTc3MjcxMTU0Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'Đồng Tháp',
      rating: 4,
      reviews: 82,
      certifications: ['VietGAP'],
      availableSupply: 'Cá Tra, Cá Basa - 40 tấn/tháng',
      verified: true
    },
    {
      id: '6',
      name: 'Hộ nuôi Hải Sản Nam Bộ',
      image: 'https://images.unsplash.com/photo-1703756292793-287f082d3a45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzaHJpbXAlMjBmYXJtaW5nJTIwYXNpYXxlbnwxfHx8fDE3NzI3MTE1NDZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      location: 'Kiên Giang',
      rating: 5,
      reviews: 76,
      certifications: ['VietGAP', 'GlobalGAP'],
      availableSupply: 'Cua, Ghẹ - 10 tấn/tháng',
      verified: true
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-6">
          <h1 className="mb-2" style={{ color: '#0A2647' }}>Tìm nguồn hải sản</h1>
          <p className="text-gray-600">Kết nối với các hộ nuôi và doanh nghiệp cung cấp hải sản uy tín</p>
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
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Loại nhà cung cấp</label>
                  <div className="space-y-2">
                    {['Hộ nuôi cá nhân', 'Doanh nghiệp', 'Hợp tác xã'].map((type) => (
                      <label key={type} className="flex items-center gap-2 text-sm text-gray-600">
                        <input type="checkbox" className="rounded" />
                        {type}
                      </label>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm mb-2" style={{ color: '#0A2647' }}>Chứng nhận</label>
                  <div className="space-y-2">
                    {['VietGAP', 'GlobalGAP', 'ASC', 'BAP'].map((cert) => (
                      <label key={cert} className="flex items-center gap-2 text-sm text-gray-600">
                        <input type="checkbox" className="rounded" />
                        {cert}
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
                    <option>Kiên Giang</option>
                  </select>
                </div>

                <div>
                  <label className="flex items-center gap-2 text-sm text-gray-600">
                    <input type="checkbox" className="rounded" />
                    Chỉ hiện đã xác thực
                  </label>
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
                Tìm thấy <span className="font-medium">{suppliers.length}</span> nhà cung cấp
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
                  <option>Đánh giá cao nhất</option>
                  <option>Sản lượng lớn nhất</option>
                  <option>Mới tham gia</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              {suppliers.map((supplier) => (
                <SupplierCard 
                  key={supplier.id} 
                  {...supplier} 
                  onClick={() => onNavigate('farm-profile', supplier.id)}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
