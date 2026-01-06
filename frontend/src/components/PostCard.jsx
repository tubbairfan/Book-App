import { Link } from "react-router-dom";
import "./PostCard.css";

const PostCard = ({ post }) => {
  return (
    <div className="post-card">
      <h3>{post.title}</h3>
      <h3>{post.genre}</h3>
      <p>{post.description.slice(0, 100)}...</p>

       <p>By {post.author?.username}</p>
      <Link to={`/books/${post._id}`} className="read-more">
        Read More
      </Link>
    </div>
  );
};

export default PostCard;
