import express from 'express';
import { getExpensesByUserId } from '../controllers/expensesController.js';
import { createExpenses } from '../controllers/expensesController.js';
import { deleteExpenseById } from '../controllers/expensesController.js';
import { getSummaryByUserId } from '../controllers/expensesController.js';


const router = express.Router();


router.get('/:userId', getExpensesByUserId);  

router.post('/', createExpenses);

router.delete('/:id', deleteExpenseById);

router.get('/summary/:userId', getSummaryByUserId);





export default router;
