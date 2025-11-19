export default function Footer(){
  return (
    <footer className="mt-12 py-8 border-t bg-white">
      <div className="max-w-4xl mx-auto px-4 text-center text-sm text-gray-600">
        © {new Date().getFullYear()} Rezza Fahlevi — Built with Next.js & Tailwind
      </div>
    </footer>
  )
}
