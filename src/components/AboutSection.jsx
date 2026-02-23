import React, { useState } from 'react';

// 1. Letakkan konstanta/utilitas di luar fungsi komponen agar lebih efisien
const Icons = {
  Code: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="16 18 22 12 16 6"></polyline><polyline points="8 6 2 12 8 18"></polyline></svg>
  ),
  Rocket: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.71.79-1.81.2-2.55L4.5 16.5z"></path><path d="M15 15l-3.5 3.5L7 14l3.5-3.5L15 15z"></path><path d="M11.5 6.5l4-4L22 10l-4 4-6.5-7.5z"></path><path d="M15.5 8.5l1.5 1.5"></path><path d="M9 18l.5 3.5 2.5-1"></path><path d="M18 9l3.5.5-1 2.5"></path></svg>
  ),
  CheckCircle2: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"></path><path d="m9 12 2 2 4-4"></path></svg>
  ),
  Award: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="8" r="6"></circle><path d="M15.477 12.89 17 22l-5-3-5 3 1.523-9.11"></path></svg>
  ),
  Users: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>
  ),
  Zap: () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon></svg>
  )
};

// 2. Fungsi Komponen Utama
function AboutSection() {
  const [activeTab, setActiveTab] = useState('visi');

  const stats = [
    { label: 'Konten Edukatif', value: '250+', icon: <Icons.CheckCircle2 /> },
    { label: 'Anggota Aktif', value: '120+', icon: <Icons.Users /> },
    { label: 'Event Media', value: '15', icon: <Icons.Award /> },
    { label: 'Tahun Berdiri', value: '3 Thn', icon: <Icons.Zap /> },
  ];

  const content = {
    visi: {
      title: "Visi Kami",
      description: "Menjadi pusat informasi dan kreativitas digital terdepan bagi Pramuka Penegak, menciptakan generasi yang cakap media dan berintegritas.",
      points: ["Literasi Digital", "Informasi Akurat", "Kreativitas Tanpa Batas"]
    },
    misi: {
      title: "Misi Kami",
      description: "Mengembangkan potensi anggota melalui pelatihan multimedia, menyebarluaskan berita positif kepramukaan, dan berinovasi dalam penyampaian pesan edukatif.",
      points: ["Pelatihan Jurnalistik", "Produksi Konten Kreatif", "Kolaborasi Lintas Media"]
    }
  };

  return (
    <div className="min-h-screen bg-neutral-950 font-sans text-neutral-100 overflow-hidden relative">
      {/* Background Decorative Element (matching Hero overlap) */}
      <div className="absolute top-0 inset-x-0 h-40 bg-linear-to-b from-neutral-900 to-transparent opacity-50"></div>

      <section className="max-w-7xl mx-auto px-4 py-16 md:py-32 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-10 md:mb-16">
          <span className="bg-blue-600/90 text-white text-[10px] md:text-xs font-semibold px-2 py-1 rounded-sm uppercase tracking-wider mb-3 md:mb-4 inline-block">
            SIAPA KAMI
          </span>
          <h2 className="text-2xl md:text-5xl font-bold text-white mt-2 leading-tight">
            Mengenal Lebih Dekat <br /> <span className="text-blue-500">Unit Media Informasi.</span>
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 md:gap-16 items-center">
          {/* Visual Kiri */}
          <div className="relative group px-2 md:px-0">
            {/* Main Image Frame (matching the rugged/clean look) */}
            <div className="relative z-10 rounded-lg overflow-hidden shadow-2xl border border-neutral-800 transition-transform duration-500 group-hover:scale-[1.01]">
              <img 
                src="https://images.unsplash.com/photo-1533750349088-cd871a92f312?auto=format&fit=crop&w=800&q=80" 
                alt="Produksi Media" 
                className="w-full h-56 md:h-full object-cover"
              />
              {/* Overlay on Image */}
              <div className="absolute inset-0 bg-linear-to-t from-neutral-950/80 via-transparent to-transparent"></div>
            </div>
            
            {/* Floating Card (Dark Theme) - Sized for mobile and desktop */}
            <div className="absolute -bottom-4 -right-2 md:-bottom-6 md:-right-6 bg-blue-600 text-white p-4 md:p-6 rounded-md shadow-2xl z-20 flex flex-col items-center md:items-start animate-bounce-slow transform scale-90 md:scale-100">
              <div className="mb-1 md:mb-2 text-white"><Icons.Rocket /></div>
              <p className="font-bold text-sm md:text-lg uppercase">Impactful Media</p>
              <p className="text-[8px] md:text-[10px] opacity-80 text-blue-100 uppercase tracking-tighter">Inspirasi Setiap Hari</p>
            </div>

            {/* Glowing Blobs (Blue Theme) */}
            <div className="absolute -top-10 -left-10 w-32 h-32 md:w-40 md:h-40 bg-blue-600/20 rounded-full mix-blend-screen filter blur-3xl opacity-30 animate-blob"></div>
          </div>

          {/* Konten Kanan */}
          <div className="mt-8 lg:mt-0">
            <p className="text-sm md:text-lg text-neutral-400 leading-relaxed mb-8">
              Unit Media Informasi adalah wadah khusus bagi anggota Pramuka untuk mengeksplorasi dunia jurnalistik, desain grafis, dan videografi. Kami percaya bahwa setiap kegiatan kepramukaan memiliki cerita yang layak diceritakan secara modern.
            </p>

            {/* Tab Navigation (Matching Slider Dots Style) */}
            <div className="flex space-x-6 mb-6 border-b border-neutral-800 overflow-x-auto">
              {['visi', 'misi'].map((tab) => (
                <button 
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`pb-3 px-1 text-xs md:text-base font-semibold uppercase tracking-widest transition-all duration-300 relative whitespace-nowrap ${activeTab === tab ? 'text-blue-500' : 'text-neutral-500 hover:text-neutral-300'}`}
                >
                  {tab}
                  {activeTab === tab && (
                    <span className="absolute bottom-0 left-0 right-0 h-1 bg-blue-500 rounded-t-full"></span>
                  )}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="min-h-45 md:min-h-55">
              <h3 className="text-xl md:text-2xl font-bold mb-3 md:mb-4 text-white animate-fadeIn">{content[activeTab].title}</h3>
              <p className="text-sm md:text-base text-neutral-400 mb-6 animate-fadeIn leading-relaxed">{content[activeTab].description}</p>
              <ul className="grid grid-cols-1 gap-3 md:gap-4">
                {content[activeTab].points.map((point, idx) => (
                  <li key={idx} className="flex items-center space-x-3 text-neutral-300 animate-slideRight" style={{ animationDelay: `${idx * 100}ms` }}>
                    <div className="shrink-0 w-4 h-4 md:w-5 md:h-5 flex items-center justify-center rounded-full bg-blue-600/20 text-blue-500">
                       <svg className="w-2.5 h-2.5 md:w-3 md:h-3" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"></path></svg>
                    </div>
                    <span className="text-xs md:text-base font-medium">{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Statistik (Grid Dark Style) */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2 md:gap-8 mt-16 md:mt-24 bg-neutral-900/50 p-6 md:p-10 rounded-xl border border-neutral-800">
          {stats.map((stat, index) => (
            <div key={index} className={`text-center group px-1 py-4 ${index % 2 === 0 ? 'border-r border-neutral-800' : 'md:border-r'} last:border-0`}>
              <div className="inline-flex items-center justify-center w-8 h-8 md:w-10 md:h-10 bg-neutral-800 text-blue-500 rounded-md mb-3 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                {stat.icon}
              </div>
              <h4 className="text-xl md:text-4xl font-bold text-white block mb-0.5">{stat.value}</h4>
              <p className="text-[8px] md:text-xs font-semibold text-neutral-500 uppercase tracking-widest">{stat.label}</p>
            </div>
          ))}
        </div>

        {/* Action Button */}
        <div className="mt-16 md:mt-20 flex flex-col items-center justify-center text-center">
          <button className="w-full sm:w-auto bg-blue-500 hover:bg-blue-600 text-white text-xs md:text-base px-8 py-3.5 rounded-md font-bold transition-all transform hover:-translate-y-1 hover:shadow-[0_0_20px_rgba(59,130,246,0.4)] flex items-center justify-center space-x-2">
            <span>Gabung Bersama Kami</span>
            <div className="ml-2 scale-75 md:scale-100"><Icons.Code /></div>
          </button>
        </div>
      </section>

      {/* Footer-like Gradient */}
      <div className="absolute bottom-0 inset-x-0 h-64 bg-linear-to-t from-blue-600/10 to-transparent opacity-30 pointer-events-none"></div>

      <style>{`
        @keyframes blob {
          0%, 100% { transform: translate(0px, 0px) scale(1); }
          33% { transform: translate(20px, -30px) scale(1.1); }
          66% { transform: translate(-10px, 10px) scale(0.95); }
        }
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slideRight {
          from { opacity: 0; transform: translateX(-10px); }
          to { opacity: 1; transform: translateX(0); }
        }
        @keyframes bounce-slow {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-8px); }
        }
        .animate-blob { animation: blob 10s infinite alternate; }
        .animation-delay-2000 { animation-delay: 2s; }
        .animate-fadeIn { animation: fadeIn 0.6s ease-out forwards; }
        .animate-slideRight { animation: slideRight 0.5s ease-out forwards; }
        .animate-bounce-slow { animation: bounce-slow 4s infinite ease-in-out; }
      `}</style>
    </div>
  );
}

export default AboutSection;