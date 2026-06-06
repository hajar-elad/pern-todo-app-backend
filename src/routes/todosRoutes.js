import express from 'express';
import { authMiddleware } from '../authMiddleware.js';
import sql from '../db.js';

const todosRouter = express.Router();

todosRouter.get('/', async (req, res) => {
    const userId = req.userId;

   // await sql`DELETE FROM todos`;

    try{
        const todos = await sql`SELECT * FROM todos WHERE user_id = ${userId}`;
        res.send(todos)
    }
    catch(err){
        res.send('Server Error. We are not able to load the todos list.')
    }

});

todosRouter.post('/', async (req, res) => {
    const { task } = req.body;
    const userId =req.userId;

     try{
        const [todo] = await sql`INSERT INTO todos(user_id, task) values(${userId}, ${task})
        returning *`;
        res.send(todo)
    }
    catch(err){
        res.send('Server Error. We were not able to add the new task.')
    }

});

todosRouter.put('/:id', async (req, res) => {
   const todoId = req.params.id;
   const {status} = req.body;

    try{
       const [updatedTask] = await sql`UPDATE todos SET completed = ${status} WHERE id = ${todoId}
        RETURNING *`;
        res.send('Updated.')
    }
    catch(err){
        console.log(err);
        res.send('Server Error. We were not able to alter the task.');
        
    }
});

todosRouter.delete('/:id', async (req, res) => {
 const todoId = req.params.id;

    try{
        await sql`DELETE FROM todos WHERE id = ${todoId}`;
        res.send('Task removed.')
    }
    catch(err){
        console.log(err);
        res.send('Server Error. We were not able to remove the task.');
        
    }
});



export default todosRouter;