import User from "../models/userModels.js";
import asynchandler from "../middlewares/asynchandler.js";
import bcrypt from "bcryptjs";
import createToken from "../utils/createToken.js";

export const createUsers = asynchandler(async (req, res) => {
  const { username, email, password } = req.body;

  if (!username || !email || !password) {
    return res.status(400).json({ message: "Please fill all the fields" });
  }

  const userExist = await User.findOne({ email });
  if (userExist) {
    return res.status(400).json({ message: "User already exists in the database" });
  }

  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const newUser = new User({ username, email, password: hashedPassword });
  
  await newUser.save();
  createToken(res, newUser._id);

  res.status(201).json({ 
    _id: newUser._id, 
    username: newUser.username, 
    email: newUser.email, 
    isAdmin: newUser.isAdmin 
  });
});

export const loginUser = asynchandler(async (req, res) => {
  const { email, password } = req.body;

  try {
    // Find user by email
    const existingUser = await User.findOne({ email });
    if (!existingUser) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Compare the provided password with the stored hashed password
    const isPasswordValid = await bcrypt.compare(password, existingUser.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    // Create a token and set it in the cookie
    createToken(res, existingUser._id); // Ensure this function sets the cookie properly

    // Return user details without the password
    res.status(200).json({
      _id: existingUser._id,
      username: existingUser.username,
      email: existingUser.email,
      isAdmin: existingUser.isAdmin,
    });
  } catch (error) {
    console.error("Login Error:", error.message);
    res.status(500).json({ message: "Server error, please try again later." });
  }
});
export const getallUsers = asynchandler(async (req, res) => {
  const users = await User.find({});
  // res.json(JSON.stringify(req.headers));
  res.json(users);
});

export const getuserprofiledata = asynchandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (user) {
    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      isAdmin: user.isAdmin
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

export const updateUserProfile = asynchandler(async (req, res) => {
  const user = await User.findById(req.user._id);

  if (user) {
    user.username = req.body.username || user.username;
    user.email = req.body.email || user.email;
    if (req.body.password) {
      const salt = await bcrypt.genSalt(10);
      user.password = await bcrypt.hash(req.body.password, salt);
    }

    const updatedUser = await user.save();
    res.json({
      _id: updatedUser._id,
      username: updatedUser.username,
      email: updatedUser.email,
      isAdmin: updatedUser.isAdmin,
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

export const deleteUser = asynchandler(async (req, res) => {
  const user = await User.findById(req.params.id);

  if (user) {
    if (user.isAdmin) {
      return res.status(401).json({ message: "Cannot delete an admin user" });
    }
    await user.remove();
    res.json({ message: "User removed" });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

// export const logoutCurrentUser = asynchandler(async (req, res) => {
//   res.cookie('jwt', '', {
//     httpOnly: true,
//     expires: new Date(0)
//   });
  
//   res.status(200).json({ message: "User logged out successfully" });
// });
export const logoutCurrentUser = asynchandler(async (req, res) => {
  res.clearCookie('jwt'); // Adjust the cookie name as necessary
  res.status(200).json({ message: "Logged out successfully" });
});
export const getUserById = asynchandler(async (req, res) => {
  const user = await User.findById(req.params.id).select("-password");
  if (user) {
    res.status(201).json({
      _id: user._id,
      username: user.username,
      email: user.email,
      isAdmin: user.isAdmin
    });
  } else {
    res.status(404).json({ message: "User not found" });
  }
});

export const updateuser = asynchandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (user) {
    user.username = req.body.username || user.username;
    user.email = req.body.email || user.email;
    user.isAdmin = req.body.isAdmin === undefined ? user.isAdmin : req.body.isAdmin;
    const updatedUser = await user.save();
    res.status(201).json(updatedUser);
  } else {
    res.status(404).json({ message: "User not found" });
  }
  
});
