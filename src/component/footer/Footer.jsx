export default function Footer() {
  return (
    <footer className="bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-6 py-10">

        <div className="grid md:grid-cols-3 gap-8">

          {/* Logo & Description */}
          <div>
            <h2 className="text-3xl font-bold text-amber-500">
               دهانات
            </h2>

            <p className="mt-4 text-gray-400">
              نقدم خدمات الدهانات والتشطيبات الداخلية والخارجية بأحدث
              التقنيات وأفضل الخامات للحصول على أفضل النتائج.
            </p>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              خدماتنا
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>دهانات داخلية</li>
              <li>دهانات خارجية</li>
              <li>تشطيبات وديكورات</li>
              <li>معالجة الرطوبة والشروخ</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xl font-semibold mb-4">
              تواصل معنا
            </h3>

            <ul className="space-y-2 text-gray-400">
              <li>📞 01092849448</li>
              <li>📧 morsyelmasry66@gmail.com</li>
              <li>📍 الإسكندرية - القاهره - مصر</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-slate-800 mt-8 pt-5 text-center text-gray-500">
          © {new Date().getFullYear()} صنايعي دهانات - جميع الحقوق محفوظة
        </div>

      </div>
    </footer>
  );
}