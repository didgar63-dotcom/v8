import Link from 'next/link'
export default function Header(){
  return (
    <header className="sticky top-0 z-40 bg-white/80 backdrop-blur border-b">
      <div className="container flex items-center justify-between py-3">
        <Link href="/"><a className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-sky-500 to-indigo-600 flex items-center justify-center text-white font-bold">D</div>
          <div>
            <div className="text-lg font-bold leading-4">دیدگر</div>
            <div className="text-xs text-slate-500">تحلیل ویدئوهای آموزشی</div>
          </div>
        </a></Link>

        <nav className="flex items-center gap-3">
          <Link href="/upload"><a className="btn btn-primary">آپلود ویدئو</a></Link>
          <Link href="/processing"><a className="btn btn-ghost">وضعیت پردازش</a></Link>
          <Link href="/timeline"><a className="text-sm text-slate-600 hover:text-sky-600">Timeline</a></Link>
          <Link href="/report"><a className="text-sm text-slate-600 hover:text-sky-600">Report</a></Link>
        </nav>
      </div>
    </header>
  )
}
