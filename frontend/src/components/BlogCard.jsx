import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { toggleLike, deleteBlog } from '../store/blogsSlice';
import toast from 'react-hot-toast';
import CommentSection from './CommentSection';

export default function BlogCard({ blog }) {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [showComments, setShowComments] = useState(false);
  const [deleting, setDeleting] = useState(false);

  const likes = blog.likes?.length || 0;
  const liked = blog.likes?.includes(user?.id);
  const comments = blog.comments || [];

  const isAuthor = user?.id && user.id === blog.author?.id;

  const handleLike = () => {
    if (!user?.id) return;
    dispatch(toggleLike({ blogId: blog.id, userId: user.id }));
  };

  const handleDelete = () => {
    if (!window.confirm('Delete this blog? This action cannot be undone.')) return;
    setDeleting(true);
    dispatch(deleteBlog(blog.id));
    toast.success('Blog deleted');
  };

  const authorInitial = blog.author?.name?.charAt(0).toUpperCase() || '?';
  const formattedDate = new Date(blog.createdAt).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });

  return (
    <article className="blog-card">
      {/* Cover image */}
      {blog.coverImage && (
        <div className="blog-card-cover">
          <img src={blog.coverImage} alt={blog.title} loading="lazy" />
        </div>
      )}

      <div className="blog-card-body">
        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="blog-tags">
            {blog.tags.map((tag) => (
              <span key={tag} className="blog-tag">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h2 className="blog-title">{blog.title}</h2>
        <p className="blog-excerpt">
          {blog.excerpt || blog.content?.substring(0, 200) + '…'}
        </p>

        {/* Meta row */}
        <div className="blog-meta">
          {/* Author info */}
          <div className="blog-author">
            <div className="author-avatar">
              {blog.author?.profilePic ? (
                <img src={blog.author.profilePic} alt={blog.author.name} />
              ) : (
                <span>{authorInitial}</span>
              )}
            </div>
            <div>
              <span className="author-name">{blog.author?.name}</span>
              <span className="post-date">{formattedDate}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="blog-actions">
            <button
              className={`btn-action btn-like ${liked ? 'liked' : ''}`}
              onClick={handleLike}
              title={liked ? 'Unlike' : 'Like'}
            >
              <span>{liked ? '❤️' : '🤍'}</span>
              <span>{likes}</span>
            </button>

            <button
              className={`btn-action btn-comment-toggle ${showComments ? 'active' : ''}`}
              onClick={() => setShowComments((v) => !v)}
              title="Toggle comments"
            >
              <span>💬</span>
              <span>{comments.length}</span>
            </button>

            {isAuthor && (
              <>
                <button
                  className="btn-action btn-edit"
                  onClick={() => navigate(`/edit/${blog.id}`)}                  title="Edit blog"
                >
                  ✏️ Edit
                </button>
                <button
                  className="btn-action btn-delete"
                  onClick={handleDelete}
                  disabled={deleting}
                  title="Delete blog"
                >
                  {deleting ? '…' : '🗑️ Delete'}
                </button>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Comment dropdown */}
      {showComments && (
        <div className="blog-card-comments">
          <CommentSection
            blogId={blog.id}
            comments={comments}
          />
        </div>
      )}
    </article>
  );
}
