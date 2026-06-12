import mongoose from 'mongoose';
import User from '../models/User.js';

/* 

req.body - for POSt, PUT, PATCH http requests, form body carries data

req.query - for GET http requests, query parameters are used to filter or paginate data. They are included in the URL after a question mark (?), and multiple parameters are separated by an ampersand (&). For example, /api/users?page=2&limit=10

req.params - for dynamic route parameters, which are part of the URL path. They are defined in the route using a colon (:) followed by the parameter name. For example, /api/users/:id where :id is a dynamic parameter that can be accessed using req.params.id

req.headers - for accessing HTTP headers, which can contain additional information about the request, such as authentication tokens, content type, etc. For example, req.headers['authorization'] to access the Authorization header and req.headers['content-type'] to access the Content-Type header

req.cookies - for accessing cookies sent by the client, which can be used for session management, authentication, etc. For example, req.cookies['token'] to access a cookie named 'token'. to use req.cookies, you need to have the cookie-parser middleware set up in your Express app.

req.file or req.files - for handling file uploads, which can be used to upload images, documents, etc. This requires middleware like multer to handle multipart/form-data requests. For example, req.file for single file upload and req.files for multiple file uploads. to use req.file or req.files, you need to have the multer middleware set up in your Express app.

*/

export const getUsers = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 10;
    const skip = (page - 1) * limit;
    const totalUsers = await User.countDocuments();

    const users = await User.find().skip(skip).limit(limit).select('-password'); // Exclude password field

    res.status(200).json({
      users,
      totalUsers,
      totalPages: Math.ceil(totalUsers / limit),
      currentPage: page,
    });
  } catch (error) {
    console.error('Error fetching users ', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getUserById = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error('Error fetching user by id ', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

// admin only can delete user, so we will check for admin role in auth middleware before allowing access to this route
export const deleteUser = async (req, res) => {
  try {
    const userId = req.params.id;
    if (!mongoose.Types.ObjectId.isValid(userId)) {
      return res.status(400).json({ message: 'Invalid user id' });
    }

    const user = await User.findByIdAndDelete(userId);

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ message: 'User deleted successfully' });
  } catch (error) {
    console.error('Error deleting user ', error);
    res.status(500).json({ message: 'Server Error' });
  }
};

export const getProfile = async (req, res) => {
  try {
    const userId = req.user.userId; // Get user ID from the authenticated token
    const user = await User.findById(userId).select('-password');

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json({ user });
  } catch (error) {
    console.error('Error fetching user profile ', error);
    res.status(500).json({ message: 'Server Error' });
  }
};
