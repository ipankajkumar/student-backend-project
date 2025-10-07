// import { usermodel } from "../models/user.model.js";
// import bcrypt from "bcrypt";

// export const createUser = async (req, res) => {
//   try {
//     const { username, email, password, role } = req.body;

//     if (!username || !email || !password || !role) {
//       return res
//         .status(400)
//         .json({ status: 0, msg: "All fields are required" });
//     }

//     const existingUser = await usermodel.findOne({ email });
//     if (existingUser) {
//       return res
//         .status(400)
//         .json({ status: 0, msg: "User already exists, please login" });
//     }

//     const hashpassword = await bcrypt.hash(password, 10);

//     // Step 1: Save in user collection
//     const user = new usermodel({
//       username,
//       email,
//       password: hashpassword,
//       role,
//     });
//     await user.save();
//     return res
//       .status(200)
//       .json({ status: 1, msg: "User registered successfully", user });
//   } catch (error) {
//     console.log(error);
//     return res
//       .status(500)
//       .json({ status: 0, msg: "Internal server error", error });
//   }
// };

// //getAllusers
// export const getAllusers = async (req, res) => {
//   try {
//     const users = await usermodel.find();
//     res.json(users);
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// //update user
// export const updateUserByAdmin = async (req, res) => {
//   try {
//     const { email } = req.body;
//     const { username, password, role } = req.body;

//     if (!email) {
//       return res.status(400).json({ msg: "Email is required" });
//     }

//     const user = await usermodel.findOne({ email });
//     if (!user) return res.status(404).json({ msg: "User not found" });

//     if (username) user.username = username;
//     if (password) user.password = await bcrypt.hash(password, 10);
//     if (role) user.role = role;

//     await user.save();

//     res.json({ msg: "User updated successfully", user });
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };

// //delete user
// export const deleteUserByAdmin = async (req, res) => {
//   try {
//     const { email } = req.body;

//     if (!email) return res.status(400).json({ msg: "Email is required" });

//     const user = await usermodel.findOneAndDelete({ email });

//     if (!user) return res.status(404).json({ msg: "User not found" });

//     res.json({ msg: `User with email ${email} deleted successfully` });
//   } catch (error) {
//     res.status(500).json({ msg: error.message });
//   }
// };


import { createUserService, 
         getAllUsersService, 
         getUserByEmailService, 
         updateUserService, 
         deleteUserService } from "../service/user.service.js";

export const createUser = async (req, res) => {
  try {
    const user = await createUserService(req.body);
    res.status(201).json({ msg: "User created", user });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

export const getAllUsers = async (req, res) => {
  try {
    const users = await getAllUsersService();
    res.json(users);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};

export const getUserByEmail = async (req, res) => {
  try {
    const user = await getUserByEmailService(req.params.email);
    res.json(user);
  } catch (err) {
    res.status(404).json({ msg: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { email, ...updateData } = req.body;  // body se email nikal lo
    const user = await updateUserService(email, updateData);
    res.json({ msg: "User updated", user });
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};
export const deleteUser = async (req, res) => {
  try {
    const result = await deleteUserService(req.params.email);
    res.json(result);
  } catch (err) {
    res.status(400).json({ msg: err.message });
  }
};