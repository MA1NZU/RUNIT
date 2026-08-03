'use client'
import { useState, useEffect } from 'react'
import { supabase, Post } from '@/lib/supabase'

export default function AdminPage() {
  const [posts, setPosts] = useState<Post[]>([])
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({
    title: '',
    slug: '',
    excerpt: '',
    content: '',
    author: 'Snapshots Team',
    category: 'Patch Notes',
    video_url: '',
    published: true
  })
  const [status, setStatus] = useState('')

  useEffect(() => {
    fetchPosts()
  }, [])

  async function fetchPosts() {
    if (!supabase) return
    const { data } = await supabase.from('posts').select('*').order('created_at', { ascending: false })
    if (data) setPosts(data as Post[])
  }

  function generateSlug(title: string) {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').substring(0, 60)
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    setStatus('Saving...')

    const payload = {
      ...form,
      slug: form.slug || generateSlug(form.title),
      created_at: new Date().toISOString()
    }

    if (!supabase) {
      setStatus('⚠️ Supabase not connected. Add env vars in .env.local - showing preview mode.')
      setLoading(false)
      return
    }

    const { error } = await supabase.from('posts').insert(payload)
    if (error) {
      setStatus(`❌ Error: ${error.message}. Did you run the SQL schema?`)
    } else {
      setStatus('✅ Published! It will appear on homepage.')
      setForm({ title: '', slug: '', excerpt: '', content: '', author: 'Snapshots Team', category: 'Patch Notes', video_url: '', published: true })
      fetchPosts()
    }
    setLoading(false)
  }

  async function deletePost(id: string) {
    if (!supabase || !confirm('Delete this post?')) return
    await supabase.from('posts').delete().eq('id', id)
    fetchPosts()
  }

  return (
    <main className="min-h-screen bg-[#B1B8FF] py-6 md:py-10 px-4">
      <div className="max-w-[900px] mx-auto grid md:grid-cols-[1.2fr_0.8fr] gap-6">
        {/* Form */}
        <div className="bg-white border-[3px] border-black shadow-[8px_8px_0px_#0B0E3D] p-6 md:p-8">
          <h1 className="heading-condensed text-[28px] text-[#0B0E3D]">WRITE NEW PATCH NOTE</h1>
          <p className="text-[12px] mt-1 opacity-60 font-bold uppercase tracking-widest">This will publish to your live news site</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-5">
            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest">Title (ALL CAPS like screenshot)</label>
              <input
                value={form.title}
                onChange={e => setForm({...form, title: e.target.value, slug: generateSlug(e.target.value)})}
                placeholder="WHAT'S NEW IN..."
                className="mt-1 w-full border-[2px] border-black px-3 py-2.5 text-[14px] font-bold uppercase outline-none focus:shadow-[3px_3px_0px_black]"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest">Slug (URL)</label>
                <input value={form.slug} onChange={e=>setForm({...form, slug: e.target.value})} className="mt-1 w-full border-[2px] border-black px-3 py-2 text-[13px] outline-none" />
              </div>
              <div>
                <label className="text-[11px] font-bold uppercase tracking-widest">Category</label>
                <select value={form.category} onChange={e=>setForm({...form, category: e.target.value})} className="mt-1 w-full border-[2px] border-black px-3 py-2 text-[13px] font-bold uppercase">
                  <option>Patch Notes</option>
                  <option>News</option>
                  <option>Event</option>
                  <option>Dev Blog</option>
                </select>
              </div>
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest">Excerpt (Short intro below title)</label>
              <textarea
                value={form.excerpt}
                onChange={e=>setForm({...form, excerpt: e.target.value})}
                placeholder="Pull off the most daring operation..."
                rows={2}
                className="mt-1 w-full border-[2px] border-black px-3 py-2.5 text-[14px] outline-none resize-none"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest">Content (Use ## for Big headings, ### for small like CRACK THE DIAMOND) [VIDEO] for video embed</label>
              <textarea
                value={form.content}
                onChange={e=>setForm({...form, content: e.target.value})}
                placeholder={`## INTRODUCING VENTURE 2 SEASON 2\n\nStory here...\n\n[VIDEO]\n\n### CRACK THE DIAMOND\n\nDetails...`}
                rows={12}
                className="mt-1 w-full border-[2px] border-black px-3 py-3 text-[13px] leading-[1.6] outline-none font-mono"
                required
              />
            </div>

            <div>
              <label className="text-[11px] font-bold uppercase tracking-widest">YouTube Embed URL (optional)</label>
              <input value={form.video_url} onChange={e=>setForm({...form, video_url: e.target.value})} placeholder="https://www.youtube.com/embed/..." className="mt-1 w-full border-[2px] border-black px-3 py-2 text-[13px] outline-none" />
              <p className="text-[10px] opacity-60 mt-1">Paste embed URL. Leave empty to get the dark neon placeholder like screenshot.</p>
            </div>

            <button disabled={loading} className="w-full bg-[#0B0E3D] text-white py-3 font-bold uppercase tracking-widest text-[13px] border-[3px] border-black shadow-[4px_4px_0px_black] hover:translate-y-[-1px] disabled:opacity-50">
              {loading ? 'Publishing...' : 'Publish Patch Note →'}
            </button>

            {status && <div className="p-3 bg-[#B1B8FF] border-[2px] border-black text-[13px] font-bold">{status}</div>}
          </form>
        </div>

        {/* Live preview + list */}
        <div className="space-y-4">
          <div className="bg-[#0B0E3D] text-white border-[3px] border-black p-4">
            <h3 className="font-bold text-[11px] uppercase tracking-widest opacity-70">Setup Checklist</h3>
            <ol className="mt-3 space-y-2 text-[12px] leading-[1.5]">
              <li>1. Create Supabase project</li>
              <li>2. Run SQL from <code>supabase.sql</code> in SQL Editor</li>
              <li>3. Copy URL + anon key to <code>.env.local</code></li>
              <li>4. Push to GitHub → Import to Vercel</li>
              <li>5. Add same env vars in Vercel settings</li>
            </ol>
            <div className="mt-4 p-2 bg-white/10 text-[10px] font-mono">
              NEXT_PUBLIC_SUPABASE_URL<br/>NEXT_PUBLIC_SUPABASE_ANON_KEY
            </div>
          </div>

          <div className="bg-white border-[3px] border-black p-4">
            <h3 className="heading-condensed text-[18px]">YOUR POSTS ({posts.length})</h3>
            <div className="mt-3 space-y-2 max-h-[400px] overflow-auto">
              {posts.length === 0 && <p className="text-[12px] opacity-60">{supabase ? 'No posts yet' : 'Connect Supabase to see posts'}</p>}
              {posts.map(p => (
                <div key={p.id} className="flex justify-between items-start gap-2 border-b py-2">
                  <div>
                    <div className="text-[11px] font-bold uppercase line-clamp-2">{p.title}</div>
                    <div className="text-[10px] opacity-60">/{p.slug}</div>
                  </div>
                  <button onClick={()=>deletePost(p.id)} className="text-[10px] bg-red-500 text-white px-2 py-1 font-bold">DEL</button>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border-[3px] border-black p-4">
            <h3 className="font-bold text-[11px] uppercase tracking-widest">How to match screenshot exactly</h3>
            <p className="text-[12px] mt-2 leading-[1.6]">
              The video block with neon lines is automatic — just type <code>[VIDEO]</code> in your content where you want it.<br/><br/>
              Use <code>##</code> for headings like "INTRODUCING..." and <code>###</code> for "CRACK THE DIAMOND".<br/><br/>
              Title automatically uses Anton font, all caps, condensed like Fortnite.
            </p>
          </div>
        </div>
      </div>
    </main>
  )
}
