import User from "../models/user.model";
import bcrypt from "bcrypt";
import AppError from "../utils/AppError";

export async function registerUser(
    username: string,
    email: string,
    password: string,
) {

    const user = await User.findOne({ email });

    if (user) {
        throw new AppError("Email already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = new User({
        username,
        email,
        password: hashedPassword
    });

    await newUser.save();

    return {
        id: newUser._id,
        username: newUser.username,
        email: newUser.email,
        role: newUser.role
    };
}

export async function loginUser(
    email: string, 
    password: string
) {
    const user = await User.findOne({ email });

    if(!user) {
        throw new AppError("Invalid email or password", 401)
    }

    const passwordHash = await bcrypt.compare(password, user.password);

    if(!passwordHash) {
        throw new AppError("Invalid email or password", 401)
    }

    return {
    userId: user._id.toString(),
    user: {
        id: user._id,
        username: user.username,
        email: user.email,
        role: user.role
    }
};
}