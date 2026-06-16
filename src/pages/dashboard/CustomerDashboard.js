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

import FraudAlertPanel
from "../../components/FraudAlertPanel";

import Loader
from "../../components/Loader";

import {
    getAccountTransactions
}
from "../../api/bankingApi";

import {
    getLoansByUserId
}
from "../../api/loanApi";

import {
    getUserInvestments
}
from "../../api/investmentApi";

import {
    getUserId,
    getAccountId
}
from "../../utils/auth";

function CustomerDashboard(props){

    const [loading,setLoading] =
        useState(true);

    const [transactions,
        setTransactions] =
        useState([]);

    const [loans,
        setLoans] =
        useState([]);

    const [investments,
        setInvestments] =
        useState([]);

    useEffect(()=>{

        loadDashboard();

    },[]);

    const loadDashboard = async()=>{

        try{

            const userId =
                getUserId();

            const accountId =
                getAccountId();

            const transactionResponse =
                await getAccountTransactions(
                    accountId
                );

            const loanResponse =
                await getLoansByUserId(
                    userId
                );

            const investmentResponse =
                await getUserInvestments(
                    userId
                );

            setTransactions(
                transactionResponse.data || []
            );

            setLoans(
                loanResponse.data || []
            );

            setInvestments(
                investmentResponse.data || []
            );

        }
        catch(error){

            console.log(error);

        }

        setLoading(false);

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

                    {/* Dashboard Summary Cards */}

                    <div className="row mb-4">

                        <div className="col-md-3">

                            <div className="card">

                                <div className="card-body">

                                    <h6>
                                        Account Balance
                                    </h6>

                                    <h3>
                                        ₹500,000
                                    </h3>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="card">

                                <div className="card-body">

                                    <h6>
                                        Investments
                                    </h6>

                                    <h3>
                                        {
                                            investments.length
                                        }
                                    </h3>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="card">

                                <div className="card-body">

                                    <h6>
                                        Active Loans
                                    </h6>

                                    <h3>
                                        {
                                            loans.length
                                        }
                                    </h3>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-3">

                            <div className="card">

                                <div className="card-body">

                                    <h6>
                                        Credit Score
                                    </h6>

                                    <h3>
                                        760
                                    </h3>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Quick Actions */}

                    <div className="card mb-4">

                        <div className="card-header">

                            Quick Actions

                        </div>

                        <div className="card-body">

                            <div className="row">

                                <div className="col-md-3">

                                    <button
                                        className="btn btn-success btn-block"
                                        onClick={()=>
                                            props.history.push(
                                                "/deposit"
                                            )
                                        }
                                    >

                                        Deposit

                                    </button>

                                </div>

                                <div className="col-md-3">

                                    <button
                                        className="btn btn-primary btn-block"
                                        onClick={()=>
                                            props.history.push(
                                                "/transfer"
                                            )
                                        }
                                    >

                                        Transfer

                                    </button>

                                </div>

                                <div className="col-md-3">

                                    <button
                                        className="btn btn-warning btn-block"
                                        onClick={()=>
                                            props.history.push(
                                                "/loan-application"
                                            )
                                        }
                                    >

                                        Apply Loan

                                    </button>

                                </div>

                                <div className="col-md-3">

                                    <button
                                        className="btn btn-info btn-block"
                                        onClick={()=>
                                            props.history.push(
                                                "/investments"
                                            )
                                        }
                                    >

                                        Invest

                                    </button>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* Transactions + Fraud Alerts */}

                    <div className="row">

                        <div className="col-md-8">

                            <div className="card">

                                <div className="card-header">

                                    Recent Transactions

                                </div>

                                <div className="card-body">

                                    <table
                                        className="table table-bordered"
                                    >

                                        <thead>

                                        <tr>

                                            <th>ID</th>
                                            <th>Amount</th>
                                            <th>Type</th>

                                        </tr>

                                        </thead>

                                        <tbody>

                                        {
                                            transactions
                                                .slice(0,5)
                                                .map(tx=>(

                                                    <tr
                                                        key={
                                                            tx.transactionId
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                tx.transactionId
                                                            }
                                                        </td>

                                                        <td>
                                                            ₹{tx.amount}
                                                        </td>

                                                        <td>
                                                            {
                                                                tx.transactionType
                                                            }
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

                        </div>

                    </div>

                    {/* Investments + Loans */}

                    <div className="row mt-4">

                        <div className="col-md-6">

                            <div className="card">

                                <div className="card-header">

                                    Recent Investments

                                </div>

                                <div className="card-body">

                                    <table
                                        className="table table-striped"
                                    >

                                        <thead>

                                        <tr>

                                            <th>ID</th>
                                            <th>Amount</th>

                                        </tr>

                                        </thead>

                                        <tbody>

                                        {
                                            investments
                                                .slice(0,5)
                                                .map(inv=>(

                                                    <tr
                                                        key={inv.id}
                                                    >

                                                        <td>
                                                            {
                                                                inv.investmentId
                                                            }
                                                        </td>

                                                        <td>
                                                            ₹{inv.amount}
                                                        </td>

                                                    </tr>

                                                ))
                                        }

                                        </tbody>

                                    </table>

                                </div>

                            </div>

                        </div>

                        <div className="col-md-6">

                            <div className="card">

                                <div className="card-header">

                                    Loan Summary

                                </div>

                                <div className="card-body">

                                    <table
                                        className="table table-striped"
                                    >

                                        <thead>

                                        <tr>

                                            <th>ID</th>
                                            <th>Status</th>

                                        </tr>

                                        </thead>

                                        <tbody>

                                        {
                                            loans
                                                .slice(0,5)
                                                .map(loan=>(

                                                    <tr
                                                        key={
                                                            loan.loanId
                                                        }
                                                    >

                                                        <td>
                                                            {
                                                                loan.loanId
                                                            }
                                                        </td>

                                                        <td>

                                                            {
                                                                loan.status
                                                            }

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

export default CustomerDashboard;