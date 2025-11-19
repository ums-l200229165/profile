import posts from '../data/posts.json'
import PostCard from '../components/PostCard'

export default function Tulisan(){
  return (
    <div>
      <h2 className="text-2xl font-semibold">Tulisan</h2>
      <p className="mt-2 text-sm text-gray-600">Koleksi tulisan dari berbagai platform. Tambahkan entry di `src/data/posts.json` untuk update otomatis.</p>

      <div className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {posts.map((p,i)=>(
          <PostCard key={i} post={p} />
        ))}
      </div>
    </div>
  )
}
