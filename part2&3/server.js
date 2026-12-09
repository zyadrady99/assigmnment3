import express from 'express'
import userRouter from './user.js';
const ex = express();
ex.use(express.json());
ex.use(userRouter);
const port = 3000
ex.get('/',(req,res)=>{
    res.send("hi")
})

ex.listen(port,()=>{
    console.log(`my server work on port: ${port}`)
})