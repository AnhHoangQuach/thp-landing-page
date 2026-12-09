import Link from "next/link";

export default function NotFound() {
  return (
    <main className="grid min-h-[100svh] place-items-center bg-ocean-950 px-6 text-center text-white">
      <div>
        <p className="eyebrow eyebrow-light justify-center">404</p>
        <h1 className="display-lg mt-6">Không tìm thấy trang</h1>
        <p className="mt-4 text-white/70">Page not found.</p>
        <Link href="/" className="mt-8 inline-flex h-12 items-center rounded-full bg-gold px-7 font-medium text-ocean-950">
          Về trang chủ · Home
        </Link>
      </div>
    </main>
  );
}
