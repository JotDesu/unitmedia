import React, { useState } from "react";
import { Calendar, MapPin, ArrowRight } from "lucide-react";

function ActivitySection() {
  // Data aktivitas organisasi (Mock data)
  const activities = [
    {
      id: 1,
      title: "Seminar Teknologi Nasional 2024",
      category: "Pendidikan",
      date: "15 Mei 2024",
      location: "Aula Utama Universitas",
      description:
        "Diskusi panel mengenai masa depan AI di Indonesia bersama para ahli industri ternama.",
      image:
        "https://images.unsplash.com/photo-1540575861501-7ad060e39fe5?auto=format&fit=crop&q=80&w=800",
      stats: { participants: 250 },
    },
    {
      id: 2,
      title: "Workshop Desain UI/UX",
      category: "Workshop",
      date: "22 Juni 2024",
      location: "Laboratorium Komputer",
      description:
        "Pelatihan intensif pembuatan desain antarmuka pengguna yang inklusif dan modern.",
      image:
        "https://images.unsplash.com/photo-1531482615713-2afd69097998?auto=format&fit=crop&q=80&w=800",
      stats: { participants: 40 },
    },
    {
      id: 3,
      title: "Bakti Sosial & Donor Darah",
      category: "Sosial",
      date: "10 Juli 2024",
      location: "Gedung Serbaguna",
      description:
        "Kegiatan rutin kemanusiaan untuk membantu sesama melalui donor darah dan pembagian sembako.",
      image:
        "https://images.unsplash.com/photo-1532629345422-7515f3d16bb8?auto=format&fit=crop&q=80&w=800",
      stats: { participants: 100 },
    },
    {
      id: 4,
      title: "Lomba Inovasi Startup",
      category: "Kompetisi",
      date: "05 Agustus 2024",
      location: "Creative Hub Jakarta",
      description:
        "Ajang kompetisi ide bisnis kreatif bagi mahasiswa untuk memperebutkan pendanaan awal.",
      image:
        "https://images.unsplash.com/photo-1515187029135-18ee286d815b?auto=format&fit=crop&q=80&w=800",
      stats: { participants: 15 },
    },
  ];

  const [activeFilter, setActiveFilter] = useState("Semua");
  const filters = ["Semua", "Pendidikan", "Workshop", "Sosial", "Kompetisi"];

  const filteredActivities =
    activeFilter === "Semua"
      ? activities
      : activities.filter((act) => act.category === activeFilter);

  return (
    <section className="py-24 bg-neutral-950 text-white font-sans overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        {/* Header Section - Centered */}
        <div className="mb-16 animate-fadeIn text-center flex flex-col items-center">
          <div className="flex items-center gap-3 mb-4">
            <div className="h-0.5 w-8 bg-blue-500 rounded-full"></div>
            <h2 className="text-blue-500 font-bold tracking-[0.2em] uppercase text-[10px] md:text-xs">
              Jejak Langkah Kami
            </h2>
            <div className="h-0.5 w-8 bg-blue-500 rounded-full"></div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
            Aktivitas Terkini
          </h1>
          <p className="max-w-2xl text-neutral-400 text-sm md:text-lg leading-relaxed opacity-80">
            Wadah kreativitas Pramuka Penegak dalam menyampaikan informasi
            melalui kegiatan nyata yang inspiratif dan inovatif.
          </p>
        </div>

        {/* Filter Buttons - Centered */}
        <div className="flex flex-wrap justify-center gap-3 mb-16">
          {filters.map((filter) => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-7 py-2.5 rounded-full text-xs md:text-sm font-bold tracking-wide transition-all duration-300 border ${
                activeFilter === filter
                  ? "bg-blue-500 border-blue-500 text-white shadow-[0_0_20px_rgba(59,130,246,0.4)] scale-105"
                  : "bg-transparent border-white/10 text-neutral-500 hover:border-white/30 hover:text-white"
              }`}
            >
              {filter}
            </button>
          ))}
        </div>

        {/* Activities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {filteredActivities.map((activity) => (
            <div
              key={activity.id}
              className="group relative bg-neutral-900/40 rounded-3xl overflow-hidden border border-white/5 hover:border-blue-500/30 transition-all duration-500 flex flex-col sm:flex-row shadow-2xl"
            >
              {/* Image Container */}
              <div className="relative w-full sm:w-2/5 h-60 sm:h-auto overflow-hidden">
                <img
                  src={activity.image}
                  alt={activity.title}
                  className="w-full h-full object-cover grayscale-30 group-hover:grayscale-0 group-hover:scale-110 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-linear-to-t from-neutral-950/90 via-transparent to-transparent"></div>
                <div className="absolute top-4 left-4">
                  <span className="bg-blue-600/90 backdrop-blur-md text-white px-3 py-1 rounded-full text-[9px] font-black uppercase tracking-widest shadow-lg">
                    {activity.category}
                  </span>
                </div>
              </div>

              {/* Content Container */}
              <div className="p-7 sm:w-3/5 flex flex-col justify-between bg-neutral-900/20">
                <div>
                  <div className="flex items-center gap-4 text-[10px] text-neutral-500 mb-4 uppercase tracking-[0.15em] font-bold">
                    <span className="flex items-center">
                      <Calendar className="w-3.5 h-3.5 mr-2 text-blue-500" />
                      {activity.date}
                    </span>
                    <span className="flex items-center">
                      <MapPin className="w-3.5 h-3.5 mr-2 text-blue-500" />
                      {activity.location}
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3 group-hover:text-blue-500 transition-colors leading-tight">
                    {activity.title}
                  </h3>

                  <p className="text-neutral-400 text-sm leading-relaxed line-clamp-2 opacity-70 group-hover:opacity-100 transition-opacity">
                    {activity.description}
                  </p>
                </div>

                <div className="mt-8 pt-5 border-t border-white/5 flex items-center justify-between">
                  <div className="flex flex-col">
                    <span className="text-[9px] text-neutral-600 uppercase font-black tracking-widest">
                      Peserta
                    </span>
                    <span className="text-base font-bold text-white group-hover:text-blue-500 transition-colors">
                      {activity.stats.participants}+
                    </span>
                  </div>

                  <button className="flex items-center gap-2 text-white text-[11px] font-black tracking-widest hover:text-blue-500 transition-all group/btn uppercase">
                    Selengkapnya
                    <ArrowRight className="w-4 h-4 group-hover/btn:translate-x-1.5 transition-transform text-blue-500" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredActivities.length === 0 && (
          <div className="text-center py-24 bg-neutral-900/10 rounded-[2.5rem] border border-dashed border-white/5">
            <p className="text-neutral-600 italic tracking-wide text-sm">
              Belum ada aktivitas yang dipublikasikan dalam kategori ini.
            </p>
          </div>
        )}

        {/* Call to Action - Dark Styled */}
        <div className="mt-20 relative rounded-3xl p-8 md:p-16 overflow-hidden border border-white/5 bg-linear-to-br from-blue-600 to-blue-800">
          <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="text-center md:text-left">
              <h3 className="text-2xl md:text-4xl font-bold text-white mb-4">
                Siap Berkolaborasi?
              </h3>
              <p className="text-blue-100/80 max-w-md text-sm md:text-base leading-relaxed">
                Jadilah bagian dari perjalanan digital kami selanjutnya.
                Daftarkan diri Anda sebagai relawan atau kontributor.
              </p>
            </div>
            <button className="bg-white text-blue-600 px-10 py-4 rounded-full font-black text-sm hover:bg-neutral-100 transition-all hover:scale-105 shadow-2xl">
              HUBUNGI KAMI
            </button>
          </div>
          {/* Decorative shapes like Hero */}
          <div className="absolute top-0 right-0 -translate-y-1/2 translate-x-1/2 w-80 h-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-0 translate-y-1/2 -translate-x-1/2 w-64 h-64 bg-black/20 rounded-full blur-2xl"></div>
        </div>
      </div>

      <style>{`
        @keyframes fadeIn {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fadeIn {
          animation: fadeIn 1s ease-out forwards;
        }
      `}</style>
    </section>
  );
}

export default ActivitySection;
