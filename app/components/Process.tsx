import AnimateIn from './AnimateIn';

export default function Process() {
  return (
    <section className="section">
      <div className="section-inner text-center">
        <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">洗护流程</span>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">来爪爪乐园的体验</h2>
        <p className="text-base text-[--brown-light] leading-relaxed max-w-[600px] mx-auto">每一步都用心，让毛孩子享受洗护时光</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mt-12">

          <AnimateIn>
            <div className="text-center relative">
              <div className="hidden lg:block absolute top-5 -right-4 text-2xl text-[--coral] opacity-40">&rarr;</div>
              <div className="w-11 h-11 mx-auto mb-4 bg-[--coral] text-white rounded-full flex items-center justify-center font-bold text-lg">1</div>
              <h4 className="text-sm font-semibold">预约到店</h4>
              <p className="text-sm text-[--brown-light] leading-relaxed">线上预约或直接到店，前台热情接待，了解宠物情况</p>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="text-center relative">
              <div className="hidden lg:block absolute top-5 -right-4 text-2xl text-[--coral] opacity-40">&rarr;</div>
              <div className="w-11 h-11 mx-auto mb-4 bg-[--coral] text-white rounded-full flex items-center justify-center font-bold text-lg">2</div>
              <h4 className="text-sm font-semibold">健康检查</h4>
              <p className="text-sm text-[--brown-light] leading-relaxed">美容师初步检查皮肤、毛发状态，选择最适合的方案</p>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="text-center relative">
              <div className="hidden lg:block absolute top-5 -right-4 text-2xl text-[--coral] opacity-40">&rarr;</div>
              <div className="w-11 h-11 mx-auto mb-4 bg-[--coral] text-white rounded-full flex items-center justify-center font-bold text-lg">3</div>
              <h4 className="text-sm font-semibold">温柔洗护</h4>
              <p className="text-sm text-[--brown-light] leading-relaxed">一对一全程陪伴，温和清洁+护毛+吹干，不催促不粗暴</p>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="text-center">
              <div className="w-11 h-11 mx-auto mb-4 bg-[--coral] text-white rounded-full flex items-center justify-center font-bold text-lg">4</div>
              <h4 className="text-sm font-semibold">完美交付</h4>
              <p className="text-sm text-[--brown-light] leading-relaxed">精美返图 + 宠物状态反馈，送你一只香喷喷的宝贝</p>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}