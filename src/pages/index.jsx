import Navbar from "../components/Navbar";

export default function Home() {
  return (
    <>
      <Navbar />

      {/* HERO SECTION */}
      <div className="bg-[#fffbea] w-full py-20">
        <div className="max-w-6xl mx-auto px-6 md:px-10 grid md:grid-cols-2 gap-12 items-center">

          {/* TEXT AREA */}
          <div>
            <p className="text-xl mb-1">Hi There 👋</p>

            <h1 className="text-6xl font-extrabold leading-tight">
              I'm <span className="text-yellow-400">Rezza</span> <br />
              <span className="text-yellow-400">Fahlevi</span>
            </h1>

            <p className="mt-4 text-gray-700 text-lg font-medium">
              Informatics Student · Writer · Youth Activist
            </p>

            <p className="mt-5 text-gray-800 max-w-xl">
              Saya membuat proyek digital, menulis artikel, dan aktif dalam organisasi kepemudaan.
              Portofolio ini menampilkan pengalaman, proyek, dan tulisan saya.
            </p>

            {/* BUTTONS */}
            <div className="mt-8 flex flex-wrap gap-4">
              <a 
                href="/Rezza-CV.pdf"
                className="px-6 py-3 border-2 border-black bg-yellow-300 font-semibold rounded-xl shadow hover:bg-yellow-400 transition"
              >
                Download CV
              </a>

              <a 
                href="/portfolio.pdf"
                className="px-6 py-3 border-2 border-black bg-white font-semibold rounded-xl shadow hover:bg-gray-50 transition"
              >
                Download Portfolio
              </a>
            </div>

            {/* SOCIAL BUTTONS */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a href="#" className="px-5 py-2 bg-blue-600 text-white rounded-lg">LinkedIn</a>
              <a href="#" className="px-5 py-2 border-2 border-black rounded-lg">Instagram</a>
              <a href="mailto:email@example.com" className="px-5 py-2 border-2 border-black rounded-lg">Email</a>
            </div>
          </div>

          {/* PHOTO */}
          <div className="flex justify-center md:justify-end">
            <div className="w-[280px] h-[380px] rounded-3xl overflow-hidden shadow-xl border-4 border-black bg-white">
              <img 
                src="/images/profile.jpg"
                alt="Rezza"
                className="w-full h-full object-cover"
              />
            </div>
          </div>

        </div>
      </div>



      {/* WHAT DO I DO SECTION */}
      <div className="w-full py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10">

          <h2 className="text-4xl font-bold text-center mb-12">
            What Do I Do?
          </h2>

          <div className="grid md:grid-cols-3 gap-8">

            {/* Card 1 */}
            <div className="bg-[#fffbea] border-2 border-black rounded-2xl p-8 text-center shadow-lg 
                            max-w-[320px] mx-auto min-h-[260px] flex flex-col items-center">
              <div className="text-5xl mb-4">🎨</div>
              <h3 className="text-xl font-bold mb-2">UI/UX Design</h3>
              <p className="text-gray-700">
                Mendesain antarmuka yang nyaman, bersih, dan menjaga pengalaman pengguna tetap optimal.
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-[#fffbea] border-2 border-black rounded-2xl p-8 text-center shadow-lg 
                            max-w-[320px] mx-auto min-h-[260px] flex flex-col items-center">
              <div className="text-5xl mb-4">💻</div>
              <h3 className="text-xl font-bold mb-2">Web Development</h3>
              <p className="text-gray-700">
                Membuat website responsif, modern, dan mudah diakses oleh pengguna di berbagai perangkat.
              </p>
            </div>

            {/* Card 3 */}
            <div className="bg-[#fffbea] border-2 border-black rounded-2xl p-8 text-center shadow-lg 
                            max-w-[320px] mx-auto min-h-[260px] flex flex-col items-center">
              <div className="text-5xl mb-4">✍️</div>
              <h3 className="text-xl font-bold mb-2">Writing & Research</h3>
              <p className="text-gray-700">
                Menulis artikel, opini, dan riset dengan pendekatan analitis dan bahasa yang komunikatif.
              </p>
            </div>

          </div>
        </div>
      </div>



      {/* EXPERIENCE SECTION */}
      <div className="w-full py-20 bg-[#fffbea]">
        <div className="max-w-6xl mx-auto px-6 md:px-10">

          <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>

          <div className="space-y-10">

            {/* ITEM 1 */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start bg-white 
                            border-2 border-black rounded-2xl p-6 shadow-lg">
              <div>
                <h3 className="text-2xl font-semibold">Gubernur BEM FKI 2023</h3>
                <p className="text-gray-700 mt-2">
                  Memimpin pergerakan mahasiswa fakultas, mengkoordinasi program kerja, advokasi, 
                  dan kegiatan akademik serta sosial.
                </p>
              </div>
              <p className="mt-3 md:mt-0 font-medium text-gray-600">Universitas Muhammadiyah Surakarta</p>
            </div>

            {/* ITEM 2 */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start bg-white 
                            border-2 border-black rounded-2xl p-6 shadow-lg">
              <div>
                <h3 className="text-2xl font-semibold">Bidang Pengkajian IPM Jateng</h3>
                <p className="text-gray-700 mt-2">
                  Menyusun kajian ilmiah, riset, dan pengembangan intelektual pelajar Muhammadiyah.
                </p>
              </div>
              <p className="mt-3 md:mt-0 font-medium text-gray-600">2023–2025</p>
            </div>

            {/* ITEM 3 */}
            <div className="flex flex-col md:flex-row md:justify-between md:items-start bg-white 
                            border-2 border-black rounded-2xl p-6 shadow-lg">
              <div>
                <h3 className="text-2xl font-semibold">Tim Materi Musywil IPM</h3>
                <p className="text-gray-700 mt-2">
                  Merancang materi persidangan dan dokumen arah gerak organisasi.
                </p>
              </div>
              <p className="mt-3 md:mt-0 font-medium text-gray-600">IPM Jawa Tengah</p>
            </div>

          </div>
        </div>
      </div>



      {/* ORGANIZATION SECTION */}
      <div className="w-full py-20 bg-white">
        <div className="max-w-6xl mx-auto px-6 md:px-10">

          <h2 className="text-4xl font-bold mb-12 text-center">Organization</h2>

          <div className="space-y-10">

            {/* ORGANISASI 1 */}
            <div className="border-2 border-black rounded-2xl p-6 shadow-lg bg-[#fffbea]">
              <h3 className="text-2xl font-semibold">Ikatan Mahasiswa Muhammadiyah (IMM)</h3>
              <p className="text-gray-700 mt-2">
                Berproses di IMM Adam Malik dan Korkom, fokus pada pengembangan intelektual, kaderisasi, 
                dan gerakan mahasiswa.
              </p>
            </div>

            {/* ORGANISASI 2 */}
            <div className="border-2 border-black rounded-2xl p-6 shadow-lg bg-[#fffbea]">
              <h3 className="text-2xl font-semibold">Ikatan Pelajar Muhammadiyah (IPM)</h3>
              <p className="text-gray-700 mt-2">
                Berpengalaman dalam perkaderan Taruna Melati, penyusunan kajian, 
                dan mengelola program keilmuan pelajar Muhammadiyah.
              </p>
            </div>

            {/* ORGANISASI 3 */}
            <div className="border-2 border-black rounded-2xl p-6 shadow-lg bg-[#fffbea]">
              <h3 className="text-2xl font-semibold">Relawan & Pengabdian</h3>
              <p className="text-gray-700 mt-2">
                Terlibat dalam pengabdian masyarakat di Boyolali & Karimunjawa, 
                mengajar, mengembangkan literasi, dan pemberdayaan pemuda.
              </p>
            </div>

          </div>

        </div>
      </div>
    </>
  );
}
