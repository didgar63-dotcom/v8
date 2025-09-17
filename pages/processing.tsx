import Head from 'next/head'
import useSWR from 'swr'
const fetcher = (url:string)=> fetch(url).then(r=>r.json())

export default function Processing(){
  const {data} = useSWR('/api/jobs', fetcher, {refreshInterval:3000})
  const jobs = data?.jobs || []
  return (
    <>
      <Head><title>Processing — دیدگر</title></Head>
      <main className="container py-12">
        <div className="card">
          <h2 className="text-2xl font-bold mb-4">صف وضعیت پردازش</h2>
          <div className="space-y-3">
            {jobs.length===0 && <div className="text-sm text-slate-500">هیچ job فعالی وجود ندارد.</div>}
            {jobs.map((j:any)=> (
              <div key={j.job_id} className="p-3 border rounded flex items-center justify-between">
                <div>
                  <div className="font-medium">{j.metadata?.course_name || 'بدون نام'}</div>
                  <div className="text-xs text-slate-500">Job: {j.job_id}</div>
                </div>
                <div className="text-sm font-semibold">{j.status}</div>
              </div>
            ))}
          </div>
        </div>
      </main>
    </>
  )
}
