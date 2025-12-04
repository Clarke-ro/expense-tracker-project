import { sql } from '../config/db.js';



export async function getExpensesByUserId(req, res) {

    try {
        const {userId} = req.params;
        const expenses = await sql `SELECT * FROM expenses WHERE user_id = ${userId} ORDER BY created_at DESC`;
        res.status(200).json({expenses});
    } catch (error) {
        console.log("Error fetching expenses:", error);
        res.status(500).json({message: "Server Error"});
    }

}

export async function createExpenses(req, res) {
        try {
            const {title, amount, category, user_id} = req.body;
    
            if (!title || !amount || !category || !user_id) {
                return  res.status(400).json({message: "All fields are required"});
            }
            
            await sql `INSERT INTO expenses (title, amount, category, user_id) VALUES (${title}, ${amount}, ${category}, ${user_id})`;
            console.log("Expense added successfully");
            res.status(201).json({message: "Expense added successfully"});
    
    
        } catch (error) {
            console.log("Error adding expense:", error);
            res.status(500).json({message: "Server Error"});
        }
            
        

}

export async function deleteExpenseById(req, res) {
        try {
            const {id} = req.params;
    
            if (isNaN(parseInt(id))) {
                return res.status(400).json({message: "Invalid expense ID"});
            }   
    
            const result = await sql `DELETE FROM expenses WHERE id = ${id}`;
    
            if (result.count === 0) {
                return res.status(404).json({message: "Expense not found"});
            }
            res.status(200).json({message: "Expense deleted successfully"});
    
        } catch (error) {
            console.log("Error deleting expense:", error);
            res.status(500).json({message: "Server Error"});
        }
    
}

export async function getSummaryByUserId(req,res) {
  try {
    const { userId } = req.params;

    const balanceResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS balance
      FROM expenses 
      WHERE user_id = ${userId}
    `;

    const incomeResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS income
      FROM expenses
      WHERE user_id = ${userId} AND amount > 0
    `;

    const expensesResult = await sql`
      SELECT COALESCE(SUM(amount), 0) AS expenses
      FROM expenses
      WHERE user_id = ${userId} AND amount < 0
    `;

    res.status(200).json({
      income: incomeResult[0].income,
      expenses: expensesResult[0].expenses,
      balance: balanceResult[0].balance
    });

  } catch (error) {
    console.log("Error fetching summary:", error);
    res.status(500).json({ message: "Server Error" });
  }

}