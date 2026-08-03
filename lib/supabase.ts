import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

// For client-side usage - will work even if env not set (fallback to mock)
export const supabase = supabaseUrl && supabaseAnonKey 
  ? createClient(supabaseUrl, supabaseAnonKey)
  : null

export type Post = {
  id: string
  slug: string
  title: string
  excerpt: string
  content: string
  author: string
  category: string
  cover_image?: string
  video_url?: string
  published: boolean
  created_at: string
}

// Mock data that looks EXACTLY like your screenshot
export const MOCK_POSTS: Post[] = [
  {
    id: '1',
    slug: 'venture-2-season-2-after-hours',
    title: "WHAT'S NEW IN SNAPSHOTS VENTURE 2 SEASON 2: AFTER HOURS",
    excerpt: "Pull off the most daring and sophisticated operation the Island has ever seen in Snapshots Venture 2 Season 2: After Hours, starting March 10.",
    content: `Pull off the most daring and sophisticated operation the Island has ever seen in Snapshots Venture 2 Season 2: After Hours, starting March 10.

## INTRODUCING VENTURE 2 SEASON 2: AFTER HOURS

The nighttime takes over the Island – the city lights glow brighter, the security is tighter, and the stakes are higher than ever. Your crew has been planning this for months.

[VIDEO]

### CRACK THE DIAMOND

The mysterious Crystalline Corporation has set up its facilities, draining the Island's resources to fund its growth in the luxury business. Business is booming.. literally.

Infiltrate their high-security vaults, bypass laser grids, and crack the Diamond – a gem so pure it powers their entire operation. But be warned: the Corporation has hired elite guards who won't go down without a fight.

**NEW FEATURES:**
- **Heist Gadgets:** Grappler, Lockpick Kit, and EMP Grenades
- **New POIs:** Diamond District, Crystalline HQ, and Underground Tunnels
- **Vault Keys:** Collect Keycards from bosses to access legendary loot

### NEW WEAPONS & ITEMS

Stealth is key. Arm yourself with the suppressed Mammoth Pistol, the infiltrator's Pump Shotgun, and the new Drill that can break through vault walls.

Get ready to go After Hours.

*Venture 2 Season 2 launches March 10 at 2AM ET. Downtime begins at midnight.*`,
    author: "Snapshots Team",
    category: "Patch Notes",
    video_url: "https://www.youtube.com/embed/dQw4w9WgXcQ",
    cover_image: "",
    published: true,
    created_at: "2025-03-03T00:00:00.000Z",
  },
  {
    id: '2',
    slug: 'season-2-balance-patch',
    title: "VENTURE 2 SEASON 2 BALANCE UPDATE: LOOT POOL CHANGES",
    excerpt: "We've adjusted weapon spawn rates and vault rewards based on your feedback from the first week of After Hours.",
    content: `Thanks for all the feedback on Week 1 of After Hours!

We're making some balance changes to make heists feel more rewarding.

## BALANCE PATCH - MARCH 17

- Increased Vault gold by 25%
- Reduced Guard spawn rate in Diamond District
- Suppressed Pistol damage increased from 26 to 29
- Fixed bug where Drill could not break vault walls

Keep the feedback coming!`,
    author: "Snapshots Team",
    category: "Patch Notes",
    published: true,
    created_at: "2025-03-17T00:00:00.000Z",
  },
  {
    id: '3',
    slug: 'welcome-to-snapshots',
    title: "WELCOME TO SNAPSHOTS: WHAT'S NEW IN 2025",
    excerpt: "Everything you need to know about the new era of Snapshots, our community-driven shooter.",
    content: `Welcome! This is the beginning of something new.

### OUR VISION

Snapshots is a community-driven tactical shooter where every season is built with players.

Stay tuned for more news!`,
    author: "Snapshots Team",
    category: "News",
    published: true,
    created_at: "2025-02-10T00:00:00.000Z",
  }
]

export async function getPosts(): Promise<Post[]> {
  if (!supabase) return MOCK_POSTS
  const { data, error } = await supabase
    .from('posts')
    .select('*')
    .eq('published', true)
    .order('created_at', { ascending: false })
  if (error || !data || data.length === 0) return MOCK_POSTS
  return data as Post[]
}

export async function getPostBySlug(slug: string): Promise<Post | null> {
  if (!supabase) return MOCK_POSTS.find(p => p.slug === slug) || null
  const { data, error } = await supabase.from('posts').select('*').eq('slug', slug).single()
  if (error || !data) return MOCK_POSTS.find(p => p.slug === slug) || null
  return data as Post
}
