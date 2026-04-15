import Link from 'next/link'

export default function NotFound() {
  return (
    <html lang="vi">
      <body className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center">
        <h1 className="mb-4 text-6xl font-bold text-slate-950">404</h1>
        <p className="mb-8 text-lg text-slate-600">
          Trang bạn tìm kiếm không tồn tại.
        </p>
        <Link
          href="/vi"
          className="inline-flex items-center justify-center rounded-md bg-navy-600 px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-navy-700"
        >
          Về trang chủ
        </Link>
      </body>
    </html>
  )
}
