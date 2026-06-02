'use client';

import { useState } from 'react';
import AnimateIn from './AnimateIn';

export default function Contact() {
  const today = new Date().toISOString().split('T')[0];
  const [form, setForm] = useState({ name: '', phone: '', petType: '', service: '', date: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { id, value } = e.target;
    setForm((prev) => ({ ...prev, [id]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setForm({ name: '', phone: '', petType: '', service: '', date: '', message: '' });
    }, 2500);
  };

  const inputClass = 'w-full px-4 py-3 border border-[rgba(61,44,42,0.12)] rounded-[--radius-sm] text-sm text-[--brown] bg-[--cream] outline-none focus:border-[--coral] transition-colors duration-300';

  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <div className="text-center mb-12">
          <span className="inline-block text-xs font-semibold text-[--coral] uppercase tracking-widest mb-2 bg-[--coral]/10 px-3.5 py-1 rounded-full">联系我们</span>
          <h2 className="text-[clamp(1.8rem,3vw,2.6rem)] font-bold text-[--brown] mb-4">预约洗护 · 在线咨询</h2>
          <p className="text-base text-[--brown-light] leading-relaxed max-w-[600px] mx-auto">来之前记得预约哦，避免排队等候</p>
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div className="flex flex-col gap-6">

            <AnimateIn>
              <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 transition-transform duration-300">
                <div className="w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
                    <circle cx="12" cy="10" r="3"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">店铺地址</h4>
                  <p className="text-sm text-[--brown-light]">成都市高新区天府大道中段99号<br />爪爪乐园宠物洗护中心</p>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn>
              <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 transition-transform duration-300">
                <div className="w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                    <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">预约电话</h4>
                  <p className="text-sm text-[--brown-light]">028-8888-6666<br />周一至周日 9:00 - 20:00</p>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn>
              <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 transition-transform duration-300">
                <div className="w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                    <rect x="2" y="2" width="20" height="20" rx="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">官方微信</h4>
                  <p className="text-sm text-[--brown-light]">爪爪乐园宠物洗护<br />微信号：zzly_pet</p>
                </div>
              </div>
            </AnimateIn>

            <AnimateIn>
              <div className="flex gap-4 items-start p-5 bg-white rounded-[--radius-sm] shadow-[--shadow] hover:translate-x-1.5 transition-transform duration-300">
                <div className="w-11 h-11 bg-[--warm] rounded-full flex items-center justify-center flex-shrink-0">
                  <svg viewBox="0 0 24 24" fill="none" stroke="#e8845a" strokeWidth="2" strokeLinecap="round" className="w-5 h-5">
                    <polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/>
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm font-semibold">营业时间</h4>
                  <p className="text-sm text-[--brown-light]">周一至周日 9:00 - 20:00<br />节假日正常营业</p>
                </div>
              </div>
            </AnimateIn>

          </div>

          <AnimateIn>
            <form onSubmit={handleSubmit} className="bg-white rounded-[--radius] p-9 shadow-[--shadow]">
              <h3 className="text-lg font-semibold mb-5">&#x1F4CB; 在线预约</h3>

              <div className="mb-4">
                <label htmlFor="name" className="block text-sm font-medium mb-1.5">主人姓名</label>
                <input type="text" id="name" value={form.name} onChange={handleChange} placeholder="例如：张女士" required className={inputClass} />
              </div>

              <div className="mb-4">
                <label htmlFor="phone" className="block text-sm font-medium mb-1.5">联系电话</label>
                <input type="tel" id="phone" value={form.phone} onChange={handleChange} placeholder="您的手机号码" required className={inputClass} />
              </div>

              <div className="mb-4">
                <label htmlFor="petType" className="block text-sm font-medium mb-1.5">宠物类型</label>
                <select id="petType" value={form.petType} onChange={handleChange} className={inputClass}>
                  <option value="">请选择</option>
                  <option>狗狗 · 小型犬（&le;10kg）</option>
                  <option>狗狗 · 中型犬（10-25kg）</option>
                  <option>狗狗 · 大型犬（&ge;25kg）</option>
                  <option>猫咪 · 短毛猫</option>
                  <option>猫咪 · 长毛猫</option>
                  <option>其他小宠</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="service" className="block text-sm font-medium mb-1.5">预约服务</label>
                <select id="service" value={form.service} onChange={handleChange} className={inputClass}>
                  <option value="">请选择</option>
                  <option>基础洗护 ¥89起</option>
                  <option>精洗SPA ¥189起</option>
                  <option>美容造型 ¥259起</option>
                  <option>至尊全套 ¥388</option>
                </select>
              </div>

              <div className="mb-4">
                <label htmlFor="date" className="block text-sm font-medium mb-1.5">预约日期</label>
                <input type="date" id="date" value={form.date} onChange={handleChange} min={today} className={inputClass} />
              </div>

              <div className="mb-4">
                <label htmlFor="message" className="block text-sm font-medium mb-1.5">备注（可选）</label>
                <textarea id="message" value={form.message} onChange={handleChange} placeholder="如：宠物体重、性格特点、特殊需求等" className={inputClass + ' resize-vertical min-h-[100px]'} />
              </div>

              <button type="submit" className={['w-full inline-flex items-center justify-center gap-2 px-8 py-3.5 rounded-[50px] text-base font-semibold border-none cursor-pointer transition-all duration-300 hover:-translate-y-0.5 text-white', submitted ? 'bg-[#5b8c8a]' : 'bg-[--coral] hover:bg-[--coral-dark]'].join(' ')}>
                {submitted ? '\u2705 \u9884\u7ea6\u5df2\u63d0\u4ea4\uff01' : '\u63d0\u4ea4\u9884\u7ea6'}
              </button>

              <p className="text-center text-xs text-[--brown-light] mt-3">提交后我们将尽快电话确认，请保持手机畅通 &#x1F4DE;</p>
            </form>
          </AnimateIn>

        </div>
      </div>
    </section>
  );
}