import organisasi from '../data/organisasi.json'

export default function Organisasi(){
  return (
    <div>
      <h2 className="text-2xl font-semibold">Organisasi & Kepemimpinan</h2>
      <div className="mt-4 grid gap-4">
        {organisasi.map((o,i)=> (
          <div key={i} className="card">
            <div className="font-medium">{o.nama}</div>
            <div className="mt-1 text-sm text-gray-600">{o.peran} — {o.tahun}</div>
            <div className="mt-2 text-sm text-gray-700">{o.keterangan}</div>
          </div>
        ))}
      </div>
    </div>
  )
}
