import User from "../models/user.model";
import bcrypt from "bcrypt";

export async function registerUser(
    username: string,
    email: string,
    password: string,
) {

    const user = await User.findOne({ email });

    if (user) {
        throw new Error("Email already exists");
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
        throw new Error("Invalid email or password")
    }

    const passwordHash = await bcrypt.compare(password, user.password);

    if(!passwordHash) {
        throw new Error("Invalid email or password")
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