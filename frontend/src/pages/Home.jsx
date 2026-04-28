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
    <div className="app-layout">
      <Navbar />
      <main className="main-content">
        {/* Hero banner */}
        <div
          className="home-hero"
          style={{
            backgroundImage: `url(${heroBg})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        >
          {/* <h1>
            <span className="brand-nag">"Where Nagarro minds connect."</span>
            <span className="brand-connect">"Share knowledge. Inspire colleagues."</span>
          </h1> */}
          <p>Discover and share insights across Nagarro&apos;s community</p>
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Search blogs by title, content or tag…"
              className="search-input"
            />
            <button type="submit" className="btn-search">
              Search
            </button>
          </form>
        </div>

        <div className="content-wrapper">
          {blogs.length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📝</div>
              <h3>
                {search ? 'No blogs match your search' : 'No blogs yet'}
              </h3>
              <p>
                {search
                  ? 'Try different keywords'
                  : 'Be the first to share something!'}
              </p>
            </div>
          ) : (
            <>
              <div className="blogs-grid">
                {blogs.map((blog) => (
                  <BlogCard key={blog.id} blog={blog} />
                ))}
              </div>

              {totalPages > 1 && (
                <div className="pagination">
                  <button
                    className="btn-page"
                    onClick={() => setPage((p) => p - 1)}
                    disabled={page === 1}
                  >
                    ← Prev
                  </button>
                  <span className="page-info">
                    Page {page} of {totalPages}
                  </span>
                  <button
                    className="btn-page"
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


