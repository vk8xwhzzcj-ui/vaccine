import Header from '@/components/Header';

export default function CopyPage() {
  return (
    <div className="min-h-screen">
      <Header />
      
      {/* Hero Section */}
      <main className="hero">
        <h1 className="hero-title animate-fade-in-up">
          Vaccine
          <br />
          Talk
        </h1>
        
        <p className="hero-subtitle animate-fade-in-up animate-delay-1">
          (Egyptian Edition)
        </p>
        
        <div className="hero-quote animate-fade-in-up animate-delay-2">
          <p>"Everything you need to know about</p>
          <p>vaccines in Egypt"</p>
        </div>
      </main>

      {/* Simple centered title */}
      <section style={{padding:'0.5rem 1rem 0'}}>
        <h2 className="about-lang-title" style={{textAlign:'center', fontSize:'2rem', margin:'0'}}>Copyright & Content Policy</h2>
      </section>

      {/* Copyright Summary Section */}
      <section className="about-section">
        <div className="about-elegant-card">
          <div className="card-corner card-corner-tl"></div>
          <div className="card-corner card-corner-tr"></div>
          <div className="card-corner card-corner-bl"></div>
          <div className="card-corner card-corner-br"></div>
          <div className="about-bilingual">
            {/* Arabic Content */}
            <div className="about-lang arabic" style={{alignItems:'flex-start', direction: 'rtl', textAlign: 'right'}}>
              <p className="about-lang-intro">جميع المواد المنشورة على موقع Vaccine Talk – النسخة المصرية من نصوص، صور، تصميمات، ومحتوى علمي، هي ملك خاص للموقع، ولا يجوز إعادة نشرها أو نسخها أو اقتباسها دون إذن مسبق.</p>
              <p className="about-lang-intro">يهدف الموقع إلى التوعية فقط، ولا يتبع أي جهة أو شركة، ولا يقدّم استشارات طبية فردية.</p>
              <p className="about-lang-intro">جميع المعلومات الواردة تم إعدادها بعناية من مصادر موثوقة، ولكن لا تغني عن استشارة الطبيب أو المختص.</p>
              <p className="about-lang-intro">يُسمح بمشاركة روابط الموقع على وسائل التواصل الاجتماعي لأغراض تعليمية أو توعوية مع الإشارة الواضحة إلى المصدر.</p>
              <p className="about-lang-intro" style={{fontWeight: 700}}>© 2025 Vaccine Talk – جميع الحقوق محفوظة.</p>
            </div>

            {/* Divider */}
            <div className="lang-divider" style={{margin: '1.5rem 0'}}></div>

            {/* English Content */}
            <div className="about-lang" style={{alignItems:'flex-start'}}>
              <p className="about-lang-intro">All materials published on Vaccine Talk – Egyptian Edition, including text, images, designs, and educational content, are the exclusive property of this website and may not be copied, reproduced, or redistributed without prior permission.</p>
              <p className="about-lang-intro">This website is intended for educational and awareness purposes only and is not affiliated with any company or organization.</p>
              <p className="about-lang-intro">Information provided here is carefully sourced from verified references but does not replace professional medical advice.</p>
              <p className="about-lang-intro">You may share Vaccine Talk's content or links for educational purposes as long as proper credit is given.</p>
              <p className="about-lang-intro" style={{fontWeight: 700}}>© 2025 Vaccine Talk – All Rights Reserved.</p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Copyright Content */}
      <section className="about-section">
        <div className="about-elegant-card">
          <div className="card-corner card-corner-tl"></div>
          <div className="card-corner card-corner-tr"></div>
          <div className="card-corner card-corner-bl"></div>
          <div className="card-corner card-corner-br"></div>
          <div className="about-bilingual">
            {/* English Content */}
            <div className="about-lang" style={{alignItems:'flex-start'}}>
              <h3 style={{textAlign:'left', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginBottom:'1rem'}}>Copyright Notice</h3>
              <p className="about-lang-intro">© 2025 Vaccine Talk. All rights reserved.</p>
              <p className="about-lang-intro">All content published on this website, including but not limited to text, graphics, logos, images, articles, and downloadable materials (such as vaccine leaflets and PDF documents), is the intellectual property of Vaccine Talk unless otherwise stated.</p>

              <h3 style={{textAlign:'left', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>Content Usage Policy</h3>
              <p className="about-lang-intro"><strong>Original Content:</strong> All original content created by Vaccine Talk is protected by copyright and may not be reproduced, distributed, or republished without explicit written permission.</p>
              
              <p className="about-lang-intro"><strong>Third-Party Materials:</strong> Vaccine leaflets, product information sheets, and other documents from pharmaceutical companies and health organizations are the property of their respective owners. These materials are provided on this website for educational and scientific purposes only. Users must comply with the copyright terms set forth by the original copyright holders.</p>

              <p className="about-lang-intro"><strong>Educational Use:</strong> Content may be used for personal, educational, and non-commercial purposes, provided that:</p>
              <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
                <li>The source is clearly credited: "Source: Vaccine Talk (www.vaccinetalk.com)"</li>
                <li>No modifications are made to the content</li>
                <li>The use is for educational purposes only</li>
                <li>No commercial benefit is derived from the use</li>
              </ul>

              <h3 style={{textAlign:'left', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>Prohibited Uses</h3>
              <p className="about-lang-intro">You may NOT:</p>
              <ul style={{marginLeft: '1.5rem', marginBottom: '1rem'}}>
                <li>Copy, reproduce, or redistribute content for commercial purposes</li>
                <li>Modify, adapt, or create derivative works from our content</li>
                <li>Use our content to promote products or services</li>
                <li>Remove copyright notices or attribution</li>
                <li>Use automated systems (bots, scrapers) to extract content</li>
              </ul>

              <h3 style={{textAlign:'left', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>Permissions and Licensing</h3>
              <p className="about-lang-intro">For requests to use Vaccine Talk content beyond what is permitted above, please contact us with details about your intended use. We will review requests on a case-by-case basis.</p>

              <h3 style={{textAlign:'left', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>Disclaimer of Liability</h3>
              <p className="about-lang-intro">Vaccine Talk is not responsible for how third parties use the content from this website. Users are solely responsible for ensuring their use complies with all applicable copyright laws.</p>

              <p className="about-lang-intro" style={{fontWeight: 700, marginTop:'2rem'}}>Last Updated: 2025</p>
            </div>

            {/* Arabic Content */}
            <div className="lang-divider" style={{margin: '2rem 0'}}></div>
            
            <div className="about-lang arabic" style={{alignItems:'flex-start', direction: 'rtl', textAlign: 'right'}}>
              <h3 style={{textAlign:'right', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginBottom:'1rem'}}>إشعار حقوق النشر</h3>
              <p className="about-lang-intro">© 2025 Vaccine Talk. جميع الحقوق محفوظة.</p>
              <p className="about-lang-intro">جميع المحتويات المنشورة على هذا الموقع، بما في ذلك على سبيل المثال لا الحصر النصوص والرسومات والشعارات والصور والمقالات والمواد القابلة للتنزيل (مثل نشرات اللقاحات ومستندات PDF)، هي ملكية فكرية لموقع Vaccine Talk ما لم يُذكر خلاف ذلك.</p>

              <h3 style={{textAlign:'right', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>سياسة استخدام المحتوى</h3>
              <p className="about-lang-intro"><strong>المحتوى الأصلي:</strong> جميع المحتويات الأصلية التي أنشأها موقع Vaccine Talk محمية بحقوق النشر ولا يجوز نسخها أو توزيعها أو إعادة نشرها دون إذن كتابي صريح.</p>
              
              <p className="about-lang-intro"><strong>المواد من أطراف ثالثة:</strong> نشرات اللقاحات وأوراق معلومات المنتجات والوثائق الأخرى من شركات الأدوية والمنظمات الصحية هي ملك لأصحابها الأصليين. يتم توفير هذه المواد على هذا الموقع لأغراض تعليمية وعلمية فقط. يجب على المستخدمين الالتزام بشروط حقوق النشر التي وضعها أصحاب حقوق النشر الأصليون.</p>

              <p className="about-lang-intro"><strong>الاستخدام التعليمي:</strong> يجوز استخدام المحتوى للأغراض الشخصية والتعليمية وغير التجارية، بشرط:</p>
              <ul style={{marginRight: '1.5rem', marginBottom: '1rem', direction: 'rtl'}}>
                <li>الاعتراف بوضوح بالمصدر: "المصدر: Vaccine Talk (www.vaccinetalk.com)"</li>
                <li>عدم إجراء أي تعديلات على المحتوى</li>
                <li>أن يكون الاستخدام لأغراض تعليمية فقط</li>
                <li>عدم الحصول على أي منفعة تجارية من الاستخدام</li>
              </ul>

              <h3 style={{textAlign:'right', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>الاستخدامات المحظورة</h3>
              <p className="about-lang-intro">لا يجوز لك:</p>
              <ul style={{marginRight: '1.5rem', marginBottom: '1rem', direction: 'rtl'}}>
                <li>نسخ أو إعادة إنتاج أو إعادة توزيع المحتوى لأغراض تجارية</li>
                <li>تعديل أو تكييف أو إنشاء أعمال مشتقة من محتوانا</li>
                <li>استخدام محتوانا للترويج للمنتجات أو الخدمات</li>
                <li>إزالة إشعارات حقوق النشر أو نسب المحتوى</li>
                <li>استخدام أنظمة آلية (البوتات، أجهزة الكشط) لاستخراج المحتوى</li>
              </ul>

              <h3 style={{textAlign:'right', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>الأذونات والتراخيص</h3>
              <p className="about-lang-intro">لطلبات استخدام محتوى Vaccine Talk بما يتجاوز ما هو مسموح به أعلاه، يرجى الاتصال بنا مع تفاصيل حول الاستخدام المقصود. سنراجع الطلبات على أساس كل حالة على حدة.</p>

              <h3 style={{textAlign:'right', fontSize:'1.3rem', fontWeight:700, color:'#40606D', marginTop:'2rem', marginBottom:'1rem'}}>إخلاء مسؤولية</h3>
              <p className="about-lang-intro">موقع Vaccine Talk غير مسؤول عن كيفية استخدام الأطراف الثالثة لمحتوى هذا الموقع. المستخدمون هم وحدهم المسؤولون عن ضمان امتثال استخدامهم لجميع قوانين حقوق النشر المعمول بها.</p>

              <p className="about-lang-intro" style={{fontWeight: 700, marginTop:'2rem'}}>آخر تحديث: 2025</p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="footer-top">
          <div className="footer-content">
            <div className="footer-section">
              <h3 className="footer-title">Contact</h3>
              <p className="footer-text">I'm always looking for new and exciting opportunities. Let's connect.</p>
              <div className="footer-social">
                <a href="https://www.facebook.com/profile.php?id=100064747760120" className="social-link" aria-label="Facebook" target="_blank" rel="noopener noreferrer"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/></svg></a>
                <a href="https://www.instagram.com/talkvaccine?utm_source=ig_web_button_share_sheet&igsh=ZDNlZDc0MzIxNw%3D%3D" className="social-link" aria-label="Instagram" target="_blank" rel="noopener noreferrer"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg></a>
                <a href="https://www.youtube.com/@VaccineTalk" className="social-link" aria-label="YouTube" target="_blank" rel="noopener noreferrer"><svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg></a>
              </div>
            </div>
            <div className="footer-section">
              <a href="/disclaimer" className="disclaimer-btn" style={{textDecoration: "none", display: "inline-block"}}>Disclaimer</a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <div className="footer-copyright">
            <p className="copyright-text">© 2025 Vaccine Talk – All rights reserved.</p>
            <p className="copyright-text">Content is original and may not be copied without permission.</p>
          </div>
          <div className="footer-policy">
            <a href="/copy" className="policy-link">Copyright & Content Policy</a>
            <span className="separator">|</span>
            <a href="/copy" className="policy-link arabic">حقوق النشر والاستخدام</a>
          </div>
        </div>
      </footer>
    </div>
  );
}

