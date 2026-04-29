import express from 'express'
import cors from 'cors'
import mysql from 'mysql'

const app = express();
app.use(cors());
app.use(express.json());

const db = mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "",
    database: "pay_slip",
})

app.get('/getEmployeeList',(req,res)=>{
    const sql = "SELECT * FROM employees_details";
    db.query(sql,(err,result)=>{
        if(err) return res.status(500).json({Message: "Error inside the server"});
        return res.json(result);
    });
});

//Create
app.post('/',(req,res)=>{
   const {id,employee_name, employee_ssn, base_salary,overtime_pay,hours_worked,hourly_rate,taxes,late_penalties,insurances,absenses,start_date,end_date,pay_date} = req.body;
   const sql = "INSERT INTO employees_details (id,employee_name, employee_ssn, base_salary,overtime_pay,hours_worked,hourly_rate,taxes,late_penalties,insurances,absenses,start_date,end_date,pay_date) VALUES (?,?,?,?,?,?,?,?,?,?,?,?,?,?)";
   db.query(sql,[id,employee_name, employee_ssn, base_salary,overtime_pay,hours_worked,hourly_rate,taxes,late_penalties,insurances,absenses,start_date,end_date,pay_date],(err,result)=>{
    if(err) {
        console.log(err)
        return res.status(500).json({Message: "Error in inserting"});
    }
    return res.json({insertId: result.insertId,Message: "Employee added successfully"});
   });
});

app.listen(8081, ()=>{
    console.log("server started")
})