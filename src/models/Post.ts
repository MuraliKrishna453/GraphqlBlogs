import mongoose, { Document, Schema } from "mongoose";
import { UserT } from "./User";
import { CommentI } from "./Comment";

export interface PostI extends Document {
    title: string,
    content: string,
    author: UserT['_id'],
    comments: CommentI['_id'][],
}

const modelSchema = new Schema<PostI>({
    title: { type: String, required: true},
    content: { type: String, required: true},
    author: { type: Schema.Types.ObjectId, ref:'User', required: true},
    comments: [{ type: Schema.Types.ObjectId, ref: "Comment" }]
});

export default mongoose.model<PostI>('Post', modelSchema);

