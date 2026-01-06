import { useEffect, useState, useContext } from "react";
import { useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import { getBookById } from "../api/posts";
// import { AuthContext } from "../context/AuthContext";
import "./PostPage.css"
const PostPage = () => {
  const { id } = useParams();
  // const { user } = useContext(AuthContext);

  const [post, setPost] = useState(null);
  

  const fetchPost = async () => {
    try {
      const data = await getBookById(id);
      setPost(data);
    } catch (err) {
      console.log(err);
    }
  };


  useEffect(() => {
    fetchPost();
  }, [id]);

  if (!post) return <div>Loading...</div>;

  return (
    <div>
      <Navbar />
      <div className="post-page container">
      <div className="page container">
      <h1>{post.title}</h1>
        <p>By { post.author.username}</p>
        <p1> {post.description} </p1>
      
      </div>
      </div>
    </div>
  );
};

export default PostPage;
