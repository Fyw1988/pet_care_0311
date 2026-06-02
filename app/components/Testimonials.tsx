import AnimateIn from './AnimateIn';

export default function Testimonials() {
  return (
    <section className="section">
      <div className="section-inner text-center">
        <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">主人好评</span>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">毛孩子家长们怎么说</h2>
        <p className="text-base text-[--brown-light] leading-relaxed mb-12 max-w-[600px] mx-auto">真诚的评价是最好的名片</p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-6 py-8 shadow-[--shadow] text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[--shadow-lg]">
              <div className="text-[--gold] text-lg mb-3 tracking-widest">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-5 italic">&ldquo;我家布偶胆子特别小，以前去别的地方每次都应激。来爪爪乐园后，美容师小姐姐特别有耐心，一步步安抚，现在居然主动往店里跑！&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[--warm] flex items-center justify-center font-semibold text-sm text-[--coral] flex-shrink-0">&#x1F431;</div>
                <div>
                  <strong className="text-sm text-[--brown] block">小橘妈妈</strong>
                  <span className="text-xs text-[--brown-light]">布偶猫 · 常客</span>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-6 py-8 shadow-[--shadow] text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[--shadow-lg]">
              <div className="text-[--gold] text-lg mb-3 tracking-widest">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-5 italic">&ldquo;柯基洗澡是个大工程，这里洗得特别干净，毛蓬蓬的像棉花糖！剪完造型帅到路人都会回头多看两眼，强烈推荐！&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[--warm] flex items-center justify-center font-semibold text-sm text-[--coral] flex-shrink-0">&#x1F415;</div>
                <div>
                  <strong className="text-sm text-[--brown] block">Kevin爸爸</strong>
                  <span className="text-xs text-[--brown-light]">柯基犬 · 忠实客户</span>
                </div>
              </div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="bg-white rounded-[--radius] px-6 py-8 shadow-[--shadow] text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-[--shadow-lg]">
              <div className="text-[--gold] text-lg mb-3 tracking-widest">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
              <p className="text-sm text-[--brown-light] leading-relaxed mb-5 italic">&ldquo;第一次去的时候还担心环境，结果发现店里特别干净完全没有味道。用的产品也都是进口的，洗完毛发超级顺滑，会一直来！&rdquo;</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-[--warm] flex items-center justify-center font-semibold text-sm text-[--coral] flex-shrink-0">&#x1F436;</div>
                <div>
                  <strong className="text-sm text-[--brown] block">团团姐姐</strong>
                  <span className="text-xs text-[--brown-light]">贵宾犬 · 新客</span>
                </div>
              </div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}