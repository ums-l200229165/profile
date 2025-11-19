import Link from 'next/link'

export default function Navbar() {
  return (
    <nav className="bg-[#fffbea] border-b-2 border-black shadow-sm">
      <div className="max-w-5xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* LOGO */}
        <div className="text-2xl font-bold tracking-wide">
          RAFAHL
        </div>

        {/* MENU */}
        <div className="flex items-center gap-6 font-medium">
            <Link href="/" className="text-sm">Home</Link>
            <Link href="/about" className="text-sm">Tentang</Link>
            <Link href="/pengalaman" className="text-sm">Pengalaman</Link>
            <Link href="/organisasi" className="text-sm">Organisasi</Link>
            <Link href="/proyek" className="text-sm">Proyek</Link>
            <Link href="/tulisan" className="text-sm font-medium">Tulisan</Link>
        </div>

        {/* BUTTON HIRE ME */}
        <Link 
          href="/kontak"
          className="px-4 py-2 bg-yellow-300 border-2 border-black rounded-lg font-semibold shadow hover:bg-yellow-400 transition"
        >
          Contact Me
        </Link>

      </div>
    </nav>
  )
}
