import AnimateIn from './AnimateIn';

export default function Pricing() {
  return (
    <section className="section section-bg" id="pricing">
      <div className="section-inner text-center">
        <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">价格方案</span>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">透明定价 · 丰俭由你</h2>
        <p className="text-base text-[--brown-light] leading-relaxed mb-12 max-w-[600px] mx-auto">所有价格均为全包价，无隐形消费</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-10 shadow-[--shadow] text-center relative transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg]">
              <h3 className="text-lg font-semibold mb-2">喵星人洗护</h3>
              <div className="text-[2.4rem] font-black text-[--coral] mb-1">¥89 <small className="text-base font-normal text-[--brown-light]">/次</small></div>
              <p className="text-sm text-[--brown-light] mb-6">猫咪专属温柔清洁</p>
              <ul className="text-left mb-7">
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>低敏猫咪专用香波</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>护毛素深层滋润</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>耳部清洁+指甲修剪</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>低速温柔吹干</li>
              </ul>
              <a href="#contact" className="inline-flex items-center gap-2 bg-[--coral] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[--coral-dark] hover:-translate-y-0.5 transition-all duration-300">选择方案</a>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-10 shadow-[--shadow] text-center relative transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg]" style={{border: '2px solid var(--coral)', transform: 'scale(1.04)'}}>
              <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-[--coral] text-white text-xs font-semibold px-[18px] py-1 rounded-full whitespace-nowrap">&#x1F525; 人气推荐</div>
              <h3 className="text-lg font-semibold mb-2">汪星人精洗</h3>
              <div className="text-[2.4rem] font-black text-[--coral] mb-1">¥168 <small className="text-base font-normal text-[--brown-light]">/次</small></div>
              <p className="text-sm text-[--brown-light] mb-6">中型犬专享精洗SPA</p>
              <ul className="text-left mb-7">
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>进口草本SPA泡浴</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>双层护毛精华</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>耳部清洁+指甲修剪</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>按摩放松10分钟</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>基础造型梳理</li>
              </ul>
              <a href="#contact" className="inline-flex items-center gap-2 bg-[--coral] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[--coral-dark] hover:-translate-y-0.5 transition-all duration-300">选择方案</a>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-7 py-10 shadow-[--shadow] text-center relative transition-all duration-300 hover:-translate-y-2 hover:shadow-[--shadow-lg]">
              <h3 className="text-lg font-semibold mb-2">至尊全套</h3>
              <div className="text-[2.4rem] font-black text-[--coral] mb-1">¥388 <small className="text-base font-normal text-[--brown-light]">/次</small></div>
              <p className="text-sm text-[--brown-light] mb-6">全方位的奢华体验</p>
              <ul className="text-left mb-7">
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>全套精洗SPA服务</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>品种专业造型</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>毛发深层护理</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>精油按摩20分钟</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>豪华随手礼包</li>
                <li className="py-2 text-sm text-[--brown-light] flex items-center gap-2.5 border-b border-[rgba(61,44,42,0.06)] last:border-none"><span className="text-[--teal] font-bold text-base mr-1">&#10003;</span>洗护后免费寄养2h</li>
              </ul>
              <a href="#contact" className="inline-flex items-center gap-2 bg-[--coral] text-white text-sm font-semibold px-7 py-3 rounded-full hover:bg-[--coral-dark] hover:-translate-y-0.5 transition-all duration-300">选择方案</a>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}