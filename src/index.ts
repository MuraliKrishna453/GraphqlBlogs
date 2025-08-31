import http from "http";
import express from "express";
import { ApolloServer } from "apollo-server-express";
import typeDefs from "./schema";
import resolvers from "./resolvers";
import { createContext } from "./context";
import { PubSub } from "graphql-subscriptions";

import { WebSocketServer } from "ws";
import { useServer } from 'graphql-ws/use/ws';
import mongoose from "mongoose";


export const pubsub = new PubSub();

async function startServer() {
  const app = express();
  const httpServer = http.createServer(app);
  const { makeExecutableSchema } = await import('@graphql-tools/schema');
  const schema = makeExecutableSchema({ typeDefs, resolvers });

  await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/blogs');

  // Apollo Server
  const server = new ApolloServer({
    typeDefs,
    resolvers,
    context: ({ req, res }) => ({
      ...createContext({ req, res }),
      pubsub,
    }),
  });

  await server.start();
  server.applyMiddleware({ app });

  // Create WebSocket server for subscriptions
  const wsServer = new WebSocketServer({ server: httpServer, path: '/graphql' });
  useServer({ schema, context: () => ({ pubsub }) }, wsServer);

  const PORT = 4000;
  httpServer.listen(PORT, () => {
    console.log(
      `🚀 Server ready at http://localhost:${PORT}${server.graphqlPath}`
    );
    console.log(
      `🚀 Subscriptions ready at ws://localhost:${PORT}${server.graphqlPath}`
    );
  });
}

startServer();
