// app/blog/page.tsx
import { client } from "@/lib/sanity.client";
import { groq } from "next-sanity";
import Link from "next/link";
import { Post } from "@/types/Post"; // قد تحتاج لتعريف هذا النوع لاحقًا

// الاستعلام (GROQ) لجلب البيانات الأساسية للمقالات
const POSTS_QUERY = groq`
  *[_type == "post" && defined(slug.current)] {
    _id,
    title,
    "slug": slug.current,
    publishedAt,
    "authorName": author->name // جلب اسم المؤلف
  } | order(publishedAt desc)
`;

export default async function BlogPage() {
  // جلب البيانات من Sanity باستخدام العميل
  const posts: Post[] = await client.fetch(POSTS_QUERY);

  return (
    <div className="container mx-auto py-12 px-4 min-h-screen">
      <h1 className="text-5xl font-extrabold mb-10 text-white">My Technical Blog</h1>

      {posts.length > 0 ? (
        <div className="space-y-8">
          {posts.map((post) => (
            <article key={post._id} className="bg-[#1a1a1a] p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition duration-300">
              {/* الرابط يقود إلى صفحة تفاصيل المقالة */}
              <Link href={`/blog/${post.slug}`} className="block">
                <h2 className="text-3xl font-semibold text-purple-400 hover:text-purple-300 transition">{post.title}</h2>
              </Link>
              <p className="text-gray-400 mt-2 text-sm">
                Published on {new Date(post.publishedAt).toLocaleDateString()} by {post.authorName || 'Unknown Author'}
              </p>
            </article>
          ))}
        </div>
      ) : (
        <p className="text-gray-400">No blog posts found yet. Check your Sanity Studio!</p>
      )}
    </div>
  );
}
