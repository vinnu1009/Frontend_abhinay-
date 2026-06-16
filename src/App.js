import React from "react";
import ChatBot from "./components/ChatBot";
import Login from "./pages/auth/Login";
import Register from "./pages/auth/Register";
import VerifyOtp from "./pages/auth/VerifyOtp";
import CustomerDashboard from "./pages/dashboard/CustomerDashboard";
import AdminDashboard from "./pages/dashboard/AdminDashboard";
import Deposit from "./pages/transactions/Deposit";
import Withdraw from "./pages/transactions/Withdraw";
import Transfer from "./pages/transactions/Transfer";
import TransactionHistory from "./pages/transactions/TransactionHistory";
import InvestmentDashboard from "./pages/investments/InvestmentDashboard";
import MyInvestments from "./pages/investments/MyInvestments";
import InvestmentCalculator from "./pages/investments/InvestmentCalculator";
import {BrowserRouter, Switch, Route, Redirect} from "react-router-dom";
import PrivateRoute from "./components/PrivateRoute";
import LoanDashboard from "./pages/loans/LoanDashboard";
import LoanApplication from "./pages/loans/LoanApplication";
import EmiCalculator from "./pages/loans/EmiCalculator";
import Analytics from "./pages/admin/Analytics";
import UserManagement from "./pages/admin/UserManagement";
import FraudMonitoring from "./pages/admin/FraudMonitoring";

function App() {

return (

<BrowserRouter>

<Switch>

<Route
exact
path="/"
component={Login}
/>

<Route
path="/register"
component={Register}
/>

<Route
path="/verify-otp"
component={VerifyOtp}
/>

<Route
exact
path="/"
component={Login}
/>

<Route
path="/register"
component={Register}
/>

<Route
path="/verify-otp"
component={VerifyOtp}
/>
<PrivateRoute
path="/dashboard"
role="USER"
component={CustomerDashboard}
/>

<PrivateRoute
path="/admin"
role="ADMIN"
component={AdminDashboard}
/>



<Redirect to="/" />

<PrivateRoute
path="/dashboard"
role="USER"
component={CustomerDashboard}
/>

<PrivateRoute
path="/admin"
role="ADMIN"
component={AdminDashboard}
/>

<PrivateRoute
path="/deposit"
role="USER"
component={Deposit}
/>

<PrivateRoute
path="/withdraw"
role="USER"
component={Withdraw}
/>

<PrivateRoute
path="/transfer"
role="USER"
component={Transfer}
/>

<PrivateRoute
path="/transactions"
role="USER"
component={TransactionHistory}
/>

<PrivateRoute
path="/investments"
role="USER"
component={InvestmentDashboard}
/>

<PrivateRoute
path="/my-investments"
role="USER"
component={MyInvestments}
/>

<PrivateRoute
path="/investment-calculator"
role="USER"
component={InvestmentCalculator}
/>

<PrivateRoute
path="/loans"
role="USER"
component={LoanDashboard}
/>

<PrivateRoute
path="/loan-application"
role="USER"
component={LoanApplication}
/>

<PrivateRoute
path="/emi-calculator"
role="USER"
component={EmiCalculator}
/>

<PrivateRoute
path="/analytics"
role="ADMIN"
component={Analytics}
/>

<PrivateRoute
path="/users"
role="ADMIN"
component={UserManagement}
/>

<PrivateRoute
path="/fraud"
role="ADMIN"
component={FraudMonitoring}
/>

</Switch>

<>
<Switch>

...

</Switch>

<ChatBot/>

</>

</BrowserRouter>

);
}

export default App;