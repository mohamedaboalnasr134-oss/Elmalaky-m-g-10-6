export default function About() {
  return (
    <section className="py-16 bg-stone-100 mt-10 ">
      <div className="max-w-7xl mx-auto px-6">

        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-slate-800">
            من نحن
          </h1>

          <p className="mt-4 text-gray-600 max-w-2xl mx-auto">
            نحن فريق متخصص في أعمال الدهانات والتشطيبات الداخلية والخارجية،
            نسعى لتقديم أعلى جودة بأفضل الأسعار مع الالتزام بالمواعيد ورضا العملاء.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10 items-center">
          
          {/* Image */}
          <div>
            <img
              src="https://images.unsplash.com/photo-1503387762-592deb58ef4e"
              alt="عمال دهانات"
              className="w-full rounded-2xl shadow-lg"
            />
          </div>

          {/* Content */}
          <div>
            <h2 className="text-3xl font-bold text-slate-800 mb-4">
              خبرة وجودة في عالم الدهانات
            </h2>

            <p className="text-gray-600 leading-8 mb-4">
              نقدم خدمات الدهانات الحديثة والتشطيبات المتكاملة للمنازل
              والشركات والمحلات التجارية باستخدام أفضل الخامات وأحدث
              التقنيات للحصول على مظهر احترافي يدوم لسنوات.
            </p>

            <p className="text-gray-600 leading-8">
              هدفنا هو تحويل أفكار عملائنا إلى واقع من خلال تنفيذ أعمال
              دهانات وتشطيبات دقيقة تضيف لمسة جمالية وفخامة لكل مكان.
            </p>

            <div className="grid grid-cols-2 gap-6 mt-8">
              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="text-3xl font-bold text-amber-500">
                  +100
                </h3>
                <p className="text-gray-600">مشروع مكتمل</p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="text-3xl font-bold text-amber-500">
                  +10
                </h3>
                <p className="text-gray-600">سنوات خبرة</p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="text-3xl font-bold text-amber-500">
                  +80
                </h3>
                <p className="text-gray-600">عميل راضٍ</p>
              </div>

              <div className="bg-white p-5 rounded-xl shadow">
                <h3 className="text-3xl font-bold text-amber-500">
                  100%
                </h3>
                <p className="text-gray-600">جودة مضمونة</p>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}