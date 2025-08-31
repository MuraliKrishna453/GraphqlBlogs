import mongoose, { Document, Schema } from "mongoose";


export interface UserT extends Document {
    username: string,
    email: string,
    password: string
}

const modelSchema = new Schema<UserT>({
    username: { type: String, required: true},
    email: { type: String, required: true},
    password: { type: String, required: true}
});

export default mongoose.model<UserT>("User", modelSchema);