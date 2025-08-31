import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';
import { UserT } from '../models/User';


const SECRET = "$2b$10$N9qo8uLOickgx2ZMRZoMye";
console.log(SECRET, 'SECRET');

export const hashPassword = async (password: string) => {
    const hashed =  await bcrypt.hash(password, SECRET);
    return hashed;
}

export const comparePassword = async(password: string, hashPassword: string) => {
    const isTrue = await bcrypt.compare(password, hashPassword);
    return isTrue;
}

export const createToken = async (user: UserT) => {
    return jwt.sign({userId: user._id}, SECRET, { expiresIn: '1d'});
}

export const getUserFromToken = (token: string) => {
    try {
        const res = jwt.verify(token, SECRET) as { userId: string};
        return res;
    } catch (err) {
        return null;
    } 
}