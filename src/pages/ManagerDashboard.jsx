import React, { useContext } from 'react';
import { AuthContext } from '../App';
import { LogOut, Users, Map as MapIcon, BarChart3, Settings, AlertTriangle } from 'lucide-react';
import { staffStats, mockPayroll, attendanceTrends } from '../data/mockData';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

// Fix leaflet icon default issue
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: require('leaflet/dist/images/marker-icon-2x.png'),
  iconUrl: require('leaflet/dist/images/marker-icon.png'),
  shadowUrl: require('leaflet/dist/images/marker-shadow.png'),
});

export default function ManagerDashboard() {
  const { user, setUser } = useContext(AuthContext);

  const handleLogout = () => setUser(null);

  return (
    <div className="manager-layout">
      {/* Sidebar */}
      <aside className="manager-sidebar">
        <div className="manager-sidebar-header">
          <MapIcon size={28} />
          <span>FieldManage Pro</span>
        </div>
        <nav className="manager-nav">
          <a href="#" className="manager-nav-item active"><BarChart3 size={20} /> Dashboard</a>
          <a href="#" className="manager-nav-item"><Users size={20} /> Nhân sự & Lương</a>
          <a href="#" className="manager-nav-item"><MapIcon size={20} /> Bản đồ Realtime</a>
          <a href="#" className="manager-nav-item"><AlertTriangle size={20} /> Xin phép / Tăng ca</a>
          <a href="#" className="manager-nav-item"><Settings size={20} /> Cấu hình</a>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="manager-main">
        <header className="manager-header">
          <div style={{ fontSize: '1.25rem', fontWeight: 'bold' }}>Tổng quan hệ thống</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
            <span style={{ fontWeight: 500 }}>{user.name}</span>
            <img src={user.avatar} alt="Avatar" style={{ width: '36px', height: '36px', borderRadius: '50%' }} />
            <button className="btn btn-outline" onClick={handleLogout}><LogOut size={16} /> Thoát</button>
          </div>
        </header>

        <div className="manager-content" style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* KPI Cards */}
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: '1.5rem' }}>
            <div className="card">
              <div className="text-muted">Tổng nhân sự</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold' }}>{staffStats.total}</div>
            </div>
            <div className="card bg-success-light" style={{ borderColor: 'var(--success)' }}>
              <div className="text-success">Đã Check-in</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--success)' }}>{staffStats.present}</div>
            </div>
            <div className="card bg-warning-light" style={{ borderColor: 'var(--warning)' }}>
              <div className="text-warning">Đi muộn</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--warning)' }}>{staffStats.late}</div>
            </div>
            <div className="card bg-danger-light" style={{ borderColor: 'var(--danger)' }}>
              <div className="text-danger">Vắng mặt</div>
              <div style={{ fontSize: '2rem', fontWeight: 'bold', color: 'var(--danger)' }}>{staffStats.absent}</div>
            </div>
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '2fr 1fr', gap: '1.5rem' }}>
            {/* Chart */}
            <div className="card">
              <h3 style={{ marginBottom: '1rem' }}>Sự tham gia tuần này</h3>
              <div style={{ height: '300px' }}>
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceTrends}>
                    <CartesianGrid strokeDasharray="3 3" />
                    <XAxis dataKey="name" />
                    <YAxis />
                    <Tooltip />
                    <Bar dataKey="present" fill="var(--success)" name="Có mặt" />
                    <Bar dataKey="late" fill="var(--warning)" name="Đi muộn" />
                    <Bar dataKey="absent" fill="var(--danger)" name="Vắng" />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Live Map Preview */}
            <div className="card" style={{ padding: 0, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <h3 style={{ padding: '1.25rem', borderBottom: '1px solid var(--border-color)', margin: 0 }}>Giam sát Real-time</h3>
              <div style={{ flex: 1, minHeight: '300px' }}>
                <MapContainer center={[10.762622, 106.660172]} zoom={12} style={{ height: '100%', width: '100%' }}>
                  <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                  <Marker position={[10.7744, 106.7023]}>
                    <Popup>Nhân viên A<br/>Đang làm việc</Popup>
                  </Marker>
                  <Marker position={[10.7303, 106.7029]}>
                    <Popup>Nhân viên B<br/>Vừa check-in</Popup>
                  </Marker>
                  <Circle center={[10.762622, 106.660172]} radius={2000} pathOptions={{ color: 'var(--primary-color)' }} />
                </MapContainer>
              </div>
            </div>
          </div>

          {/* Payroll / Employees Table */}
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Bảng Lương Dự Kiến (Tháng này)</h3>
            <div style={{ overflowX: 'auto' }}>
              <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--border-color)', backgroundColor: 'var(--secondary-color)' }}>
                    <th style={{ padding: '0.75rem' }}>Mã/Tên</th>
                    <th style={{ padding: '0.75rem' }}>Vai trò</th>
                    <th style={{ padding: '0.75rem' }}>Ngày công</th>
                    <th style={{ padding: '0.75rem' }}>Lương CB</th>
                    <th style={{ padding: '0.75rem' }}>Phụ cấp</th>
                    <th style={{ padding: '0.75rem' }}>KPI/Thưởng</th>
                    <th style={{ padding: '0.75rem' }}>Khấu trừ</th>
                    <th style={{ padding: '0.75rem' }}>Thực lãnh</th>
                  </tr>
                </thead>
                <tbody>
                  {mockPayroll.map(emp => (
                    <tr key={emp.id} style={{ borderBottom: '1px solid var(--border-color)' }}>
                      <td style={{ padding: '0.75rem', fontWeight: 500 }}>{emp.name}</td>
                      <td style={{ padding: '0.75rem' }}>{emp.role}</td>
                      <td style={{ padding: '0.75rem' }}>{emp.days}</td>
                      <td style={{ padding: '0.75rem' }}>{emp.base.toLocaleString()}đ</td>
                      <td style={{ padding: '0.75rem' }}>{emp.allowance.toLocaleString()}đ</td>
                      <td style={{ padding: '0.75rem', color: 'var(--success)' }}>+{emp.kpi.toLocaleString()}đ</td>
                      <td style={{ padding: '0.75rem', color: 'var(--danger)' }}>-{emp.deduction.toLocaleString()}đ</td>
                      <td style={{ padding: '0.75rem', fontWeight: 'bold' }}>{emp.total.toLocaleString()}đ</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </main>
    </div>
  );
}
