export default function Footer() {
  return (
    <footer className="bg-[--brown] text-[rgba(255,255,255,0.7)] pt-12 pb-6 px-6">
      <div className="max-w-[1200px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 pb-9 border-b border-white/10 mb-6">
          <div>
            <div className="flex items-center gap-2.5 font-bold text-xl text-white mb-3">
              <svg width="28" height="28" viewBox="0 0 32 32" fill="none">
                <circle cx="16" cy="16" r="15" fill="#e8845a" opacity=".3"/>
                <path d="M10 20c0-3.5 2-6 6-6s6 2.5 6 6" stroke="#e8845a" strokeWidth="1.8" strokeLinecap="round" fill="none"/>
                <ellipse cx="13" cy="14" rx="1.8" ry="2" fill="#fff"/>
                <ellipse cx="19" cy="14" rx="1.8" ry="2" fill="#fff"/>
              </svg>
              爪爪乐园
            </div>
            <p className="text-sm leading-relaxed max-w-[320px]">用心守护每一只毛孩子的健康与美丽。<br />让洗护成为一种享受，而不是负担。</p>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">服务项目</h4>
            <a href="#services" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">基础洗护</a>
            <a href="#services" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">精洗SPA</a>
            <a href="#services" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">美容造型</a>
            <a href="#pricing" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">价格方案</a>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">关于我们</h4>
            <a href="#about" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">品牌故事</a>
            <a href="#about" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">团队介绍</a>
            <a href="#gallery" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">萌宠相册</a>
            <a href="#contact" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">联系我们</a>
          </div>
          <div>
            <h4 className="text-white text-sm font-semibold mb-4">联系信息</h4>
            <a href="tel:028-8888-6666" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">&#x1F4DE; 028-8888-6666</a>
            <a href="#" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">&#x1F4AC; 微信: zzly_pet</a>
            <a href="#" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">&#x1F4CD; 成都高新区天府大道中段99号</a>
            <a href="#" className="block text-sm py-1.5 hover:text-[--coral] transition-colors duration-250">&#x1F550; 9:00 - 20:00（全年无休）</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-2 text-xs">
          <span>&copy; 2026 爪爪乐园宠物洗护 · 用心守护每一只毛孩子</span>
          <span>&#x1F43E; 爪爪乐园 · 让爱宠更快乐</span>
        </div>
      </div>
    </footer>
  );
}