import Post from "../models/Book.js";
export const createBook = async (req, res) => {
  const { title, genre,description} = req.body;

  const post = await Post.create({
    title,
    genre, 
    description,
    author: req.user._id,
  });

  res.status(201).json(post);
};

export const getBooks = async (req, res) => {
  const page = Number(req.query.page) || 1;
  const limit = 6;
  const skip = (page - 1) * limit;

  const posts = await Post.find({ isPublished: true })
    .populate( "author","username ")
    .sort({ createdAt: -1 })
    .skip(skip)
    .limit(limit);

  const count = await Post.countDocuments();

  res.json({
    posts,
    page,
    pages: Math.ceil(count / limit),
  });
};

export const getBookById = async (req, res) => {
  const post = await Post.findById(req.params.id).populate("author","username");

  if (!post) {
    return res.status(404).json({ message: "Post not found" });
  }

  res.json(post);
};

export const updateBook = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) {
    return res.status(404).json({ message: "Book not found" });
  }

  if (
    post.author.toString() !== req.user._id.toString() 
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }

  post.title = req.body.title || post.title;
  post.description = req.body.description || post.description;
  post.genre = req.body.genre || post.genre;

  const updatedBook = await post.save();
  res.json(updatedBook);
};

export const deleteBook = async (req, res) => {
  const post = await Post.findById(req.params.id);

  if (!post) return res.status(404).json({ message: "Book not found" });

  if (
    post.author.toString() !== req.user._id.toString() 
  ) {
    return res.status(403).json({ message: "Not authorized" });
  }
  await post.deleteOne();
  res.json({ message: "Book deleted successfully" });
};
