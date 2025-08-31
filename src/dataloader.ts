import DataLoader from "dataloader"
import User from "./models/User"
import { Types } from "mongoose"
import Comment from "./models/Comment";


export const createUserLoader = () =>
  new DataLoader<string, any>(async (userIds) => {
    const users = await User.find({ _id: { $in: userIds } });
    const userMap: Record<string, any> = {};
    users.forEach((u) => (userMap[u.id.toString()] = u));
    return userIds.map((id) => userMap[id.toString()]);
  });

export const  createCommentLoader = () => {
    return new DataLoader<string, any>(async (commentIds) => {
        const comments = await Comment.find({_id: { $in: commentIds}});
        const commentMap:any = {};
        comments.forEach((c) => (commentMap[c.id.toString()] = c));
        return commentIds.map((id) => commentMap[id.toString()]);
    })
}  