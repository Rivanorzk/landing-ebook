import { BookOpen, Smartphone, Zap, Shield, Globe, Users } from "lucide-react";

const features = [
  {
    icon: BookOpen,
    title: "Koleksi Terlengkap",
    description: "Lebih dari 100.000 buku dari berbagai genre, mulai dari fiksi, non-fiksi, hingga buku anak."
  },
  {
    icon: Smartphone,
    title: "Multi-Platform",
    description: "Baca di mana saja, kapan saja. Tersedia di Web, iOS, Android, dan Tablet."
  },
  {
    icon: Zap,
    title: "Loading Cepat",
    description: "Teknologi caching canggih memastikan buku terbuka dalam hitungan detik."
  },
  {
    icon: Shield,
    title: "Offline Reading",
    description: "Simpan buku favoritmu dan baca tanpa koneksi internet."
  },
  {
    icon: Globe,
    title: "Terjemahan Real-time",
    description: "Fitur translate instan untuk buku berbahasa asing."
  },
  {
    icon: Users,
    title: "Komunitas Pembaca",
    description: "Diskusikan buku dengan pembaca lain melalui fitur komunitas."
  }
];

export default function Features() {
  return (
    <section id="features" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Mengapa Memilih BukuNest?
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Kami memberikan pengalaman membaca digital terbaik dengan fitur-fitur 
            yang dirancang khusus untuk para pecinta buku.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group p-8 rounded-2xl bg-gray-50 hover:bg-indigo-50 transition-all duration-300 hover:shadow-lg"
            >
              <div className="w-14 h-14 bg-indigo-600 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-700 transition-colors">
                <feature.icon className="w-7 h-7 text-white" />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-600">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}