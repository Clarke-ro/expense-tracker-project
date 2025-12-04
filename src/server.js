import express from 'express';
import dotenv from 'dotenv';
import {initDB} from "./config/db.js"
import rateLimiter from './middleware/rateLimiter.js';
import expensesRouter from './routes/expensesRoute.js';
dotenv.config();   


const app = express();
app.use(rateLimiter);
app.use(express.json());
app.use('/api/expenses', expensesRouter);



app.get('/', (req, res) => {
    res.send('Expense Wallet Backend is running');
});





initDB().then(() => {
    app.listen(process.env.PORT, () => {
        console.log(`Server is running on port ${process.env.PORT}`);
    });
})
    

