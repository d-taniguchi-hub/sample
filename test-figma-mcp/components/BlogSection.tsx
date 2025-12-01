export default function BlogSection() {
  const blogs = [
    {
      id: 1,
      title: "The Future of AI Voice Technology",
      description: "Explore how AI voice technology is revolutionizing the way we interact with digital systems and creating new possibilities for seamless communication.",
      category: "AI",
      readTime: "8 min read",
      date: "Dec 15, 2024",
      image: "/blog-1.png"
    },
    {
      id: 2,
      title: "Web3 Marketing Strategies for 2024",
      description: "Learn the key principles and best practices for developing robust marketing strategies in the decentralized Web3 ecosystem.",
      category: "Web3",
      readTime: "6 min read",
      date: "Dec 12, 2024",
      image: "/blog-2.png"
    },
    {
      id: 3,
      title: "Building Scalable FinTech Solutions",
      description: "Discover the latest trends and innovations in financial technology, focusing on security, scalability, and user experience design.",
      category: "FinTech",
      readTime: "10 min read",
      date: "Dec 10, 2024",
      image: "/blog-3.png"
    }
  ];

  return (
    <section className="py-12 md:py-20 bg-white">
      <div className="max-w-[1209px] mx-auto px-6">
        {/* Section Header */}
        <div className="text-center mb-8 md:mb-16">
          <h2 className="text-2xl md:text-4xl font-bold text-black mb-3 md:mb-4">Newest Blogs</h2>
          <p className="text-gray-600 max-w-2xl mx-auto text-sm md:text-base">
            Stay updated with our latest insights, tutorials, and industry analysis on AI, blockchain, and technology innovation.
          </p>
        </div>

        {/* Blog Posts */}
        <div className="space-y-6 md:space-y-8">
          {blogs.map((blog) => (
            <a
              key={blog.id}
              href={`/blog/${blog.id}`}
              className="block bg-white border border-gray-200 rounded-lg p-4 md:p-5 hover:shadow-lg transition-shadow"
            >
              <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                {/* Image */}
                <div className="w-full md:w-[320px] h-[200px] md:h-[240px] bg-gray-100 rounded-lg flex-shrink-0 flex items-center justify-center">
                  <span className="text-gray-400 text-xs md:text-sm">画像: {blog.title}</span>
                </div>

                {/* Content */}
                <div className="flex-1">
                  <div className="mb-3 md:mb-4">
                    <span className="inline-block px-2 md:px-3 py-1 bg-gray-100 rounded text-xs md:text-sm text-black">
                      {blog.category}
                    </span>
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-black mb-2 md:mb-3">
                    {blog.title}
                  </h3>
                  <p className="text-gray-600 mb-3 md:mb-4 leading-relaxed text-sm md:text-base">
                    {blog.description}
                  </p>
                  <div className="flex gap-4 md:gap-6 text-xs md:text-sm text-gray-500">
                    <span>{blog.readTime}</span>
                    <span>{blog.date}</span>
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center mt-8 md:mt-12">
          <button className="px-6 md:px-8 py-2 md:py-3 bg-black text-white rounded hover:bg-gray-800 transition-colors text-sm md:text-base">
            もっとを見る
          </button>
        </div>
      </div>
    </section>
  );
}

