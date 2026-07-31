import { BadgeCheck, Rocket, ShieldCheck } from "lucide-react";

export function About() {
  return (
    <section id="about" className="scroll-mt-20 bg-white py-20 md:py-24">
      <div className="mx-auto grid max-w-6xl gap-12 px-4 sm:px-6 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-3xl font-semibold tracking-tight text-slate-900 md:text-4xl">
            Tentang Varca Tech
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Kami adalah tim kecil yang percaya bahwa produk digital yang baik dibangun dari fondasi
            yang kokoh — arsitektur yang bersih, kode yang teruji, dan desain yang tidak lekang
            waktu.
          </p>
          <p className="mt-4 text-lg leading-relaxed text-slate-600">
            Berbasis di Indonesia, kami melayani klien dari startup baru hingga perusahaan yang
            butuh transformasi digital. Dari konsep hingga rilis dan maintenance.
          </p>
          <ul className="mt-8 space-y-4">
            <li className="flex gap-3">
              <Rocket className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
              <span className="text-slate-700">
                <strong className="font-semibold text-slate-900">Visi:</strong> menjadi mitra
                teknologi terpercaya untuk bisnis Indonesia menuju skala global.
              </span>
            </li>
            <li className="flex gap-3">
              <ShieldCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
              <span className="text-slate-700">
                <strong className="font-semibold text-slate-900">Misi:</strong> mengirimkan produk
                berkualitas tinggi tepat waktu, dengan komunikasi yang transparan.
              </span>
            </li>
            <li className="flex gap-3">
              <BadgeCheck className="mt-0.5 h-5 w-5 shrink-0 text-sky-700" />
              <span className="text-slate-700">
                <strong className="font-semibold text-slate-900">Nilai:</strong> kualitas di atas
                kuantitas, kepemilikan penuh atas hasil kerja, dan belajar terus-menerus.
              </span>
            </li>
          </ul>
        </div>
        <div className="rounded-xl border border-slate-200 bg-slate-50 p-8">
          <div className="grid grid-cols-2 gap-6 text-center">
            <div className="rounded-lg bg-white p-6">
              <p className="text-3xl font-bold text-slate-900">2024</p>
              <p className="mt-1 text-sm text-slate-500">Tahun berdiri</p>
            </div>
            <div className="rounded-lg bg-white p-6">
              <p className="text-3xl font-bold text-slate-900">15+</p>
              <p className="mt-1 text-sm text-slate-500">Proyek selesai</p>
            </div>
            <div className="rounded-lg bg-white p-6">
              <p className="text-3xl font-bold text-slate-900">100%</p>
              <p className="mt-1 text-sm text-slate-500">Ketepatan rilis</p>
            </div>
            <div className="rounded-lg bg-white p-6">
              <p className="text-3xl font-bold text-slate-900">24/7</p>
              <p className="mt-1 text-sm text-slate-500">Dukungan teknis</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
