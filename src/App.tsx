import ResearchPortfolio from './components/ResearchPortfolio';
import { Mail, Github, Linkedin, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Navigation */}
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-bottom border-slate-100">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between font-medium">
          <span className="text-slate-900 font-bold tracking-tight">Portofolio Riset</span>
          <div className="space-x-8 text-sm text-slate-500">
            <a href="#about" className="hover:text-blue-600 transition-colors">Tentang</a>
            <a href="#portfolio" className="hover:text-blue-600 transition-colors">Riset</a>
            <a href="#contact" className="hover:text-blue-600 transition-colors">Kontak</a>
          </div>
        </div>
      </nav>

      <main>
        {/* Hero Section */}
        <section id="about" className="pt-40 pb-20 px-6">
          <div className="max-w-5xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-block px-3 py-1 bg-blue-50 text-blue-700 text-xs font-semibold rounded-full mb-6 uppercase tracking-wider">
                Akademisi & Peneliti
              </div>
              <h1 className="text-5xl md:text-7xl font-bold text-slate-900 tracking-tighter mb-8 leading-[1.1]">
                Membangun Masa Depan <br /> 
                <span className="text-blue-600">Melalui Riset Teknologi.</span>
              </h1>
              <p className="text-xl text-slate-500 max-w-2xl mb-10 leading-relaxed">
                Halo, saya mochamad arif syafrudin. Fokus riset saya adalah pada kecerdasan buatan, 
                IoT, dan keamanan siber untuk menciptakan solusi komputasi yang efisien dan aman.
              </p>
              
              <div className="flex items-center gap-4">
                <a 
                  href="#portfolio" 
                  className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium transition-all shadow-lg shadow-blue-200"
                >
                  Lihat Publikasi
                </a>
                <div className="flex items-center gap-2 ml-4">
                  <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Github className="Arsitek21" /></a>
                  <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Linkedin className="Mochamad (Arif) Syafrudin" /></a>
                  <a href="#" className="p-2 text-slate-400 hover:text-blue-600 transition-colors"><Mail className="3dmetric@gmail.com" /></a>
                </div>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1, duration: 1 }}
              className="mt-20 flex justify-center"
            >
              <div className="animate-bounce">
                <ChevronDown className="text-slate-300 w-6 h-6" />
              </div>
            </motion.div>
          </div>
        </section>

        {/* Portfolio Section */}
        <ResearchPortfolio />

        {/* Contact Section */}
        <section id="contact" className="py-20 px-6 bg-white">
          <div className="max-w-5xl mx-auto border border-slate-100 rounded-[2rem] p-8 md:p-16 flex flex-col items-center text-center">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Mari Berkolaborasi</h2>
            <p className="text-slate-500 max-w-md mb-8">
              Tertarik untuk melakukan riset bersama atau membutuhkan konsultasi teknis? 
              Jangan ragu untuk menghubungi saya.
            </p>
            <a 
              href="mailto:3dmetric@gmail.com" 
              className="px-8 py-4 bg-slate-900 hover:bg-slate-800 text-white rounded-2xl font-medium transition-all inline-flex items-center gap-2"
            >
              <Mail className="3dmetric@gmail.com" />
              Hubungi via Email
            </a>
          </div>
        </section>
      </main>

      <footer className="py-10 px-6 border-t border-slate-100 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-sm text-slate-400">
            © 2024 Portofolio Riset. Semua hak cipta dilindungi.
          </div>
          <div className="flex gap-8 text-sm text-slate-500 font-medium">
            <a href="#" className="hover:text-blue-600">Privacy Policy</a>
            <a href="#" className="hover:text-blue-600">Terms of Service</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
