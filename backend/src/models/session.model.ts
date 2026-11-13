import mongoose, { Schema } from "mongoose";

export interface ISession {
    user: mongoose.Types.ObjectId;
    refreshTokenHash: string;
    expiresAt: Date;
    revokedAt: Date | null;
    createdAt?: Date;
    updatedAt?: Date;
}

const sessionSchema = new Schema<ISession>(
    {
        user: {
            type: Schema.Types.ObjectId,
            ref: "User",
            required: true,
        },
        refreshTokenHash: {
            type: String,
            required: true,
            select: false,
        },
        expiresAt: {
            type: Date,
            required: true,
        },
        revokedAt: {
            type: Date,
            default: null,
        },
    },
    {
        timestamps: true,
    }
);

sessionSchema.index({ user: 1 });
sessionSchema.index({ expiresAt: 1 });

const Session = mongoose.model<ISession>("Session", sessionSchema);

export default Session;