import React from "react";
import {
  Mail,
  Phone,
  MapPin,
  Instagram,
  Youtube,
  Twitter,
  Facebook,
  ArrowUpRight,
} from "lucide-react";

function Footer() {
  const currentYear = new Date().getFullYear();

  const footerLinks = {
    organisasi: [
      { name: "Tentang Kami", href: "#" },
      { name: "Visi & Misi", href: "#" },
      { name: "Struktur Organisasi", href: "#" },
      { name: "Program Kerja", href: "#" },
      { name: "Berita & Artikel", href: "#" },
    ],
  };

  return (
    <footer className="relative bg-neutral-950 text-white font-sans border-t border-white/5 pt-14 pb-8 overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Brand Section */}
          <div className="lg:col-span-5 flex flex-col items-start">
            <div className="flex items-center gap-2 mb-6 group cursor-pointer">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(37,99,235,0.3)] group-hover:scale-110 transition-transform">
                <span className="font-black text-white text-xl">M</span>
              </div>
              <span className="text-xl font-black tracking-tighter text-white uppercase">
                Unit Media{" "}
                <span className="text-blue-500 font-normal italic">
                  Informasi
                </span>
              </span>
            </div>

            <p className="text-neutral-400 text-sm leading-relaxed mb-8 opacity-80 max-w-md">
              Wadah kreativitas Pramuka Penegak dalam menyampaikan informasi
              yang inspiratif, edukatif, dan inovatif melalui kacamata digital
              modern.
            </p>

            <div className="flex gap-4">
              {[Instagram, Youtube, Twitter, Facebook].map((Icon, index) => (
                <a
                  key={index}
                  href="#"
                  className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-blue-500 hover:bg-blue-500/10 transition-all duration-300"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Links Section */}
          <div className="lg:col-span-3">
            <h4 className="text-white font-black text-[11px] tracking-[0.2em] uppercase mb-6">
              Navigasi
            </h4>
            <ul className="space-y-4">
              {footerLinks.organisasi.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-neutral-400 text-sm hover:text-blue-500 transition-colors flex items-center group"
                  >
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Section */}
          <div className="lg:col-span-4">
            <h4 className="text-white font-black text-[11px] tracking-[0.2em] uppercase mb-6">
              Hubungi Kami
            </h4>
            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="mt-1 p-2 bg-neutral-900 rounded-lg text-blue-500">
                  <MapPin size={16} />
                </div>
                <p className="text-neutral-400 text-sm leading-relaxed">
                  Kwarcab Garut <br />
                  Jl. sfsfsfsfsf
                </p>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-neutral-900 rounded-lg text-blue-500">
                  <Mail size={16} />
                </div>
                <a
                  href="mailto:info@unitmedia.org"
                  className="text-neutral-400 text-sm hover:text-white transition-colors"
                >
                  info@unitmedia.org
                </a>
              </div>

              <div className="flex items-center gap-4">
                <div className="p-2 bg-neutral-900 rounded-lg text-blue-500">
                  <Phone size={16} />
                </div>
                <a
                  href="tel:+628123456789"
                  className="text-neutral-400 text-sm hover:text-white transition-colors"
                >
                  +62 812 3456 789
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-neutral-500 text-[10px] md:text-xs font-medium tracking-widest uppercase">
            © {currentYear} UNIT MEDIA INFORMASI. ALL RIGHTS RESERVED.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="group flex items-center gap-2 text-neutral-500 hover:text-white transition-colors text-[10px] font-black tracking-[0.15em] uppercase"
          >
            Kembali ke atas
            <div className="w-8 h-8 rounded-full border border-white/10 flex items-center justify-center group-hover:border-blue-500 group-hover:bg-blue-500/10 transition-all">
              <ArrowUpRight size={14} className="text-blue-500" />
            </div>
          </button>
        </div>
      </div>

      {/* Decorative Blur Background (Fixed & Responsive) */}
      <div className="absolute bottom-0 right-0 w-[250px] md:w-[400px] h-[250px] md:h-[400px] bg-blue-600/5 rounded-full blur-[100px] -z-10"></div>
      <div className="absolute bottom-0 left-0 w-[200px] md:w-[300px] h-[200px] md:h-[300px] bg-blue-900/5 rounded-full blur-[80px] -z-10"></div>
    </footer>
  );
}

export default Footer;