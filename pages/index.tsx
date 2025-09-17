import Head from 'next/head'
export default function Home(){
  return (
    <>
      <Head><title>دیدگر — تحلیل ویدئوهای آموزشی</title></Head>
      <main className="container py-16">
        <section className="grid lg:grid-cols-2 gap-8 items-center">
          <div>
            <div className="text-sm text-sky-600 font-semibold mb-2">نسخهٔ MVP → Global Platform</div>
            <h1 className="text-4xl font-extrabold mb-4">پلتفرم مولتی‌مدال تحلیل ویدئوهای آموزشی</h1>
            <p className="mb-6 text-slate-700">آپلود ویدئو، ترنسکریپت خودکار، تحلیل کیفیت محتوای آموزشی، پیشنهادات تصحیح و داشبورد قابل اتکا برای اساتید و سازمان‌ها.</p>
            <div className="flex gap-3">
              <a className="btn btn-primary" href="/upload">شروع آپلود</a>
              <a className="btn btn-ghost" href="/processing">مشاهده وضعیت پردازش</a>
            </div>
          </div>
          <div className="card">
            <h4 className="font-semibold mb-2">ویژگی‌ها</h4>
            <ul className="text-sm space-y-2">
              <li>ترنسکریپت خودکار (OpenAI Whisper یا سرویس انتخابی)</li>
              <li>تحلیل تخصصی با GPT برای accuracy / clarity</li>
              <li>خروجی JSON قابل دانلود و audit trail</li>
              <li>قابلیت توسعه برای پایگاه‌داده و storage ابری</li>
            </ul>
          </div>
        </section>
      </main>
    </>
  )
}
