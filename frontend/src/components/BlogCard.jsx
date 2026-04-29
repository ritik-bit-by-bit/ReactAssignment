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
    <article className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden transition-all hover:shadow-brand-md hover:-translate-y-0.5">
      {/* Cover image */}
      {blog.coverImage && (
        <div className="h-[210px] overflow-hidden">
          <img
            src={blog.coverImage}
            alt={blog.title}
            loading="lazy"
            className="w-full h-full object-cover transition-transform duration-400 hover:scale-[1.04]"
          />
        </div>
      )}

      <div className="p-6">
        {/* Tags */}
        {blog.tags?.length > 0 && (
          <div className="flex flex-wrap gap-1.5 mb-3">
            {blog.tags.map((tag) => (
              <span key={tag} className="bg-primary-light text-primary px-[11px] py-0.5 rounded-full text-xs font-semibold">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h2 className="text-xl font-bold leading-snug mb-2.5">{blog.title}</h2>
        <p className="text-gray-500 text-sm leading-relaxed mb-5">
          {blog.excerpt || blog.content?.substring(0, 200) + '…'}
        </p>

        {/* Meta row */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-200 flex-wrap gap-3">
          {/* Author info */}
          <div className="flex items-center gap-2.5">
            <div className="w-[38px] h-[38px] rounded-full bg-primary text-white flex items-center justify-center text-sm font-bold overflow-hidden flex-shrink-0">
              {blog.author?.profilePic ? (
                <img src={blog.author.profilePic} alt={blog.author.name} className="w-full h-full object-cover" />
              ) : (
                <span>{authorInitial}</span>
              )}
            </div>
            <div>
              <span className="block text-sm font-semibold">{blog.author?.name}</span>
              <span className="block text-xs text-gray-400">{formattedDate}</span>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-2 flex-wrap">
            <button
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md border-[1.5px] text-xs font-medium transition-all ${
                liked
                  ? 'border-red-400 text-red-500 bg-red-50'
                  : 'border-gray-200 text-gray-500 bg-transparent hover:border-primary hover:text-primary hover:bg-primary-light'
              }`}
              onClick={handleLike}
              title={liked ? 'Unlike' : 'Like'}
            >
              <span>{liked ? '❤️' : '🤍'}</span>
              <span>{likes}</span>
            </button>

            <button
              className={`flex items-center gap-1 px-3 py-1.5 rounded-md border-[1.5px] text-xs font-medium transition-all ${
                showComments
                  ? 'border-primary text-primary bg-primary-light'
                  : 'border-gray-200 text-gray-500 bg-transparent hover:border-primary hover:text-primary hover:bg-primary-light'
              }`}
              onClick={() => setShowComments((v) => !v)}
              title="Toggle comments"
            >
              <span>💬</span>
              <span>{comments.length}</span>
            </button>

            {isAuthor && (
              <>
                <button
                  className="flex items-center gap-1 px-3 py-1.5 rounded-md border-[1.5px] border-gray-200 text-xs font-medium text-gray-500 bg-transparent transition-all hover:border-amber-400 hover:text-amber-700 hover:bg-amber-50"
                  onClick={() => navigate(`/edit/${blog.id}`)}
                  title="Edit blog"
                >
                  ✏️ Edit
                </button>
                <button
                  className="flex items-center gap-1 px-3 py-1.5 rounded-md border-[1.5px] border-gray-200 text-xs font-medium text-gray-500 bg-transparent transition-all hover:border-red-400 hover:text-red-500 hover:bg-red-50 disabled:opacity-50"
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
        <div className="border-t border-gray-200 bg-gray-50">
          <CommentSection blogId={blog.id} comments={comments} />
        </div>
      )}
    </article>
  );
}
