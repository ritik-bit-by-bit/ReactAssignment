import { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addComment, deleteComment, genId } from '../store/blogsSlice';
import toast from 'react-hot-toast';

export default function CommentSection({ blogId, comments }) {
  const user = useSelector((state) => state.user);
  const dispatch = useDispatch();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!text.trim()) return;
    const comment = {
      id: genId(),
      user: { id: user.id, name: user.name, profilePic: user.profilePic },
      text: text.trim(),
      createdAt: new Date().toISOString(),
    };
    dispatch(addComment({ blogId, comment }));
    setText('');
    toast.success('Comment posted!');
  };

  const handleDelete = (commentId) => {
    if (!window.confirm('Delete this comment?')) return;
    dispatch(deleteComment({ blogId, commentId }));
    toast.success('Comment deleted');
  };

  const getAvatar = (u) => u?.profilePic || null;
  const getInitial = (u) => u?.name?.charAt(0).toUpperCase() || '?';

  return (
    <div className="comment-section">
      <h4 className="comment-title">💬 Comments ({comments.length})</h4>

      {/* New comment input */}
      <form className="comment-form" onSubmit={handleSubmit}>
        <div className="comment-input-row">
          <div className="comment-avatar">
            {getAvatar(user) ? (
              <img src={getAvatar(user)} alt={user.name} />
            ) : (
              <span>{getInitial(user)}</span>
            )}
          </div>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment…"
            className="comment-input"
            maxLength={1000}
          />
          <button
            type="submit"
            className="btn-comment-submit"
            disabled={!text.trim()}
          >
              Post
          </button>
        </div>
      </form>

      {/* Comment list */}
      <div className="comments-list">
        {comments.length === 0 ? (
          <p className="no-comments">No comments yet — be the first!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="comment-item">
              <div className="comment-avatar">
                {getAvatar(comment.user) ? (
                  <img src={getAvatar(comment.user)} alt={comment.user?.name} />
                ) : (
                  <span>{getInitial(comment.user)}</span>
                )}
              </div>
              <div className="comment-body">
                <div className="comment-meta">
                  <span className="comment-author">
                    {comment.user?.name || 'Unknown'}
                  </span>
                  <span className="comment-time">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="comment-text">{comment.text}</p>
              </div>
              {user?.id && user.id === comment.user?.id && (
                <button
                  className="btn-delete-comment"
                  onClick={() => handleDelete(comment.id)}
                  title="Delete comment"
                >
                  ✕
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
