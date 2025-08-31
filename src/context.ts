import { ExpressContext } from "apollo-server-express";
import { getUserFromToken } from "./utils/auth";
import { createCommentLoader, createUserLoader } from "./dataloader";

export const createContext = ({ req }: ExpressContext) => {
    const token = req.headers.authorization || '';
    const user = token ? getUserFromToken(token.replace('Bearer ', '')) : null;

    return { user, userLoader: createUserLoader(), commentLoader: createCommentLoader() };
}