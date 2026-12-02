import type { Metadata } from 'next'
import { getAllPosts, getAllTags } from '@/lib/blog'
import { SectionHeading } from '@/components/SectionHeading'
import { BlogPageClient } from '@/components/BlogPageClient'

export const metadata: Metadata = {
  title: 'Writing',
  description:
    "Field notes from a senior engineer's seat on scale, accessibility, and agentic delivery. By Himanshu Shrivastava.",
}

export default function BlogPage() {
  const posts = getAllPosts()
  const allTags = getAllTags()

  return (
    <div className="pt-20">
      <div className="section">
        <SectionHeading
          title="Writing"
          subtitle="Field notes from a senior engineer's seat: scale, accessibility, and agentic delivery."
          id="blog-heading"
        />

        <BlogPageClient posts={posts} allTags={allTags} />
      </div>
    </div>
  )
}
