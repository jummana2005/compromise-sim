import React, { useState, useEffect } from 'react';

// CompromiseSim.jsx
// React component (Tailwind CSS) — a safe phishing/compromise simulation
// Usage: drop into a React or Next.js project and render <CompromiseSim />

export default function CompromiseSim() {
  const [showDebrief, setShowDebrief] = useState(false);
  const [timestamp, setTimestamp] = useState('');

  useEffect(() => {
    setTimestamp(new Date().toLocaleString());
  }, []);

  function saveLocalEvent(action) {
    try {
      const history = JSON.parse(localStorage.getItem('simCompHistory') || '[]');
      history.push({ action, time: new Date().toISOString() });
      localStorage.setItem('simCompHistory', JSON.stringify(history));
      // for host visibility in dev tools only
      // eslint-disable-next-line no-console
      console.log('SIM EVENT', { action });
    } catch (e) {
      // eslint-disable-next-line no-console
      console.warn('saveLocalEvent error', e);
    }
  }

  function handleAction(action) {
    saveLocalEvent(action);
    setShowDebrief(true);
    // optional: focus on debrief for accessibility
    setTimeout(() => {
      const d = document.getElementById('compromise-debrief');
      d && d.focus();
    }, 50);
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-900 p-6">
      <div className="w-full max-w-3xl bg-gradient-to-b from-slate-800 to-slate-900 text-white rounded-2xl p-8 shadow-2xl border border-slate-700">
        {!showDebrief ? (
          <main role="main" aria-live="polite">
            <h1 className="text-2xl font-semibold text-rose-400 mb-2">تنبيه أمني — تم اكتشاف نشاط مشبوه في حسابك</h1>
            <p className="text-slate-200 mb-4">نظام الأمن رصد نشاطًا غير عادي. هذه محاكاة تدريبية — اضغطي أحد الأزرار للمتابعة.</p>

            <div className="bg-white/5 rounded-lg p-4 mb-4">
              <div className="text-sm text-slate-200">آخر نشاط مسجّل: <span className="font-semibold text-amber-300">محاولة تسجيل دخول من موقع غير مألوف</span></div>
              <div className="text-sm text-slate-200">المنصة: <span className="font-semibold text-amber-300">خدمة الجامعة / النظام الداخلي</span></div>
              <div className="text-sm text-slate-200">تاريخ/وقت (محاكاة): <span className="font-semibold text-amber-300">{timestamp}</span></div>
              <div className="mt-3 text-xs text-slate-400">ملاحظة: لا تدخل كلمات مرور أو معلومات حسّاسة في أي صفحة غير مؤكدة.</div>
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => handleAction('manual-learn')}
                className="flex-1 py-2 rounded-lg bg-rose-500 hover:bg-rose-600 font-semibold shadow-sm"
              >أخبرني أكثر</button>

              <button
                onClick={() => handleAction('manual-secure')}
                className="flex-1 py-2 rounded-lg bg-emerald-500 hover:bg-emerald-600 font-semibold shadow-sm"
              >خطوات تأمين فورية</button>
            </div>

            <p className="mt-4 text-xs text-slate-400">ملاحظة: هذه صفحة تدريبية — لا تُجمع كلمات مرور أو معلومات حسّاسة. ستظهر رسالة توعوية فور تفاعلك.</p>
          </main>
        ) : (
          <section id="compromise-debrief" tabIndex={-1} className="bg-white rounded-lg p-6 text-slate-900" aria-hidden={!showDebrief}>
            <h2 className="text-xl font-bold mb-2">انتهت المحاكاة — تجربة تدريبية</h2>
            <p className="mb-3">كانت هذه محاكاة لتعريفك بالضغط النفسي المصاحب لرسائل "تم الاختراق". لم يحدث أي اختراق فعلي.</p>

            <h3 className="font-semibold">ماذا يمكنك فعله الآن؟</h3>
            <ul className="list-decimal list-inside mb-3">
              <li>لا توجد بيانات حسّاسة مخزنة — سجّلنا فقط وقت ونوع التفاعل (محليًا في المتصفح).</li>
              <li>غيّر كلمة المرور عبر القنوات الرسمية إذا رغبت.</li>
              <li>فَعِّل المصادقة الثنائية (2FA) إن كانت متاحة.</li>
            </ul>

            <h3 className="font-semibold">خطوات سريعة</h3>
            <ol className="list-decimal list-inside mb-3">
              <li>اذهب إلى إعدادات الحساب الرسمية لتغيير كلمة المرور.</li>
              <li>راجع سجلات النشاط إن وُجدت.</li>
              <li>تواصل مع دعم الـ IT عند الحاجة.</li>
            </ol>

            <div className="flex gap-3 mt-4">
              <button onClick={() => setShowDebrief(false)} className="px-4 py-2 rounded-lg bg-slate-900 text-white border border-slate-700">إغلاق</button>
              <button
                onClick={() => {
                  // optional: open a secure guidance modal or external resource
                  saveLocalEvent('download-guide');
                  alert('دليل التوعية سيُوفّر للمشاركين من قِبل المشرف.');
                }}
                className="px-4 py-2 rounded-lg bg-emerald-600 text-white"
              >طلب دليل التوعية</button>
            </div>

            <p className="mt-4 text-xs text-slate-500">إذا كانت هذه محاكاة رسمية، سيصدر مشرف التدريب تقريرًا بإحصاءات المشاركة.</p>
          </section>
        )}
      </div>
    </div>
  );
}
