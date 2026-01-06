import { useContext, useEffect, useState } from "react";
import { AuthContext } from "../context/AuthContext";
import { createbook, updateBook, deleteBook, getMyBooks } from "../api/posts";
import Navbar from "../components/Navbar";
import "./ManageBooks.css"
const ManagePosts = () => {
  const { user } = useContext(AuthContext);
  const [posts, setPosts] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setdescription] = useState("");
  const [editingPostId, setEditingPostId] = useState(null);

  const fetchBooks = async () => {
    try {
      const data = await getMyBooks(user.token);
      setPosts(data.filter((p) => p.author && p.author._id === user._id));
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    if (user) fetchBooks();
  }, [user]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingPostId) {
        await updateBook(editingPostId, { title, description }, user.token);
        setEditingPostId(null);
      } else {
        await createbook({ title, description, }, user.token);
      }
      setTitle("");
      setdescription("");
      fetchBooks();
    } catch (err) {
      console.log(err);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setdescription(post.description);
    setEditingPostId(post._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure to delete this Book?")) return;
    try {
      await deleteBook(id, user.token);
      fetchBooks();
    } catch (err) {
      console.log(err);
    }
  };

  return (
   <div className="manage-posts-container">
  <Navbar />
  <h2>{editingPostId ? "Edit Book" : "Create Book"}</h2>
  <form onSubmit={handleSubmit}>
    <input
      type="text"
      placeholder="Title"
      value={title}
      onChange={(e) => setTitle(e.target.value)}
      required
    />
    <textarea
      placeholder="Description"
      value={description}
      onChange={(e) => setdescription(e.target.value)}
      required
    ></textarea>
    <button type="submit">{editingPostId ? "Update" : "Create"}</button>
  </form>

  <h2>My Books</h2>
  <ul>
    {posts.map((post) => (
      <li key={post._id}>
        <strong>{post.title}</strong>
        <div>
          <button className="edit-btn" onClick={() => handleEdit(post)}>Edit</button>
          <button className="delete-btn" onClick={() => handleDelete(post._id)}>Delete</button>
        </div>
      </li>
    ))}
  </ul>
</div>

  );
};



export default ManagePosts;
