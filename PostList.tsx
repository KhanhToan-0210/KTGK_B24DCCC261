import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import PostCard from './PostCard';
import { Post } from '../types/Post';
import './PostList.css';

interface PostListProps {
  posts: Post[];
  onDeletePost: (id: number) => void;
}

const PostList: React.FC<PostListProps> = ({ posts, onDeletePost }) => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredPosts = posts.filter(post =>
    post.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    post.author.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="post-list">
      <div className="post-list-header">
        <h1>Danh sách bài viết</h1>
        <div className="post-list-actions">
          <Link to="/create" className="btn btn-primary">
            ✏️ Viết bài mới
          </Link>
        </div>
      </div>

      <div className="post-list-stats">
        <p>Tổng số bài viết: <strong>{posts.length}</strong></p>
        <div className="search-box">
          <input
            type="text"
            placeholder="Tìm kiếm theo tiêu đề hoặc tác giả..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
          />
        </div>
      </div>

      {filteredPosts.length === 0 ? (
        <div className="no-posts">
          <p>Không tìm thấy bài viết nào.</p>
        </div>
      ) : (
        <div className="posts-grid">
          {filteredPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onDelete={onDeletePost}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default PostList;