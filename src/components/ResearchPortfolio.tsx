import { ExternalLink, BookOpen, User, Calendar } from 'lucide-react';
import { motion } from 'motion/react';

interface Publication {
  id: string;
  title: string;
  authors: string;
  year: string;
  journal?: string;
  link?: string;
  category: 'Journal' | 'Conference' | 'Preprint';
}

const publications: Publication[] = [
  {
    id: '1',
    title: 'Analisis Optimasi Jaringan Saraf Tiruan untuk Deteksi Anomali pada Sistem IoT',
    authors: 'Mochamad arif syafrudin',
    year: '2026',
    journal: 'Jurnal Teknologi Informasi dan Rekayasa',
    link: '#',
    category: 'Journal'
  },
  {
    id: '2',
    title: 'Implementasi Algoritma Enkripsi Ringan pada Perangkat Embedded dengan Sumber Daya Terbatas',
    authors: 'Mochamad arif syafrudin',
    year: '2026',
    journal: 'International Conference on Cyber Security (ICCS)',
    link: '#',
    category: 'Conference'
  },
  {
    id: '3',
    title: 'Transformasi Digital dalam Manajemen Rantai Pasok: Sebuah Tinjauan Literatur Sistematis',
    authors: 'Mochamad',
    year: '2026',
    journal: 'Sistem Informasi Indonesia (JSII)',
    link: '#',
    category: 'Journal'
  },
  {
    id: '4',
    title: 'Scalable Machine Learning Models for Real-time Traffic Prediction',
    authors: 'Mochamad arif syafrudin',
    year: '2026',
    category: 'Preprint'
  }
];

export default function ResearchPortfolio() {
  return (
    <section id="portfolio" className="py-20 px-6 max-w-5xl mx-auto">
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
        className="mb-12"
      >
        <h2 className="text-3xl font-bold tracking-tight text-slate-900 mb-2">Portofolio Riset</h2>
        <p className="text-slate-500 max-w-2xl">
          Daftar publikasi dan kontribusi ilmiah dalam bidang teknologi informasi, 
          kecerdasan buatan, dan keamanan siber.
        </p>
      </motion.div>

      <div className="space-y-6">
        {publications.map((pub, index) => (
          <motion.div
            key={pub.id}
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className="group relative p-6 bg-white border border-slate-100 rounded-2xl transition-all hover:border-blue-200 hover:shadow-sm hover:shadow-blue-500/5"
          >
            <div className="flex flex-col md:flex-row md:items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="flex items-center gap-2">
                  <span className={`px-2.5 py-0.5 rounded-full text-xs font-medium border ${
                    pub.category === 'Journal' ? 'bg-blue-50 text-blue-700 border-blue-100' :
                    pub.category === 'Conference' ? 'bg-indigo-50 text-indigo-700 border-indigo-100' :
                    'bg-slate-50 text-slate-700 border-slate-100'
                  }`}>
                    {pub.category}
                  </span>
                  <div className="flex items-center text-xs text-slate-400">
                    <Calendar className="w-3.5 h-3.5 mr-1" />
                    {pub.year}
                  </div>
                </div>

                <h3 className="text-xl font-semibold text-slate-800 leading-snug group-hover:text-blue-600 transition-colors">
                  {pub.title}
                </h3>

                <div className="flex flex-col gap-2">
                  <div className="flex items-center text-sm text-slate-600">
                    <User className="w-4 h-4 mr-2 text-slate-400" />
                    <span className="font-medium">{pub.authors}</span>
                  </div>
                  
                  {pub.journal && (
                    <div className="flex items-center text-sm text-slate-500">
                      <BookOpen className="w-4 h-4 mr-2 text-slate-400" />
                      <span className="italic">{pub.journal}</span>
                    </div>
                  )}
                </div>
              </div>

              {pub.link && (
                <a
                  href={pub.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center p-2 rounded-lg bg-slate-50 text-slate-400 hover:bg-blue-50 hover:text-blue-600 transition-all border border-transparent hover:border-blue-100 group/link shrink-0 self-start mt-1"
                  aria-label="Lihat publikasi"
                >
                  <span className="text-sm font-medium mr-2 hidden sm:inline">Lihat Tautan</span>
                  <ExternalLink className="w-4 h-4" />
                </a>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
