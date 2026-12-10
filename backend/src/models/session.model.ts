import mongoose from "mongoose";

export interface Session {
    userId: mongoose.Types.ObjectId,
    sessionId: string,
    refreshTokenHash: string,
    expiresAt: Date,
    revokedAt: Date,
    createdAt: Date,
    updatedAt: Date,
}

const sessionSchema = new mongoose.Schema<Session>({
    userId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true
    },

    sessionId: {
        type: String,
        required: true,
        unique: true
    },

    refreshTokenHash: {
        type: String,
        required: true,
    },

    expiresAt: {
        type: Date,
        required: true
    },

    revokedAt: {
        type: Date,
        default: null
    }
}, { timestamps: true })

const Session = mongoose.model<Session>("session", sessionSchema);

export default Session;