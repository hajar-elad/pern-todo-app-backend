import jwt from 'jsonwebtoken';

export function authMiddleware(req, res, next){
    const token = req.cookies.token;
 
    if (!token){
        return res.status(401).send('Access denied. Token missing.');
    }

    try{
        const verified = jwt.verify(token, process.env.SECRET_KEY);
        req.userId = verified.userId;
        next();
    }
    catch(err){
         res.status(403).json({ error: 'Invalid or expired token.' });
    }
};