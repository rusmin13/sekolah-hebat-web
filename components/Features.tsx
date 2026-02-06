
import React from 'react';

const Features: React.FC = () => {
  const features = [
    {
      title: 'Kurikulum Global',
      desc: 'Menerapkan kurikulum Cambridge yang dipadukan dengan standar pendidikan nasional terbaru.',
      icon: 'fa-globe',
      color: 'indigo'
    },
    {
      title: 'Lab Teknologi',
      desc: 'Fasilitas komputer high-end, robotika, dan AI development center untuk kreativitas siswa.',
      icon: 'fa-microchip',
      color: 'cyan'
    },
    {
      title: 'Ekstrakurikuler',
      desc: 'Lebih dari 30 pilihan klub mulai dari seni, olahraga hingga sains luar angkasa.',
      icon: 'fa-basketball-ball',
      color: 'rose'
    },
    {
      title: 'Pendidikan Karakter',
      desc: 'Program khusus untuk membangun integritas, empati, dan kepemimpinan di setiap level.',
      icon: 'fa-heart',
      color: 'amber'
    },
    {
      title: 'Modern Library',
      desc: 'Perpustakaan digital dengan akses ke ribuan jurnal internasional dan ebook terbaru.',
      icon: 'fa-book-open',
      color: 'emerald'
    },
    {
      title: 'Smart Campus',
      desc: 'Keamanan 24 jam dengan sistem smart-card dan monitoring real-time untuk orang tua.',
      icon: 'fa-shield-alt',
      color: 'blue'
    }
  ];

  return (
    <div className="container mx-auto px-4">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {features.map((feature, idx) => (
          <div key={idx} className="bg-white p-8 rounded-3xl shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 group">
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-transform group-hover:scale-110 group-hover:rotate-3
              ${feature.color === 'indigo' ? 'bg-indigo-50 text-indigo-600' : 
                feature.color === 'cyan' ? 'bg-cyan-50 text-cyan-600' :
                feature.color === 'rose' ? 'bg-rose-50 text-rose-600' :
                feature.color === 'amber' ? 'bg-amber-50 text-amber-600' :
                feature.color === 'emerald' ? 'bg-emerald-50 text-emerald-600' :
                'bg-blue-50 text-blue-600'}`}>
              <i className={`fas ${feature.icon} text-2xl`}></i>
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-3">{feature.title}</h3>
            <p className="text-gray-600 leading-relaxed">{feature.desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Features;
