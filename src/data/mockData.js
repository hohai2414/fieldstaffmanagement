export const users = {
  manager: {
    id: 1,
    name: 'Nguyễn Văn Quản',
    role: 'manager',
    avatar: 'https://i.pravatar.cc/150?u=1'
  },
  staff: {
    id: 2,
    name: 'Trần Thị Field',
    role: 'staff',
    avatar: 'https://i.pravatar.cc/150?u=2',
    kpi: 85,
    checkedIn: false
  }
};

export const staffStats = {
  total: 45,
  present: 38,
  late: 5,
  absent: 2
};

export const todaysTasks = [
  {
    id: 101,
    title: 'Ghé thăm đại lý số 1',
    address: '123 Nguyễn Văn Linh, Quận 7',
    lat: 10.7303,
    lng: 106.7029,
    status: 'completed',
    time: '08:30 AM'
  },
  {
    id: 102,
    title: 'Khảo sát điểm bán A',
    address: '456 Lê Lợi, Quận 1',
    lat: 10.7744,
    lng: 106.7023,
    status: 'pending',
    time: '10:00 AM'
  },
  {
    id: 103,
    title: 'Gặp gỡ NPP miền Nam',
    address: '789 Võ Văn Kiệt, Quận 5',
    lat: 10.7580,
    lng: 106.6668,
    status: 'pending',
    time: '14:00 PM'
  }
];

export const mockPayroll = [
  { id: 1, name: 'Trần Thị Field', role: 'Sales', days: 22, base: 8000000, allowance: 1500000, kpi: 1000000, deduction: 0, total: 10500000 },
  { id: 2, name: 'Lê Văn Nhanh', role: 'Delivery', days: 25, base: 7500000, allowance: 2000000, kpi: 0, deduction: 150000, total: 9350000 },
  { id: 3, name: 'Phạm Supervisor', role: 'PG', days: 15, base: 5000000, allowance: 500000, kpi: 500000, deduction: 0, total: 6000000 },
];

export const attendanceTrends = [
  { name: 'T2', present: 40, late: 2, absent: 3 },
  { name: 'T3', present: 42, late: 1, absent: 2 },
  { name: 'T4', present: 38, late: 5, absent: 2 },
  { name: 'T5', present: 43, late: 2, absent: 0 },
  { name: 'T6', present: 41, late: 3, absent: 1 },
  { name: 'T7', present: 35, late: 0, absent: 10 },
];
