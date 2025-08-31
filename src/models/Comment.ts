import mongoose, { Document, Schema } from "mongoose";
import { UserT } from "./User";
import { PostI } from "./Post";


export interface CommentI extends Document {
    text: string,
    author: UserT['_id'],
    post: PostI['_id']
}


const modelSchema = new Schema<CommentI>({
    text: { type: String, required: true},
    author: { type: Schema.Types.ObjectId, ref: 'User', required: true},
    post: { type: Schema.Types.ObjectId, ref: 'Post', required: true}
});

export default mongoose.model<CommentI>('Comment', modelSchema);