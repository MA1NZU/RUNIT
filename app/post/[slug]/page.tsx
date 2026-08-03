import { getPostBySlug, getPosts } from '@/lib/supabase'
import { PostView } from '@/components/PostCard'
import Link from 'next/link'

export const dynamic = 'force-dynamic'

export default async function PostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug)

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="bg-white border-[3px] border-black p-12 text-center">
          <h1 className="heading-condensed text-[28px]">POST NOT FOUND</h1>
          <Link href="/" className="mt-4 inline-block bg-[#0B0E3D] text-white px-4 py-2 text-[12px] font-bold uppercase">Back Home</Link>
        </div>
      </div>
    )
  }

  const allPosts = await getPosts()
  const nextPosts = allPosts.filter(p => p.id !== post.id).slice(0, 2)

  return (
    <main className="min-h-screen bg-[#B1B8FF] md:py-10">
      <div className="px-0 md:px-4">
        <Link href="/" className="max-w-[760px] mx-auto mb-6 flex items-center gap-2 text-[11px] font-bold uppercase tracking-widest px-6 md:px-0 hover:opacity-70">
          <span>←</span> Back to News
        </Link>
        <PostView post={post} />

        {nextPosts.length > 0 && (
          <div className="max-w-[760px] mx-auto mt-8 px-4 md:px-0">
            <h2 className="heading-condensed text-[18px] mb-3">CONTINUE READING</h2>
            <div className="grid md:grid-cols-2 gap-3">
              {nextPosts.map(p => (
                <Link key={p.id} href={`/post/${p.slug}`} className="bg-white border-[3px] border-black p-4 hover:shadow-[4px_4px_0px_#0B0E3D] transition-all">
                  <div className="text-[10px] font-bold uppercase opacity-60">{p.category}</div>
                  <div className="heading-condensed text-[16px] mt-1 leading-[0.95]">{p.title}</div>
                </Link>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  )
}
