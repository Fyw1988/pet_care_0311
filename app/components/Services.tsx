import AnimateIn from './AnimateIn';

export default function Services() {
  return (
    <section className="section section-bg" id="services">
      <div className="section-inner text-center">
        <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">我们的服务</span>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">专业洗护 · 精致美容</h2>
        <p className="text-base text-[--brown-light] leading-relaxed max-w-[600px] mx-auto">从基础清洁到高级SPA，给毛孩子全方位的宠爱</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-9 shadow-[--shadow] text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg] before:content-[\'\'] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-[--coral] before:to-[--gold] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300">
              <div className="w-16 h-16 mx-auto mb-5 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="1.8" strokeLinecap="round" className="w-8 h-8">
                  <circle cx="12" cy="12" r="10"/>
                  <path d="M8 14s1.5 2 4 2 4-2 4-2"/>
                  <path d="M9 9h.01M15 9h.01"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">基础洗护</h3>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-4">温和清洁 + 护毛素 + 吹干梳理 + 耳部清洁 + 指甲修剪</p>
              <div className="text-lg font-bold text-[--coral]">¥89 <small className="text-xs font-normal text-[--brown-light]">起</small></div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-9 shadow-[--shadow] text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg] before:content-[\'\'] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-[--coral] before:to-[--gold] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300">
              <div className="w-16 h-16 mx-auto mb-5 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="1.8" strokeLinecap="round" className="w-8 h-8">
                  <polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">精洗SPA</h3>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-4">深层洁净 + 草本SPA泡浴 + 护毛精华 + 按摩放松 + 造型</p>
              <div className="text-lg font-bold text-[--coral]">¥189 <small className="text-xs font-normal text-[--brown-light]">起</small></div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-9 shadow-[--shadow] text-center relative overflow-hidden transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg] before:content-[\'\'] before:absolute before:top-0 before:left-0 before:right-0 before:h-1 before:bg-gradient-to-r before:from-[--coral] before:to-[--gold] before:opacity-0 hover:before:opacity-100 before:transition-opacity before:duration-300">
              <div className="w-16 h-16 mx-auto mb-5 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="1.8" strokeLinecap="round" className="w-8 h-8">
                  <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"/>
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">美容造型</h3>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-4">品种专业造型 + 毛发修剪 + 打薄护理 + 头部/脚部精修</p>
              <div className="text-lg font-bold text-[--coral]">¥259 <small className="text-xs font-normal text-[--brown-light]">起</small></div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}