import mongoose, { Schema} from "mongoose";

export interface User {
    username: string,
    email: string, 
    password: string,
    role: "user" | "admin"
    createdAt: Date,
    updatedAt: Date 
}

const userSchema = new mongoose.Schema<User>({
    username: {
        type: String,
        required: [true, "Username is required"],
        unique: true
    },

    email: {
        type: String,
        required: [true, "Email is required"],
        unique: true
    },

    role: {
        type: String,
        default: "user",
        enum: ["user", "admin"]
    },

    password: {
        type: String,
        required: [true, "Password is required"],
        min: 6
    }
}, { timestamps: true })

const User = mongoose.model<User>("User", userSchema);

export default User;