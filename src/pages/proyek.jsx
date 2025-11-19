import proyek from '../data/proyek.json'

export default function Proyek(){
  return (
    <div>
      <h2 className="text-2xl font-semibold">Proyek</h2>
      <div className="mt-4 grid md:grid-cols-2 gap-4">
        {proyek.map((p,i)=> (
          <div key={i} className="card">
            <div className="font-medium">{p.nama}</div>
            <div className="mt-1 text-sm text-gray-600">{p.role} — {p.tahun}</div>
            <div className="mt-2 text-sm text-gray-700">{p.deskripsi}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
