'use client'
import { Post } from '@/lib/supabase'
import Link from 'next/link'

function formatDate(dateStr: string) {
  const d = new Date(dateStr)
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })
}

export function PostView({ post }: { post: Post }) {
  return (
    <article className="bg-white max-w-[760px] mx-auto shadow-[0_0_0_0_transparent] md:shadow-[8px_8px_0px_#0B0E3D] border-0 md:border-[3px] border-black">
      {/* Header meta */}
      <div className="px-8 md:px-12 pt-10 pb-2">
        <div className="flex items-center gap-2 text-[12px]">
          <div className="w-6 h-6 bg-[#2E5BFF] rounded-full flex items-center justify-center">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="white"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10c.54 0 1.07-.05 1.59-.14v-4.49l-1.09-.3C10.5 16.5 9 14.48 9 12c0-2.5 2-4.5 4.5-4.5 1.54 0 2.9.77 3.7 1.93l2.5-2.5C18.32 4.92 15.36 3.5 12 3.5c-4.69 0-8.5 3.81-8.5 8.5 0 3.36 1.92 6.27 4.73 7.68l.31 1.23C5.02 19.39 2 16.07 2 12 2 6.48 6.48 2 12 2zm4.2 14.2L11 13V7h1.5v5.2l4.5 2.7-.8 1.3z"/></svg>
          </div>
          <span className="font-bold text-[#0B0E3D]/70">{post.author}</span>
          <span className="text-[#0B0E3D]/50">·</span>
          <span className="text-[#0B0E3D]/50">{formatDate(post.created_at)}</span>
        </div>
      </div>

      {/* Title */}
      <div className="px-8 md:px-12 pb-6">
        <h1 className="heading-condensed text-[28px] md:text-[36px] text-[#0B0E3D] leading-[0.9] tracking-[0.01em]">
          {post.title}
        </h1>
      </div>

      {/* Excerpt */}
      <div className="px-8 md:px-12 pb-6">
        <p className="text-[14px] md:text-[15px] leading-[1.6] text-[#0B0E3D]/90 max-w-[90%]">
          {post.excerpt}
        </p>
      </div>

      {/* Content */}
      <div className="px-8 md:px-12 pb-10">
        <ContentRenderer content={post.content} videoUrl={post.video_url} />
      </div>

      {/* Footer */}
      <div className="px-8 md:px-12 py-5 bg-[#0B0E3D] flex justify-between items-center">
        <span className="text-white font-bold text-[11px] tracking-widest uppercase">{post.category} · {formatDate(post.created_at)}</span>
        <button onClick={()=>navigator.clipboard.writeText(window.location.href)} className="text-white/70 hover:text-white text-[11px] font-bold uppercase tracking-widest">Copy Link</button>
      </div>
    </article>
  )
}

function ContentRenderer({ content, videoUrl }: { content: string, videoUrl?: string }) {
  const parts = content.split('[VIDEO]')

  return (
    <div className="prose prose-sm max-w-none">
      {parts.map((part, i) => (
        <div key={i}>
          <div className="whitespace-pre-wrap text-[14px] leading-[1.7] text-[#0B0E3D]/85">
            {part.split('\n').map((line, idx) => {
              const trimmed = line.trim()
              if (trimmed.startsWith('## ')) {
                return <h2 key={idx} className="heading-condensed !mt-8 !mb-4 text-[22px] md:text-[24px] text-[#0B0E3D]">{trimmed.replace('## ', '')}</h2>
              }
              if (trimmed.startsWith('### ')) {
                return <h3 key={idx} className="heading-condensed !mt-6 !mb-3 text-[18px] md:text-[20px] text-[#0B0E3D]">{trimmed.replace('### ', '')}</h3>
              }
              if (trimmed.startsWith('- **')) {
                return <div key={idx} className="flex gap-2 mt-2 text-[14px]"><span className="mt-1">•</span><span dangerouslySetInnerHTML={{__html: formatBold(trimmed.replace('- ', ''))}} /></div>
              }
              if (trimmed.startsWith('- ')) {
                return <div key={idx} className="flex gap-2 mt-1 text-[14px]"><span>•</span><span>{trimmed.replace('- ', '')}</span></div>
              }
              if (trimmed.startsWith('*') && trimmed.endsWith('*')) {
                return <p key={idx} className="italic text-[12px] opacity-70 mt-4">{trimmed.replaceAll('*','')}</p>
              }
              if (!trimmed) return <div key={idx} className="h-3" />
              return <p key={idx} className="mt-3">{formatParagraph(trimmed)}</p>
            })}
          </div>
          {i < parts.length - 1 && (
            <VideoEmbed url={videoUrl} />
          )}
        </div>
      ))}
    </div>
  )
}

function formatBold(text: string) {
  return text.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
}

function formatParagraph(text: string) {
  const parts = text.split(/(\*\*.*?\*\*)/g)
  return parts.map((p, i) => {
    if (p.startsWith('**') && p.endsWith('**')) {
      return <strong key={i}>{p.replaceAll('**','')}</strong>
    }
    return <span key={i}>{p}</span>
  })
}

export function VideoEmbed({ url }: { url?: string }) {
  const [playing, setPlaying] = React.useState(false)
  
  if (!url) {
    // Fake video thumbnail like in screenshot
    return (
      <div className="my-8 w-full aspect-[16/9] bg-[#0a0a12] relative overflow-hidden group cursor-pointer border-[2px] border-black" onClick={()=>setPlaying(true)}>
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#1a1a2a_0%,_#0a0a12_70%)]" />
        {/* Neon lines like screenshot */}
        <div className="absolute top-4 right-0 w-[180px] h-[3px] bg-white rotate-[25deg] translate-x-8 shadow-[0_0_10px_white]"/>
        <div className="absolute top-8 right-0 w-[180px] h-[3px] bg-white rotate-[25deg] translate-x-8 opacity-80"/>
        <div className="absolute top-10 right-2 w-[40px] h-[3px] bg-[#00D8FF] rotate-[25deg] translate-x-8 shadow-[0_0_8px_#00D8FF]"/>
        
        <div className="absolute bottom-6 left-0 w-[180px] h-[3px] bg-white rotate-[25deg] -translate-x-8 shadow-[0_0_10px_white]"/>
        <div className="absolute bottom-10 left-0 w-[180px] h-[3px] bg-white rotate-[25deg] -translate-x-8 opacity-80"/>
        <div className="absolute bottom-12 left-2 w-[40px] h-[3px] bg-[#00D8FF] rotate-[25deg] -translate-x-8 shadow-[0_0_8px_#00D8FF]"/>

        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-0 h-0 border-l-[18px] border-l-white border-y-[12px] border-y-transparent ml-2 group-hover:scale-110 transition-transform" />
        </div>
        {!playing && <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition" />}
      </div>
    )
  }

  return (
    <div className="my-8 w-full aspect-video bg-black border-[3px] border-black overflow-hidden">
      <iframe
        className="w-full h-full"
        src={url}
        title="Video"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      />
    </div>
  )
}

import React from 'react'
