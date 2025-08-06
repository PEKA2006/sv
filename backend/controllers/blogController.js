// controllers/blogController.js
const Blog = require('../models/Blog');

// @desc    Create a new blog post
// @route   POST /api/blogs
// @access  Private (Admin only)
const createBlog = async (req, res) => {
  const { title, shortDescription, content, imageUrl } = req.body;

  try {
    const newBlog = new Blog({
      title,
      shortDescription,
      content,
      imageUrl,
      user: req.user.id, // Comes from the 'protect' middleware
    });

    const blog = await newBlog.save();
    res.status(201).json(blog);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get all blog posts
// @route   GET /api/blogs
// @access  Public
const getAllBlogs = async (req, res) => {
  try {
    // Find all blogs and sort them by date in descending order (newest first)
    const blogs = await Blog.find().sort({ date: -1 });
    res.json(blogs);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Get a single blog post by its ID
// @route   GET /api/blogs/:id
// @access  Public
const getBlogById = async (req, res) => {
  try {
    const blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ msg: 'Blog post not found' });
    }

    res.json(blog);
  } catch (err) {
    console.error(err.message);
    // If the ID format is incorrect, it's not a 'not found' error
    if (err.kind === 'ObjectId') {
        return res.status(404).json({ msg: 'Blog post not found' });
    }
    res.status(500).send('Server Error');
  }
};

// @desc    Update a blog post
// @route   PUT /api/blogs/:id
// @access  Private (Admin only)
const updateBlog = async (req, res) => {
  const { title, shortDescription, content, imageUrl } = req.body;

  try {
    let blog = await Blog.findById(req.params.id);

    if (!blog) {
      return res.status(404).json({ msg: 'Blog post not found' });
    }

    // Make sure the logged-in user is the one who created the blog post
    if (blog.user.toString() !== req.user.id) {
        return res.status(401).json({ msg: 'User not authorized' });
    }

    // Update fields
    blog.title = title || blog.title;
    blog.shortDescription = shortDescription || blog.shortDescription;
    blog.content = content || blog.content;
    blog.imageUrl = imageUrl || blog.imageUrl;

    const updatedBlog = await blog.save();
    res.json(updatedBlog);
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server Error');
  }
};

// @desc    Delete a blog post
// @route   DELETE /api/blogs/:id
// @access  Private (Admin only)
const deleteBlog = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id);

        if (!blog) {
            return res.status(404).json({ msg: 'Blog post not found' });
        }

        // Check user authorization
        if (blog.user.toString() !== req.user.id) {
            return res.status(401).json({ msg: 'User not authorized' });
        }

        await blog.deleteOne();

        res.json({ msg: 'Blog post removed' });
    } catch (err) {
        console.error(err.message);
        res.status(500).send('Server Error');
    }
};


module.exports = {
  createBlog,
  getAllBlogs,
  getBlogById,
  updateBlog,
  deleteBlog,
};