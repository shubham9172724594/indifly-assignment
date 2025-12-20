import Image from 'next/image';
import Link from 'next/link';

const blogPosts = [
  {
    id: 1,
    title: 'Lorem Ipsum blog Title',
    excerpt: 'Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title',
    image: '/images/blog-image.png',
    slug: 'blog-post-1',
  },
  {
    id: 2,
    title: 'Lorem Ipsum blog Title',
    excerpt: 'Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title',
    image: '/images/blog-image.png',
    slug: 'blog-post-2',
  },
  {
    id: 3,
    title: 'Lorem Ipsum blog Title',
    excerpt: 'Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title Lorem Ipsum Subtext Title',
    image: '/images/blog-image.png',
    slug: 'blog-post-3',
  },
];

export default function Blog() {
  return (
    <section className="py-16 px-4 md:px-8 lg:px-16 bg-[#FFEDE4]">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <div className="text-center mb-12">
          <div className="relative inline-block">
            <img
              src="/images/orange-brush-stroke.png"
              alt=""
              className=" w-[346px] h-[78px]"
            />
            <h2 className="absolute inset-0 flex items-center justify-center text-2xl md:text-3xl font-bold text-white">
              INDsights
            </h2>
          </div>
        </div>

        {/* Blog Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 px-4 md:px-20">
          {blogPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow"
            >
              <h3 className="text-lg font-bold text-[#1a1a5e] mb-2">
                {post.title}
              </h3>
              <p className="text-gray-500 text-sm mb-4 leading-relaxed">{post.excerpt}</p>
              <div className="relative h-40 rounded-xl overflow-hidden mb-4">
                <Image
                  src={post.image}
                  alt={post.title}
                  fill
                  className="object-cover"
                />
              </div>
              <Link
                href={`/blog/${post.slug}`}
                className="inline-flex items-center gap-2 text-[#1a1a5e] hover:text-[#FF6B35] transition-colors border border-gray-300 rounded-full px-6 py-2 w-full justify-center text-sm"
              >
                Read more
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                </svg>
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
