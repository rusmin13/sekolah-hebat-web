
import React from 'react';

const Stats: React.FC = () => {
  const stats = [
    { label: 'Siswa Aktif', value: '1,200+', icon: 'fa-users', color: 'bg-blue-100 text-blue-600' },
    { label: 'Guru Berlisensi', value: '85+', icon: 'fa-user-tie', color: 'bg-green-100 text-green-600' },
    { label: 'Penghargaan', value: '150+', icon: 'fa-trophy', color: 'bg-amber-100 text-amber-600' },
    { label: 'Alumni Sukses', value: '5,000+', icon: 'fa-user-graduate', color: 'bg-indigo-100 text-indigo-600' },
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-12">
        {stats.map((stat, idx) => (
          <div key={idx} className="flex flex-col md:flex-row items-center gap-4 text-center md:text-left">
            <div className={`w-16 h-16 rounded-2xl flex items-center justify-center text-2xl ${stat.color}`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <div className="text-3xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-gray-500 font-medium">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Stats;
