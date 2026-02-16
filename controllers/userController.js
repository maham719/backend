import { userModel } from "../models/usermodel.js";
import bcrypt from "bcryptjs";
import jwt from 'jsonwebtoken'
import ENV from '../constants/index.js'
import mongoose from "mongoose"

export const register = async (req, res) => {
  try {
    const {
      fullName,
      userName,
      password,
      confirmPassword,
      profilephoto,
      gender,
    } = req.body;
    if (!fullName || !userName || !password || !confirmPassword || !gender) {
      return res.status(400).json({ message: "All Fields Are Required" });
    }
    if (password !== confirmPassword) {
      return res.status(400).json({ message: "Password does not match" });
    }
    const user = await userModel.findOne({ userName });
    if (user) {
      return res.status(400).json({ message: "Username is already taken" });
    }
    const hashedPassword = await bcrypt.hash(password, 10);

    //profile photo
    const maleProfilePic = `https://avatar.iran.liara.run/public/boy?username=${userName}`;
    const femaleProfilePic = `https://avatar.iran.liara.run/public/girl?username=${userName}`;

    await userModel.create({
      fullName,
      userName,
      password: hashedPassword,
      profilephoto: gender === "male" ? maleProfilePic : femaleProfilePic,
      gender,
    });
  } catch (error) {
    console.log(error);
  }
};

export const login = async (req, res) => {
  try {
    const { userName, password } = req.body;
    if (!userName || !password) {
      return res.status(400).json({ message: "All Fields Are Required" });
    }
    const user = await userModel.findOne({ userName });
    if (!user) {
      return res
        .status(404)
        .json({ message: "incorrect username or password", success: false });
    }

    const isPasswordMatched = await bcrypt.compare(password, user.password);
    if (!isPasswordMatched) {
      return res
        .status(404)
        .json({ message: "incorrect username or password", success: false });
    }
    const tokenData = {
  id: user._id
}
    const token=await jwt.sign(tokenData,ENV.SECRET_KEY,{expiresIn:'1d'})
    return res.status(200).cookie("token",token,{maxAge:1*24*60*60*1000,httpOnly:true,sameSite:'strict'}).json({
      id:user._id,
      username:user.userName,
      fullname:user.fullName,
      profilepic:user.profilephoto
    })
  } catch (error) {
    console.log(error);
  }
};

export const logout=(req,res)=>{
  try {
    return res.status(200).cookie("token","",{maxAge:0}).json({message:"logged out successfully"})
  } catch (error) {
    console.log(error)
  }
}

export const getOtherUsers=async(req,res)=>{
  try {
  const loggedinUserId = new mongoose.Types.ObjectId(req.id)
    const otherUsers=await userModel.find({_id:{$ne:loggedinUserId}}).select("-password")
    return res.status(200).json(otherUsers)
  } catch (error) {
    console.log(error)
  }
}
