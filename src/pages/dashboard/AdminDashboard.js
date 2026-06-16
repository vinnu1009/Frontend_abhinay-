import React,
{
useState,
useEffect
}
from "react";

import Navbar
from "../../components/Navbar";

import Sidebar
from "../../components/Sidebar";

import Loader
from "../../components/Loader";

import FraudAlertPanel
from "../../components/FraudAlertPanel";

import {
getAllUsers
}
from "../../api/userApi";

import {
getAllLoans,
approveLoan,
rejectLoan
}
from "../../api/loanApi";

import {
getAllTransactions
}
from "../../api/bankingApi";

import {
getAllInvestments,
getAllUserInvestments
}
from "../../api/investmentApi";

function AdminDashboard(){

const [loading,setLoading]
=
useState(true);

const [users,setUsers]
=
useState([]);

const [loans,setLoans]
=
useState([]);

const [transactions,
setTransactions]
=
useState([]);

const [investments,
setInvestments]
=
useState([]);

useEffect(()=>{

loadData();

},[]);

const loadData = async()=>{

try{

const usersRes =
await getAllUsers();

const loansRes =
await getAllLoans();

const transactionRes =
await getAllTransactions();

const investmentRes =
await getAllUserInvestments();

setUsers(
usersRes.data || []
);

setLoans(
loansRes.data || []
);

setTransactions(
transactionRes.data || []
);

setInvestments(
investmentRes.data || []
);

}
catch(error){

console.log(error);

}

setLoading(false);

};

const approve = async(id)=>{

await approveLoan(id);

loadData();

};

const reject = async(id)=>{

await rejectLoan(id);

loadData();

};

if(loading){

return <Loader/>;

}

return(

<div>

<Navbar/>

<div className="d-flex">

<Sidebar/>

<div
className="container-fluid p-4"
>

<div className="row mb-4">

<div className="col-md-3">

<div className="card">

<div className="card-body">

<h6>
Users
</h6>

<h2>
{users.length}
</h2>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card">

<div className="card-body">

<h6>
Transactions
</h6>

<h2>
{transactions.length}
</h2>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card">

<div className="card-body">

<h6>
Loans
</h6>

<h2>
{loans.length}
</h2>

</div>

</div>

</div>

<div className="col-md-3">

<div className="card">

<div className="card-body">

<h6>
Investments
</h6>

<h2>
{investments.length}
</h2>

</div>

</div>

</div>

</div>

<div className="row">

<div className="col-md-8">

<div className="card">

<div className="card-header">

Pending Loan Approvals

</div>

<div className="card-body">

<table
className=
"table table-bordered"
>

<thead>

<tr>

<th>ID</th>
<th>Amount</th>
<th>Status</th>
<th>Action</th>

</tr>

</thead>

<tbody>

{
loans
.filter(
loan =>
loan.status ===
"PENDING"
)
.map(loan=>(

<tr
key={loan.loanId}
>

<td>
{loan.loanId}
</td>

<td>
₹{loan.amount}
</td>

<td>
{loan.status}
</td>

<td>

<button
className=
"btn btn-success btn-sm mr-2"
onClick={()=>
approve(
loan.loanId
)
}
>

Approve

</button>

<button
className=
"btn btn-danger btn-sm"
onClick={()=>
reject(
loan.loanId
)
}
>

Reject

</button>

</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

</div>

<div className="col-md-4">

<FraudAlertPanel/>

<div className="card mt-3">

<div className="card-header bg-danger text-white">

Risk Monitoring

</div>

<div className="card-body">

<ul>

<li>
Repeated OTP Failures
</li>

<li>
High Value Transfer
</li>

<li>
New Device Login
</li>

<li>
Unusual Withdrawal
</li>

</ul>

</div>

</div>

</div>

</div>

<div className="row mt-4">

<div className="col-md-12">

<div className="card">

<div className="card-header">

Latest Users

</div>

<div className="card-body">

<table
className=
"table table-striped"
>

<thead>

<tr>

<th>ID</th>
<th>Name</th>
<th>Email</th>

</tr>

</thead>

<tbody>

{
users
.slice(0,10)
.map(user=>(

<tr
key={user.id}
>

<td>
{user.id}
</td>

<td>
{user.name}
</td>

<td>
{user.email}
</td>

</tr>

))
}

</tbody>

</table>

</div>

</div>

</div>

</div>

</div>

</div>

</div>

);

}

export default AdminDashboard;