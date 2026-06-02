import AnimateIn from './AnimateIn';

export default function About() {
  return (
    <section className="section" id="about">
      <div className="section-inner">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">关于我们</span>
            <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">十年专业洗护<br />值得信赖</h2>
            <p className="text-base text-[--brown-light] leading-relaxed max-w-full">
              爪爪乐园宠物洗护成立于2016年，是成都高新区知名的宠物洗护品牌。我们使用进口宠物专用洗护产品，每一只毛孩子都由资深美容师一对一服务，确保安全与舒适。
            </p>
            <div className="grid grid-cols-3 gap-5 mt-9">
              <div className="text-center p-[22px_12px] bg-[--warm] rounded-[--radius-sm] hover:-translate-y-1 transition-transform duration-300">
                <div className="text-2xl font-black text-[--coral] leading-[1.2]">10+</div>
                <div className="text-sm text-[--brown-light] mt-1">年经验</div>
              </div>
              <div className="text-center p-[22px_12px] bg-[--warm] rounded-[--radius-sm] hover:-translate-y-1 transition-transform duration-300">
                <div className="text-2xl font-black text-[--coral] leading-[1.2]">15k+</div>
                <div className="text-sm text-[--brown-light] mt-1">服务毛孩</div>
              </div>
              <div className="text-center p-[22px_12px] bg-[--warm] rounded-[--radius-sm] hover:-translate-y-1 transition-transform duration-300">
                <div className="text-2xl font-black text-[--coral] leading-[1.2]">98%</div>
                <div className="text-sm text-[--brown-light] mt-1">好评率</div>
              </div>
            </div>
          </div>

          <div className="flex flex-col gap-5">
            <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 hover:shadow-[--shadow-lg] transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-[22px] h-[22px]">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[--brown]">安全卫生保障</h4>
                <p className="text-sm text-[--brown-light] leading-relaxed">店内每日严格消毒，所有工具一宠一换，洗护间独立隔断，杜绝交叉感染。</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 hover:shadow-[--shadow-lg] transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-[22px] h-[22px]">
                  <circle cx="12" cy="8" r="5"/>
                  <path d="M3 21v-2a7 7 0 0 1 7-7h4a7 7 0 0 1 7 7v2"/>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[--brown]">专业美容团队</h4>
                <p className="text-sm text-[--brown-light] leading-relaxed">全员持有高级宠物美容师证书，定期进修，温柔对待每一只小动物。</p>
              </div>
            </div>

            <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 hover:shadow-[--shadow-lg] transition-all duration-300">
              <div className="flex-shrink-0 w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center">
                <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-[22px] h-[22px]">
                  <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
                  <line x1="4" y1="22" x2="4" y2="15"/>
                </svg>
              </div>
              <div>
                <h4 className="text-sm font-semibold text-[--brown]">进口环保产品</h4>
                <p className="text-sm text-[--brown-light] leading-relaxed">选用美国、日本进口低敏香波，天然植物配方，温和不伤皮肤和毛发。</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}