import { useState, useMemo } from 'react';
import { useSelector } from 'react-redux';
import Navbar from '../components/Navbar';
import BlogCard from '../components/BlogCard';
import heroBg from '../image/Aboutus-4.jpg';

const PAGE_SIZE = 8;

export default function Home() {
  const allBlogs = useSelector((state) => state.blogs.blogs);
  const [searchInput, setSearchInput] = useState('');
  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    if (!search.trim()) return allBlogs;
    const q = search.toLowerCase();
    return allBlogs.filter(
      (b) =>
        b.title?.toLowerCase().includes(q) ||
        b.content?.toLowerCase().includes(q) ||
        b.tags?.some((t) => t.toLowerCase().includes(q))
    );
  }, [allBlogs, search]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const blogs = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSearch = (e) => {
    e.preventDefault();
    setPage(1);
    setSearch(searchInput);
  };

  return (
    <div className="min-h-screen">
      <Navbar />
      <main className="pt-16">
        {/* Hero banner */}
        <div
          className="text-white text-center py-[72px] px-9 bg-cover bg-center"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        >
          <p className="text-[1.1rem] opacity-95 mb-8 [text-shadow:0_1px_8px_rgba(0,0,0,0.5)]">
            Discover and share insights across Nagarro&apos;s community
          </p>
          <form className="flex gap-2.5 max-w-[560px] mx-auto" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search blogs by title, content or tag…"
              className="flex-1 px-5 py-[13px] rounded-[10px] border-none text-[0.95rem] shadow-md outline-none focus:shadow-[0_0_0_3px_rgba(255,255,255,0.45)] text-secondary"
            />
            <button
              type="submit"
              className="px-7 py-[13px] rounded-[10px] bg-secondary text-white font-semibold text-[0.95rem] border-none transition-all hover:bg-[#2d2d4a] hover:-translate-y-px"
            >
              Search
            </button>
          </form>
        </div>

        <div className="max-w-[1280px] mx-auto px-9 py-8">
          {blogs.length === 0 ? (
            <div className="text-center py-24 px-5 mt-6">
              <div className="text-[4.5rem] mb-4">📝</div>
              <h3 className="text-[1.35rem] font-semibold mb-2">
                {search ? 'No blogs match your search' : 'No blogs yet'}
              </h3>
              <p className="text-gray-500">
                {search
                  ? 'Try different keywords'
                  : 'Be the first to share something!'}
              </p>
            </div>
          ) : (
            <>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(500px,1fr))] gap-6 mt-8">
                {blogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-[18px] mt-11 py-5">
                  <button
                    className="px-[22px] py-2.5 rounded-md border-[1.5px] border-gray-200 bg-white text-gray-500 font-medium text-[0.9rem] transition-all hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                  >
                    ← Prev
                  </button>
                  <span className="text-gray-500 text-[0.9rem]">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    className="px-[22px] py-2.5 rounded-md border-[1.5px] border-gray-200 bg-white text-gray-500 font-medium text-[0.9rem] transition-all hover:border-primary hover:text-primary disabled:opacity-40 disabled:cursor-not-allowed"
                    onClick={() => setPage((p) => p + 1)}
                    disabled={page === totalPages}
                  >
                    Next →
                  </button>
                </div>
              )}
            </>
          )}
        </div>
      </main>
    </div>
  );
}


