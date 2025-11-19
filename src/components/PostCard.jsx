export default function PostCard({post}){
  return (
    <a href={post.url} target="_blank" rel="noreferrer" className="block card hover:shadow-md">
      <div className="text-sm text-gray-500">{post.media} — {post.tahun}</div>
      <h3 className="mt-2 font-semibold text-gray-900">{post.judul}</h3>
      <div className="mt-3 text-sm text-blue-600">Baca →</div>
    </a>
  )
}
