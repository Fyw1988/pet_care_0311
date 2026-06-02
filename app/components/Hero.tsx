import AnimateIn from './AnimateIn';

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[--cream] via-[--warm] to-[#ebd9c6] relative overflow-hidden pt-[100px] pb-[60px] px-6">
      <div className="absolute top-[-30%] right-[-10%] w-[600px] h-[600px] bg-[radial-gradient(circle,rgba(232,132,90,0.12)_0%,transparent_70%)] pointer-events-none"></div>
      <div className="absolute bottom-[-20%] left-[-5%] w-[400px] h-[400px] bg-[radial-gradient(circle,rgba(91,140,138,0.1)_0%,transparent_70%)] pointer-events-none"></div>
      <div className="max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center relative z-10 lg:text-left text-center">
        <div>
          <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-3 bg-[--coral]/10 px-3.5 py-1 rounded-full">&#x1F43E; 专业宠物洗护</span>
          <h1 className="text-[clamp(2.4rem,5.5vw,3.8rem)] font-black leading-[1.2]">
            让毛孩子<br /><span className="text-[--coral]">干净又快乐</span>
          </h1>
          <p className="text-lg text-[--brown-light] mb-3 font-normal">成都 · 高新旗舰店</p>
          <p className="text-base text-[--brown-light] leading-relaxed mb-8 max-w-[480px] lg:mx-0 mx-auto">
            十年匠心，用心守护每一只毛孩子的健康与美丽。温和配方、一对一服务，给宝贝最温柔的洗护体验。
          </p>
          <div className="flex gap-4 flex-wrap lg:justify-start justify-center">
            <a href="#contact" className="inline-flex items-center gap-2 bg-[--coral] text-white px-8 py-3.5 rounded-full font-semibold text-sm hover:bg-[--coral-dark] hover:-translate-y-0.5 transition-all duration-300">&#x1F4C5; 立即预约</a>
            <a href="#services" className="inline-flex items-center gap-2 bg-transparent text-[--teal] px-8 py-3.5 rounded-full font-semibold text-sm border-2 border-[--teal] hover:bg-[--teal] hover:text-white transition-all duration-300">查看服务 &rarr;</a>
          </div>
        </div>

        <div className="flex items-center justify-center relative">
          <svg viewBox="0 0 400 380" fill="none" className="w-full h-auto max-w-[480px]">
            <circle cx="200" cy="190" r="160" fill="#f5e6d3" opacity=".5"/>
            <circle cx="200" cy="190" r="120" fill="#ebd9c6" opacity=".3"/>
            <ellipse cx="200" cy="220" rx="70" ry="50" fill="#e8845a" opacity=".25"/>
            <ellipse cx="160" cy="200" rx="35" ry="42" fill="#8B7355"/>
            <ellipse cx="160" cy="200" rx="32" ry="39" fill="#A0896C"/>
            <ellipse cx="160" cy="210" rx="20" ry="22" fill="#C4A882" opacity=".4"/>
            <polygon points="135,168 142,140 150,165" fill="#8B7355"/>
            <polygon points="170,168 178,140 185,165" fill="#8B7355"/>
            <polygon points="139,166 144,146 149,164" fill="#D4A882"/>
            <polygon points="172,166 177,146 182,164" fill="#D4A882"/>
            <ellipse cx="149" cy="192" rx="5" ry="6" fill="#3d2c2a"/>
            <ellipse cx="171" cy="192" rx="5" ry="6" fill="#3d2c2a"/>
            <circle cx="151" cy="190" r="2.2" fill="#fff"/>
            <circle cx="173" cy="190" r="2.2" fill="#fff"/>
            <ellipse cx="160" cy="202" rx="3" ry="2" fill="#D4796A"/>
            <path d="M153 205 Q160 212 167 205" stroke="#3d2c2a" strokeWidth="1.2" fill="none"/>
            <line x1="120" y1="196" x2="144" y2="200" stroke="#3d2c2a" strokeWidth=".8" opacity=".4"/>
            <line x1="118" y1="204" x2="143" y2="204" stroke="#3d2c2a" strokeWidth=".8" opacity=".4"/>
            <line x1="176" y1="200" x2="200" y2="196" stroke="#3d2c2a" strokeWidth=".8" opacity=".4"/>
            <line x1="177" y1="204" x2="202" y2="204" stroke="#3d2c2a" strokeWidth=".8" opacity=".4"/>
            <path d="M125 210 Q90 190 85 160 Q82 140 95 135" stroke="#8B7355" strokeWidth="5" fill="none" strokeLinecap="round"/>
            <ellipse cx="250" cy="200" rx="40" ry="38" fill="#C4A882"/>
            <ellipse cx="250" cy="208" rx="28" ry="24" fill="#D4B896" opacity=".5"/>
            <ellipse cx="222" cy="175" rx="10" ry="20" fill="#B8996E" transform="rotate(-15,222,175)"/>
            <ellipse cx="278" cy="175" rx="10" ry="20" fill="#B8996E" transform="rotate(15,278,175)"/>
            <circle cx="239" cy="192" r="5" fill="#3d2c2a"/>
            <circle cx="261" cy="192" r="5" fill="#3d2c2a"/>
            <circle cx="241" cy="190" r="2.2" fill="#fff"/>
            <circle cx="263" cy="190" r="2.2" fill="#fff"/>
            <ellipse cx="250" cy="204" rx="4" ry="3" fill="#3d2c2a"/>
            <ellipse cx="250" cy="214" rx="4" ry="5" fill="#E8845A" opacity=".6"/>
            <path d="M290 195 Q320 180 325 160 Q328 150 320 148" stroke="#C4A882" strokeWidth="6" fill="none" strokeLinecap="round"/>
            <circle cx="70" cy="100" r="8" fill="#5b8c8a" opacity=".08"/>
            <circle cx="90" cy="80" r="5" fill="#5b8c8a" opacity=".06"/>
            <circle cx="320" cy="70" r="10" fill="#e8845a" opacity=".08"/>
            <circle cx="340" cy="100" r="6" fill="#e8845a" opacity=".06"/>
            <circle cx="60" cy="160" r="4" fill="#5b8c8a" opacity=".05"/>
            <circle cx="350" cy="170" r="7" fill="#5b8c8a" opacity=".05"/>
            <circle cx="185" cy="170" r="10" fill="#fff" opacity=".25"/>
            <circle cx="200" cy="162" r="8" fill="#fff" opacity=".2"/>
            <circle cx="215" cy="170" r="9" fill="#fff" opacity=".2"/>
            <circle cx="195" cy="155" r="7" fill="#fff" opacity=".15"/>
            <circle cx="210" cy="158" r="6" fill="#fff" opacity=".18"/>
          </svg>
          <div className="absolute top-[10%] right-[5%] bg-white rounded-[--radius] px-5 py-4 shadow-[--shadow-lg] animate-float">
            <div className="text-2xl font-black text-[--coral] leading-none">2000+</div>
            <div className="text-xs text-[--brown-light] whitespace-nowrap">快乐毛孩子</div>
          </div>
        </div>
      </div>
    </section>
  );
}