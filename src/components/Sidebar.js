import React from "react";

import {
Link
}
from "react-router-dom";

import {
getRole
}
from "../utils/auth";

function Sidebar(){

const role = getRole();

return(

<div
className="bg-light border-right"
style={{
minHeight:"100vh",
width:"250px"
}}
>

<div
className="list-group list-group-flush"
>

{
role === "USER" &&

<>

<Link
className="list-group-item"
to="/dashboard"
>
Dashboard
</Link>

<Link
className="list-group-item"
to="/transactions"
>
Transactions
</Link>

<Link
className="list-group-item"
to="/investments"
>
Investments
</Link>

<Link
className="list-group-item"
to="/loans"
>
Loans
</Link>

<Link
className="list-group-item"
to="/qr-payment"
>
QR Payment
</Link>

</>
}

{
role === "ADMIN" &&

<>

<Link
className="list-group-item"
to="/admin"
>
Admin Dashboard
</Link>

<Link
className="list-group-item"
to="/analytics"
>
Analytics
</Link>

<Link
className="list-group-item"
to="/users"
>
Users
</Link>

<Link
className="list-group-item"
to="/fraud"
>
Fraud Monitoring
</Link>

<Link
className="list-group-item"
to="/deposit"
>
Deposit
</Link>

<Link
className="list-group-item"
to="/withdraw"
>
Withdraw
</Link>

<Link
className="list-group-item"
to="/transfer"
>
Transfer
</Link>

<Link
className="list-group-item"
to="/transactions"
>
Transaction History
</Link>

<Link
className="list-group-item"
to="/investments"
>
Investment Products
</Link>

<Link
className="list-group-item"
to="/my-investments"
>
My Investments
</Link>

<Link
className="list-group-item"
to="/investment-calculator"
>
Investment Calculator
</Link>

<Link
className="list-group-item"
to="/loans"
>
Loan Dashboard
</Link>

<Link
className="list-group-item"
to="/loan-application"
>
Apply Loan
</Link>

<Link
className="list-group-item"
to="/emi-calculator"
>
EMI Calculator
</Link>

<Link
className="list-group-item"
to="/analytics"
>
Analytics
</Link>

<Link
className="list-group-item"
to="/users"
>
User Management
</Link>

<Link
className="list-group-item"
to="/fraud"
>
Fraud Monitoring
</Link>

</>
}

</div>

</div>

);
}

export default Sidebar;