import { Check } from "lucide-react";

const plans = [
  {
    name: "Gratis",
    price: "Rp 0",
    description: "Cocok untuk pemula yang ingin mencoba",
    features: [
      "Akses ke 1.000+ buku gratis",
      "Fitur baca online",
      "Bookmark 5 buku",
      "Iklan tampil sesekali"
    ],
    cta: "Mulai Gratis",
    popular: false
  },
  {
    name: "Premium",
    price: "Rp 49.000",
    period: "/bulan",
    description: "Nikmati pengalaman membaca tanpa batas",
    features: [
      "Akses ke 100.000+ buku premium",
      "Download untuk offline reading",
      "Bookmark tanpa batas",
      "Tanpa iklan",
      "Fitur night mode",
      "Sinkronisasi antar device"
    ],
    cta: "Daftar Premium",
    popular: true
  },
  {
    name: "Pro",
    price: "Rp 99.000",
    period: "/bulan",
    description: "Untuk pembaca aktif dan serius",
    features: [
      "Semua fitur Premium",
      "Akses awal rilis buku baru",
      "Fitur diskusi buku",
      "Sertifikat membaca bulanan",
      "Priority customer support",
      "Family sharing (5 akun)"
    ],
    cta: "Daftar Pro",
    popular: false
  }
];

function Pricing() {
  return (
    <section id="pricing" className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Pilih Paket Mu
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Mulai gratis atau upgrade untuk pengalaman membaca terbaik
          </p>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className={`relative p-8 rounded-2xl bg-white transition-all ${
                plan.popular
                  ? "ring-2 ring-indigo-600 shadow-xl scale-105"
                  : "shadow-sm hover:shadow-lg"
              }`}
            >
              
              {/* Badge */}
              {plan.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 bg-indigo-600 text-white px-4 py-1 rounded-full text-sm font-medium">
                  Paling Populer
                </div>
              )}

              <h3 className="text-xl font-semibold text-gray-900 mb-2">
                {plan.name}
              </h3>

              <div className="mb-4">
                <span className="text-4xl font-bold text-gray-900">
                  {plan.price}
                </span>
                {plan.period && (
                  <span className="text-gray-500">{plan.period}</span>
                )}
              </div>

              <p className="text-gray-500 mb-6">
                {plan.description}
              </p>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3 text-gray-600">
                    <Check className="w-5 h-5 text-green-500 flex-shrink-0" />
                    {feature}
                  </li>
                ))}
              </ul>

              <button
                className={`w-full py-3 rounded-full font-semibold transition-colors ${
                  plan.popular
                    ? "bg-indigo-600 text-white hover:bg-indigo-700"
                    : "bg-gray-100 text-gray-900 hover:bg-gray-200"
                }`}
              >
                {plan.cta}
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Pricing;