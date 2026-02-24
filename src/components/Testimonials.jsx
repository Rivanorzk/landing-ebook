import { Star } from "lucide-react";

const testimonials = [
  {
    id: 1,
    name: "Sarah Wijaya",
    role: "Mahasiswa",
    avatar: "SW",
    content:
      "BukuNest mengubah cara saya membaca. Koleksinya sangat lengkap dan fiturnya memudahkan saya untuk belajar di mana saja.",
    rating: 5,
  },
  {
    id: 2,
    name: "Budi Santoso",
    role: "Profesional",
    avatar: "BS",
    content:
      "Sangat berguna untuk pengembangan diri. Saya bisa membaca buku bisnis favorit saya kapanpun saya punya waktu luang.",
    rating: 5,
  },
  {
    id: 3,
    name: "Maya Putri",
    role: "Guru",
    avatar: "MP",
    content:
      "Sebagai educator, saya sangat merekomendasikan BukuNest untuk siswa-siswa saya. Kualitas bukunya terjamin.",
    rating: 5,
  },
];

export default function Testimonials() {
  return (
    <section className="bg-gray-50 py-16 px-6">
      <div className="max-w-6xl mx-auto text-center">
        <h2 className="text-3xl md:text-4xl font-bold mb-4 text-black">
          Apa Kata Pengguna Kami
        </h2>
        <p className="text-gray-600 mb-12">
          Ribuan pembaca sudah merasakan kemudahan membaca buku digital bersama BukuNest.
        </p>

        <div className="grid md:grid-cols-3 gap-8">
          {testimonials.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl shadow-md p-6 text-left hover:shadow-lg transition"
            >
              {/* Rating */}
              <div className="flex mb-4">
                {[...Array(item.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 text-yellow-500 fill-yellow-500" />
                ))}
              </div>

              {/* Content */}
              <p className="text-gray-700 mb-6 italic">
                {item.content}
              </p>

              {/* User Info */}
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-full bg-indigo-600 text-white flex items-center justify-center font-semibold">
                  {item.avatar}
                </div>
                <div>
                  <h4 className="font-semibold">{item.name}</h4>
                  <span className="text-sm text-gray-500">{item.role}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}