import React from 'react';
import { Link } from 'react-router-dom';
import { Post } from '../types/Post';
import './PostCard.css';

interface PostCardProps {
  post: Post;
  onDelete: (id: number) => void;
}

const PostCard: React.FC<PostCardProps> = ({ post, onDelete }) => {
  const handleDelete = () => {
    if (window.confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id);
    }
  };

  return (
    <div className="post-card">
      <div className="post-card-image">
        <img src={post.thumbnail} alt={post.title} />
      </div>
      <div className="post-card-content">
        <div className="post-card-category">{post.category}</div>
        <h3 className="post-card-title">{post.title}</h3>
        <div className="post-card-meta">
          <span className="post-card-author">👤 {post.author}</span>
          <span className="post-card-date">📅 {post.createdAt}</span>
        </div>
        <p className="post-card-summary">{post.summary}</p>
        <div className="post-card-actions">
          <Link to={`/posts/${post.id}`} className="btn btn-outline">
            📖 Đọc thêm
          </Link>
          <button 
            onClick={handleDelete}
            className="btn btn-danger"
          >
            🗑️ Xóa
          </button>
        </div>
      </div>
    </div>
  );
};

export default PostCard;