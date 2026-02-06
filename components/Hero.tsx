
import React from 'react';

const Hero: React.FC = () => {
  return (
    <div className="relative h-screen min-h-[700px] flex items-center pt-20 overflow-hidden">
      {/* Background Image with Overlay */}
      <div 
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{ backgroundImage: 'url("https://picsum.photos/id/1/1920/1080")' }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-indigo-900/90 to-black/40"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-3xl text-white">
          <span className="inline-block py-1 px-4 rounded-full bg-indigo-500/20 border border-indigo-400/30 text-indigo-300 font-medium mb-6 backdrop-blur-sm">
            #1 Sekolah Berbasis Teknologi di Jakarta
          </span>
          <h1 className="text-5xl md:text-7xl font-extrabold mb-6 leading-tight">
            Membangun Masa Depan <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400">
              Tanpa Batas.
            </span>
          </h1>
          <p className="text-lg md:text-xl text-gray-300 mb-8 max-w-xl">
            Di Sekolah Hebat, kami menggabungkan standar pendidikan internasional dengan kearifan lokal untuk mencetak generasi yang cerdas, inovatif, dan berakhlak mulia.
          </p>
          <div className="flex flex-col sm:flex-row gap-4">
            <button className="bg-indigo-600 hover:bg-indigo-700 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all transform hover:-translate-y-1 shadow-xl flex items-center justify-center gap-2">
              Mulai Belajar <i className="fas fa-arrow-right text-sm"></i>
            </button>
            <button className="bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2">
              <i className="fas fa-play-circle"></i> Tonton Video
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Element */}
      <div className="absolute bottom-10 right-10 hidden lg:block animate-bounce">
        <div className="glass-effect p-6 rounded-2xl shadow-2xl flex items-center gap-4">
          <div className="w-12 h-12 bg-amber-400 rounded-full flex items-center justify-center">
            <i className="fas fa-star text-white text-xl"></i>
          </div>
          <div>
            <div className="font-bold text-gray-900">Akreditasi A+</div>
            <div className="text-sm text-gray-500">Standar Internasional</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
