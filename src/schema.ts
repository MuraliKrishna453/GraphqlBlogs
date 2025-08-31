import { gql } from "apollo-server";


const typeDefs = gql`
    type User {
        id: ID!
        username: String!,
        email: String!,
        password: String!,
        posts: [Post!]
    }

    type Comment {
        _id: ID!,
        text: String,
        author: User!,
        post: Post!
    }
    
    type Post {
        _id: ID!,
        title: String!,
        content: String!,
        author: User!,
        comments: [Comment!],
        commentCount: Int!
    }

    type Query {
        posts: [Post!]!
        post(id: ID!): Post
    }

    type Mutation {
        register(username: String!, email: String!, password: String!): String!
        login(email: String!, password: String!): String!
        createPost(title: String!, content: String!): Post!
        updatePost(id: ID!, title: String!, content: String!): Post!
        createComment(postId: ID!, text: String!): Comment!
    }

    type Subscription {
        postCreated: Post!
        commentCreated(postId:ID!): Comment!
    }

`;

export default typeDefs;