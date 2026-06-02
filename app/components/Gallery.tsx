import AnimateIn from './AnimateIn';

export default function Gallery() {
  return (
    <section className="section section-bg" id="gallery">
      <div className="section-inner text-center">
        <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">萌宠瞬间</span>
        <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">来看看变身后的宝贝们</h2>
        <p className="text-base text-[--brown-light] leading-relaxed mb-10 max-w-[600px] mx-auto">每一张照片都是毛孩子快乐的证明</p>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">

          <AnimateIn>
            <div className="aspect-square rounded-[--radius-sm] overflow-hidden bg-[--warm] relative cursor-pointer transition-all duration-300 hover:scale-103 hover:shadow-[--shadow-lg] group">
              <svg viewBox="0 0 200 200" className="w-full h-full" style={{background:'linear-gradient(135deg,#f5e6d3,#ebd9c6)'}}>
                <circle cx="100" cy="85" r="40" fill="#C4A882"/><circle cx="100" cy="95" r="25" fill="#D4B896"/>
                <ellipse cx="80" cy="65" rx="10" ry="22" fill="#B8996E" transform="rotate(-20,80,65)"/>
                <ellipse cx="120" cy="65" rx="10" ry="22" fill="#B8996E" transform="rotate(20,120,65)"/>
                <circle cx="88" cy="80" r="5" fill="#3d2c2a"/><circle cx="112" cy="80" r="5" fill="#3d2c2a"/>
                <circle cx="90" cy="78" r="2.5" fill="#fff"/><circle cx="114" cy="78" r="2.5" fill="#fff"/>
                <ellipse cx="100" cy="92" rx="3.5" ry="2.5" fill="#3d2c2a"/>
                <ellipse cx="100" cy="100" rx="8" ry="5" fill="#E8845A" opacity=".4"/>
                <path d="M150 130 Q155 110 160 120 Q165 110 170 130" stroke="#C4A882" strokeWidth="4" fill="none" strokeLinecap="round"/>
                <text x="100" y="165" textAnchor="middle" fontSize="11" fill="#6b5552" fontWeight="500">&#x1F415; 小金毛 · 洗白白</text>
              </svg>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(61,44,42,0.6)] to-transparent text-white px-3.5 pb-2.5 pt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">&#x1F415; 小金毛 · 洗白白</div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="aspect-square rounded-[--radius-sm] overflow-hidden bg-[--warm] relative cursor-pointer transition-all duration-300 hover:scale-103 hover:shadow-[--shadow-lg] group">
              <svg viewBox="0 0 200 200" className="w-full h-full" style={{background:'linear-gradient(135deg,#e8d5c0,#f0e0d0)'}}>
                <ellipse cx="100" cy="90" rx="30" ry="38" fill="#8B7355"/><ellipse cx="100" cy="98" rx="20" ry="24" fill="#A0896C"/>
                <polygon points="85,60 90,38 98,58" fill="#8B7355"/><polygon points="115,60 110,38 102,58" fill="#8B7355"/>
                <polygon points="88,58 92,42 96,57" fill="#D4A882"/><polygon points="112,58 108,42 104,57" fill="#D4A882"/>
                <ellipse cx="90" cy="82" rx="5" ry="6" fill="#3d2c2a"/><ellipse cx="110" cy="82" rx="5" ry="6" fill="#3d2c2a"/>
                <circle cx="92" cy="80" r="2.5" fill="#fff"/><circle cx="112" cy="80" r="2.5" fill="#fff"/>
                <ellipse cx="100" cy="91" rx="3" ry="2" fill="#D4796A"/>
                <path d="M90 95 Q95 100 100 95 Q105 100 110 95" stroke="#3d2c2a" strokeWidth="1.2" fill="none"/>
                <text x="100" y="165" textAnchor="middle" fontSize="11" fill="#6b5552" fontWeight="500">&#x1F431; 英短 · SPA后</text>
              </svg>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(61,44,42,0.6)] to-transparent text-white px-3.5 pb-2.5 pt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">&#x1F431; 英短 · SPA后</div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="aspect-square rounded-[--radius-sm] overflow-hidden bg-[--warm] relative cursor-pointer transition-all duration-300 hover:scale-103 hover:shadow-[--shadow-lg] group">
              <svg viewBox="0 0 200 200" className="w-full h-full" style={{background:'linear-gradient(135deg,#f5e6d3,#e8d5c0)'}}>
                <ellipse cx="100" cy="95" rx="35" ry="40" fill="#fff" opacity=".8"/><ellipse cx="100" cy="100" rx="25" ry="28" fill="#f0e8e0"/>
                <circle cx="85" cy="78" r="6" fill="#3d2c2a"/><circle cx="115" cy="78" r="6" fill="#3d2c2a"/>
                <circle cx="87" cy="76" r="3" fill="#fff"/><circle cx="117" cy="76" r="3" fill="#fff"/>
                <ellipse cx="100" cy="92" rx="4" ry="2.5" fill="#D4796A"/>
                <path d="M88 97 Q95 105 100 97 Q105 105 112 97" stroke="#3d2c2a" strokeWidth="1" fill="none"/>
                <ellipse cx="100" cy="108" rx="8" ry="6" fill="#E8845A" opacity=".3"/>
                <text x="100" y="165" textAnchor="middle" fontSize="11" fill="#6b5552" fontWeight="500">&#x1F429; 比熊 · 棉花糖</text>
              </svg>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(61,44,42,0.6)] to-transparent text-white px-3.5 pb-2.5 pt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">&#x1F429; 比熊 · 棉花糖</div>
            </div>
          </AnimateIn>

          <AnimateIn>
            <div className="aspect-square rounded-[--radius-sm] overflow-hidden bg-[--warm] relative cursor-pointer transition-all duration-300 hover:scale-103 hover:shadow-[--shadow-lg] group">
              <svg viewBox="0 0 200 200" className="w-full h-full" style={{background:'linear-gradient(135deg,#ebd9c6,#f5e6d3)'}}>
                <ellipse cx="100" cy="90" rx="35" ry="32" fill="#D4A882"/><ellipse cx="100" cy="100" rx="28" ry="24" fill="#E0C098"/>
                <circle cx="86" cy="78" r="5" fill="#3d2c2a"/><circle cx="114" cy="78" r="5" fill="#3d2c2a"/>
                <circle cx="88" cy="76" r="2.5" fill="#fff"/><circle cx="116" cy="76" r="2.5" fill="#fff"/>
                <path d="M80 72 Q86 65 92 72" stroke="#3d2c2a" strokeWidth=".8" fill="none" opacity=".3"/>
                <path d="M108 72 Q114 65 120 72" stroke="#3d2c2a" strokeWidth=".8" fill="none" opacity=".3"/>
                <ellipse cx="100" cy="92" rx="4" ry="2.5" fill="#3d2c2a"/>
                <path d="M90 100 Q100 108 110 100" stroke="#E8845A" strokeWidth="1.5" fill="none" opacity=".5"/>
                <path d="M60 110 Q50 100 55 90 Q60 80 65 85" stroke="#D4A882" strokeWidth="3" fill="none" strokeLinecap="round"/>
                <text x="100" y="165" textAnchor="middle" fontSize="11" fill="#6b5552" fontWeight="500">&#x1F436; 博美 · 小丸子</text>
              </svg>
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-[rgba(61,44,42,0.6)] to-transparent text-white px-3.5 pb-2.5 pt-3 text-xs font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">&#x1F436; 博美 · 小丸子</div>
            </div>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}