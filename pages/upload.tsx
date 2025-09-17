import Head from 'next/head'
import { useState } from 'react'
import useSWR from 'swr'
const fetcher = (url:string) => fetch(url).then(r=>r.json())

export default function Upload(){
  const [file, setFile] = useState<File | null>(null)
  const [course, setCourse] = useState('')
  const [instructor, setInstructor] = useState('')
  const [consent, setConsent] = useState(true)
  const [message, setMessage] = useState('')

  async function submit(e:any){
    e.preventDefault()
    if(!file){ setMessage('لطفاً یک فایل انتخاب کنید'); return }
    setMessage('در حال ارسال...')
    const fd = new FormData()
    fd.append('video', file)
    fd.append('course_name', course)
    fd.append('instructor', instructor)
    fd.append('consent', consent ? 'true' : 'false')
    try{
      const res = await fetch('/api/upload', { method: 'POST', body: fd })
      const json = await res.json()
      if(res.ok){
        setMessage('Job ایجاد شد: ' + json.job_id)
      } else {
        setMessage('خطا: ' + (json.error || 'نامشخص'))
      }
    }catch(err:any){
      setMessage('خطا در اتصال: ' + String(err))
    }
  }

  return (
    <>
      <Head><title>Upload — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card max-w-xl mx-auto">
          <h2 className="text-2xl font-bold mb-4">آپلود ویدئو برای تحلیل</h2>
          <form onSubmit={submit} className="space-y-4">
            <div>
              <label className="text-sm">نام درس</label>
              <input className="w-full border rounded p-2 mt-1" value={course} onChange={e=>setCourse(e.target.value)} />
            </div>
            <div>
              <label className="text-sm">نام مدرس</label>
              <input className="w-full border rounded p-2 mt-1" value={instructor} onChange={e=>setInstructor(e.target.value)} />
            </div>
            <div>
              <label className="text-sm">فایل ویدئو</label>
              <input className="w-full mt-1" type="file" accept="video/*,audio/*" onChange={e=>setFile(e.target.files?.[0]||null)} />
            </div>
            <div className="flex items-center gap-3">
              <input id="consent" type="checkbox" checked={consent} onChange={e=>setConsent(e.target.checked)} />
              <label htmlFor="consent" className="text-sm">اجازه استفاده ناشناس برای بهبود مدل (اختیاری)</label>
            </div>
            <div className="flex items-center gap-3">
              <button className="btn btn-primary" type="submit">آپلود و ایجاد Job</button>
              <div className="text-sm text-slate-600">{message}</div>
            </div>
          </form>
        </div>
      </main>
    </>
  )
}
