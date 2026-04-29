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
    <div className="p-5 px-6">
      <h4 className="text-sm font-semibold mb-3.5">💬 Comments ({comments.length})</h4>

      {/* New comment input */}
      <form onSubmit={handleSubmit}>
        <div className="flex items-center gap-2.5 mb-4">
          <div className="w-[34px] h-[34px] rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold overflow-hidden flex-shrink-0">
            {getAvatar(user) ? (
              <img src={getAvatar(user)} alt={user.name} className="w-full h-full object-cover" />
            ) : (
              <span>{getInitial(user)}</span>
            )}
          </div>
          <input
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Write a comment…"
            maxLength={1000}
            className="flex-1 py-[9px] px-4 rounded-full text-sm bg-white border-[1.5px] border-gray-200 outline-none focus:border-primary transition-colors"
          />
          <button
            type="submit"
            disabled={!text.trim()}
            className="px-5 py-[9px] rounded-full bg-primary text-white text-sm font-semibold transition-all hover:bg-primary-dark disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Post
          </button>
        </div>
      </form>

      {/* Comment list */}
      <div className="flex flex-col gap-3.5">
        {comments.length === 0 ? (
          <p className="text-gray-400 text-sm text-center py-3.5">No comments yet — be the first!</p>
        ) : (
          comments.map((comment) => (
            <div key={comment.id} className="flex gap-2.5 items-start">
              <div className="w-[34px] h-[34px] rounded-full bg-primary text-white flex items-center justify-center text-xs font-bold overflow-hidden flex-shrink-0">
                {getAvatar(comment.user) ? (
                  <img src={getAvatar(comment.user)} alt={comment.user?.name} className="w-full h-full object-cover" />
                ) : (
                  <span>{getInitial(comment.user)}</span>
                )}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-0.5">
                  <span className="text-xs font-semibold">{comment.user?.name || 'Unknown'}</span>
                  <span className="text-[0.73rem] text-gray-400">
                    {new Date(comment.createdAt).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'short',
                      day: 'numeric',
                    })}
                  </span>
                </div>
                <p className="text-sm text-gray-500 leading-snug">{comment.text}</p>
              </div>
              {user?.id && user.id === comment.user?.id && (
                <button
                  className="text-gray-400 text-xs px-[7px] py-[3px] rounded transition-all hover:text-red-500 hover:bg-red-50"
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
