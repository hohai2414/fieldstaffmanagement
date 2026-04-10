import React, { useContext, useState } from 'react';
import { AuthContext } from '../App';
import { users } from '../data/mockData';
import { MapPin, UserCheck, Shield } from 'lucide-react';

export default function Login() {
  const { setUser } = useContext(AuthContext);
  const [phone, setPhone] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    // Default to staff if actual logic was implemented here
    setUser(users.staff);
  };

  const loginAs = (role) => {
    setUser(users[role]);
  };

  return (
    <div className="login-container">
      <div className="card login-card">
        <div className="login-logo">
          <MapPin size={32} />
          <span>FieldManage Pro</span>
        </div>
        
        <form className="login-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label>Số điện thoại / Mã nhân viên</label>
            <input 
              type="text" 
              className="form-control" 
              placeholder="Nhập thông tin..." 
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="form-group">
            <label>Mật khẩu</label>
            <input 
              type="password" 
              className="form-control" 
              placeholder="••••••••" 
            />
          </div>
          <button type="submit" className="btn btn-primary" style={{ marginTop: '0.5rem', width: '100%', padding: '0.75rem' }}>
            Đăng nhập
          </button>
        </form>

        <div className="demo-roles">
          <h4>Mô phỏng Demo (Chọn quyền đăng nhập)</h4>
          <div className="demo-roles-buttons">
            <button className="btn btn-outline" onClick={() => loginAs('manager')}>
              <Shield size={18} /> Quản lý
            </button>
            <button className="btn btn-outline" onClick={() => loginAs('staff')}>
              <UserCheck size={18} /> Nhân viên
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
