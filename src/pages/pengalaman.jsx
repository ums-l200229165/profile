import pengalaman from '../data/pengalaman.json'

export default function Pengalaman(){
  return (
    <div>
      <h2 className="text-2xl font-semibold">Pengalaman</h2>
      <div className="mt-4 grid gap-4">
        {pengalaman.map((p,i)=> (
          <div key={i} className="card">
            <div className="text-sm text-gray-500">{p.tahun} — {p.jenis}</div>
            <div className="mt-1 font-medium">{p.judul}</div>
            <div className="mt-2 text-sm text-gray-700">{p.keterangan}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
