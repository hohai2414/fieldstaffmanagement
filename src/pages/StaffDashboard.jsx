import React, { useContext, useState } from 'react';
import { AuthContext } from '../App';
import { LogOut, Home, ListTodo, MapPin, User, Camera, CheckCircle } from 'lucide-react';
import { todaysTasks } from '../data/mockData';
import { MapContainer, TileLayer, Marker, Popup, Circle } from 'react-leaflet';
import L from 'leaflet';

export default function StaffDashboard() {
  const { user, setUser } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('home');
  const [checkedIn, setCheckedIn] = useState(user.checkedIn || false);

  const handleLogout = () => setUser(null);

  const handleCheckIn = () => {
    setCheckedIn(true);
    alert('Đã Check-in thành công tại vị trí hiện tại!');
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="card" style={{ display: 'flex', alignItems: 'center', gap: '1rem' }}>
              <img src={user.avatar} alt="Avatar" style={{ width: '64px', height: '64px', borderRadius: '50%' }} />
              <div>
                <h3 style={{ margin: 0 }}>{user.name}</h3>
                <div className="text-muted" style={{ fontSize: '0.875rem' }}>Sales Thị Trường</div>
              </div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div className="card text-center">
                <div className="text-muted" style={{ fontSize: '0.875rem' }}>Tổng điểm ghé</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{todaysTasks.length}</div>
              </div>
              <div className="card text-center">
                <div className="text-muted" style={{ fontSize: '0.875rem' }}>Đã hoàn thành</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--success)' }}>
                  {todaysTasks.filter(t => t.status === 'completed').length}
                </div>
              </div>
            </div>

            <div className="card">
              <h4 style={{ marginBottom: '1rem' }}>Công việc tiếp theo</h4>
              {todaysTasks.filter(t => t.status === 'pending').slice(0, 1).map(task => (
                <div key={task.id} style={{ padding: '0.75rem', border: '1px solid var(--border-color)', borderRadius: 'var(--radius-md)' }}>
                  <div style={{ fontWeight: 'bold', marginBottom: '0.25rem' }}>{task.title}</div>
                  <div className="text-muted" style={{ fontSize: '0.875rem', marginBottom: '0.5rem' }}>{task.address}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <span style={{ fontSize: '0.875rem', color: 'var(--primary-color)' }}>{task.time}</span>
                    <button className="btn btn-outline" style={{ padding: '0.25rem 0.5rem', fontSize: '0.875rem' }}>Chi tiết</button>
                  </div>
                </div>
              ))}
            </div>

            <button className="btn btn-outline" style={{ width: '100%' }} onClick={handleLogout}>
              <LogOut size={18} /> Đăng xuất
            </button>
          </div>
        );
      
      case 'tasks':
        return (
          <div className="card" style={{ minHeight: '400px' }}>
            <h3 style={{ marginBottom: '1rem' }}>Lộ trình hôm nay</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {todaysTasks.map(task => (
                <div key={task.id} style={{ display: 'flex', gap: '1rem', paddingBottom: '1rem', borderBottom: '1px solid var(--border-color)' }}>
                  <div style={{ color: task.status === 'completed' ? 'var(--success)' : 'var(--text-muted)' }}>
                    <CheckCircle />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontWeight: 'bold', textDecoration: task.status === 'completed' ? 'line-through' : 'none' }}>
                      {task.title}
                    </div>
                    <div className="text-muted" style={{ fontSize: '0.875rem' }}>{task.address}</div>
                    <div style={{ marginTop: '0.5rem', display: 'flex', gap: '0.5rem' }}>
                      {task.status !== 'completed' && (
                        <button className="btn btn-primary" style={{ padding: '0.25rem 0.5rem', fontSize: '0.75rem' }}>Báo cáo</button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'checkin':
        return (
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ textAlign: 'center' }}>Chấm công Hiện trường</h3>
            
            <div style={{ height: '200px', borderRadius: 'var(--radius-md)', overflow: 'hidden' }}>
              <MapContainer center={[10.7744, 106.7023]} zoom={15} style={{ height: '100%', width: '100%', zIndex: 1 }}>
                <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />
                <Marker position={[10.7744, 106.7023]}>
                  <Popup>Vị trí của bạn</Popup>
                </Marker>
                <Circle center={[10.7744, 106.7023]} radius={100} pathOptions={{ color: 'var(--success)' }} />
              </MapContainer>
            </div>

            {!checkedIn ? (
              <>
                <div style={{ padding: '1rem', border: '1px dashed var(--border-color)', borderRadius: 'var(--radius-md)', textAlign: 'center', backgroundColor: 'var(--secondary-color)' }}>
                  <Camera size={32} color="var(--text-muted)" style={{ marginBottom: '0.5rem' }} />
                  <div className="text-muted" style={{ fontSize: '0.875rem' }}>Chụp ảnh xác thực (Bắt buộc)</div>
                </div>

                <button className="btn btn-primary" style={{ padding: '1rem', fontSize: '1.1rem' }} onClick={handleCheckIn}>
                  <MapPin size={20} /> CHECK-IN VÀO CA
                </button>
              </>
            ) : (
              <div style={{ textAlign: 'center', padding: '2rem 1rem' }}>
                <CheckCircle size={48} color="var(--success)" style={{ margin: '0 auto 1rem auto' }} />
                <h4>Bạn đã Check-in!</h4>
                <p className="text-muted">Thời gian: {new Date().toLocaleTimeString()}</p>
                <button className="btn btn-outline" style={{ marginTop: '1rem', color: 'var(--danger)', borderColor: 'var(--danger)' }} onClick={() => setCheckedIn(false)}>
                  CHECK-OUT KẾT THÚC
                </button>
              </div>
            )}
          </div>
        );

      case 'account':
        return (
          <div className="card">
            <h3 style={{ marginBottom: '1rem' }}>Cá nhân & Lương</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
              <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>Hồ sơ nhân viên</button>
              <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>Đăng ký nghỉ phép</button>
              <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>Đăng ký tăng ca</button>
              <button className="btn btn-outline" style={{ justifyContent: 'flex-start' }}>Xem phiếu lương tháng này</button>
              <button className="btn btn-outline" style={{ justifyContent: 'flex-start', color: 'var(--danger)', borderColor: 'var(--danger)', marginTop: '1rem' }} onClick={handleLogout}>Đăng xuất</button>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="mobile-layout">
      <header className="mobile-header">
        <h2 style={{ margin: 0, fontSize: '1.25rem' }}>FieldManage Pro</h2>
      </header>

      <main className="mobile-content">
        {renderContent()}
      </main>

      <nav className="bottom-nav">
        <div className={`bottom-nav-item ${activeTab === 'home' ? 'active' : ''}`} onClick={() => setActiveTab('home')}>
          <Home size={24} />
          <span>Home</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'tasks' ? 'active' : ''}`} onClick={() => setActiveTab('tasks')}>
          <ListTodo size={24} />
          <span>Tuyến đi</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'checkin' ? 'active' : ''}`} onClick={() => setActiveTab('checkin')}>
          <div style={{ 
            backgroundColor: 'var(--primary-color)', 
            color: 'white', 
            borderRadius: '50%', 
            padding: '10px', 
            marginTop: '-24px',
            boxShadow: 'var(--shadow-md)',
            border: '4px solid var(--white)'
          }}>
            <MapPin size={24} />
          </div>
          <span style={{ color: 'var(--primary-color)' }}>Chấm công</span>
        </div>
        <div className={`bottom-nav-item ${activeTab === 'account' ? 'active' : ''}`} onClick={() => setActiveTab('account')}>
          <User size={24} />
          <span>Cá nhân</span>
        </div>
      </nav>
    </div>
  );
}
