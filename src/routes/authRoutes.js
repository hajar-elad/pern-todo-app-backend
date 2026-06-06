import express from 'express';
import sql from '../db.js';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';

const authRouter = express.Router();
authRouter.get('/', async (req, res) => {
    const users = await sql`SELECT * FROM users`;
    res.send(users);
});

authRouter.post('/register', async (req, res) => {
    const { username, password } = req.body;
    const hashedPassword = await bcrypt.hash(password,10);

    try {
        const [user] = await sql`INSERT INTO users (username, password) values (${username}, ${hashedPassword})
       returning *`;

       //sign & send jwt token
        const token = jwt.sign({userId : user.id}, process.env.SECRET_KEY, {expiresIn : '15m'});

        res.cookie('token', token,{
            httpOnly :true, // Prevents JavaScript access (XSS protection)
            secure :true,  // Ensures cookie is sent only over HTTPS
            sameSite : 'strict' // Prevents CSRF attacks
        });

        res.status(200).json({ 
            user,
            message: 'Registred successfully' });
    }
    catch (err) {
        res.send('registration error ', err);
    }
});

authRouter.post('/login', async (req, res) => {
    const { username, password } = req.body;

    try {

        const [user] = await sql`SELECT * FROM users WHERE username = ${username}`;
        
        if (!user) {
            return res.send('user not found')
        };

        const isValidPassword = await bcrypt.compare(password, user.password);
        if (!isValidPassword) {
            return res.status(401).send('invalid credentials')
        };

        //sign & send jwt token
        const token = jwt.sign({userId : user.id}, process.env.SECRET_KEY, {expiresIn : '15m'});
     
        res.cookie('token', token,{
            httpOnly :true, // Prevents JavaScript access (XSS protection)
            secure :true,  // Ensures cookie is sent only over HTTPS
            sameSite : 'strict' // Prevents CSRF attacks
        });

        console.log();

        res.status(200).json({ 
            message: 'Logged in successfully' });
    }
    catch (err) {
        res.send('login error', err);
    };

});



export default authRouter;