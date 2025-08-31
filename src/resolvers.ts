import { pubsub } from "../src/index";
import Comment from "./models/Comment";
import Post from "./models/Post";
import User from "./models/User";
import { comparePassword, createToken, hashPassword } from "./utils/auth";

const POST_CREATED = 'POST_CREATED';
const COMMENT_CREATED = 'COMMENT_CREATED';

const resolvers = {
    Query : {
        posts: async () => await Post.find().populate('comments'),
        post: async (_: any, { id }: { id: string}) => 
            await Post.findById(id).populate('author').populate('comments')
    },
    Post: {
        author: async(parent: any, _: any, {userLoader}: any) =>
            userLoader.load(parent.author.toString()),
        commentCount: async (parent: any) => 
            await Comment.countDocuments({ post: parent.id }),
        comments: async (parent: any, _:any, { commentLoader}: any) => 
        {
            const commentIds = parent.comments.map((c: any) => c.toString());
            return commentLoader.loadMany(commentIds)
        }
        
    },
    Mutation: {
        register: async(_id: any, { username, email, password}: any) => {
            const hashed = await hashPassword(password);
            const user = await User.create({ username, email, password: hashed});
            const token = await createToken(user);

            return token;
        },
        login: async(_id: any, { email, password}: any) => {
            const user = await User.findOne({email});

            if (!user) {
                throw new Error('User not found')
            }

            const isPasswordSame = await comparePassword(password, user.password);

            if (!isPasswordSame) {
                throw new Error('Invalid credentials')
            }

            const token = await createToken(user);

            return token;
        },
        createPost: async(_id: any, { title, content}: any, { user }: any) => {
            if (!user) throw new Error('User not authenticated');

            const post = await Post.create({title, content, author: user.userId});
            pubsub.publish(POST_CREATED, { postCreated: post});
            return post;
        },
        updatePost: async(_: any, { postId, title, content}: any, { user}: any) => {
            if (!user) throw new Error('User not authenticated');

            const post = await Post.findById(postId);

            if (!post) throw new Error('Post not found');

            await Post.updateOne({ _id: postId}, {$set: { title, content}});
            const updatePost = await Post.findById(postId);

            return updatePost;
        },
        createComment: async(_: any, { postId, text}: any, { user}: any) => {
            if (!user) throw new Error('User not authenticated');
            const post = await Post.findById(postId);
            if (!post) throw new Error('Post not found');

            const comment = await Comment.create({ text, author: user.userId, post: post._id});
            pubsub.publish(COMMENT_CREATED, { commentCrated: comment});
            return comment;
        }
    },
    Subscription: {
        postCreated: {
            subscribe: (_id: any, _: any, { pubsub }: any) => {
                console.log("Subscribed to postCreated");
                return pubsub.asyncIterator([POST_CREATED])
            },
        },
        commentCreated: {
            subscribe:(_id: any, {postId}: any, { pubsub }: any) => 
                pubsub.asyncIterator([COMMENT_CREATED]),
        }
    }
}

export default resolvers;