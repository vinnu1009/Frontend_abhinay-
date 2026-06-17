import React, { useState, useEffect } from "react";

import Navbar from "../../components/Navbar";
import Sidebar from "../../components/Sidebar";
import Loader from "../../components/Loader";
import ErrorMessage from "../../components/ErrorMessage";

import { getAccountTransactions } from "../../api/bankingApi";
import { getAccountId } from "../../utils/auth";
import { exportTransactions } from "../../utils/exportCsv";

function TransactionHistory() {

    const [loading, setLoading] = useState(true);
    const [transactions, setTransactions] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadTransactions();
    }, []);

    const loadTransactions = async () => {
        try {
            setLoading(true);

            const response = await getAccountTransactions(getAccountId());

            setTransactions(response.data || []);
            setError("");

        } catch (error) {
            console.log(error);
            setError("Unable to load transactions.");
        }

        setLoading(false);
    };

    if (loading) {
        return <Loader />;
    }

    return (
        <div>
            <Navbar />

            <div className="d-flex">
                <Sidebar />

                <div className="container-fluid p-4">

                    <div className="card">

                        <div className="card-header d-flex justify-content-between align-items-center">
                            <h5 className="mb-0">Transaction History</h5>

                            <button
                                className="btn btn-success"
                                onClick={() => exportTransactions(transactions)}
                            >
                                Export CSV
                            </button>
                        </div>

                        <div className="card-body">

                            <ErrorMessage message={error} />

                            <div className="mb-3">
                                <strong>Total Transactions :</strong>
                                {" "}
                                {transactions.length}
                            </div>

                            <table className="table table-bordered table-striped table-hover">
                                <thead className="thead-light">
                                    <tr>
                                        <th>Transaction ID</th>
                                        <th>From Account</th>
                                        <th>To Account</th>
                                        <th>Amount</th>
                                        <th>Type</th>
                                        <th>Date</th>
                                    </tr>
                                </thead>

                                <tbody>
                                    {transactions.length === 0 ? (

                                        <tr>
                                            <td colSpan="6" className="text-center">
                                                No Transactions Found
                                            </td>
                                        </tr>

                                    ) : (

                                        transactions.map((tx) => (
                                            <tr key={tx.tid}>

                                                <td>{tx.tid}</td>

                                                <td>
                                                    {tx.fromAccount
                                                        ? tx.fromAccount.id
                                                        : "-"}
                                                </td>

                                                <td>
                                                    {tx.toAccount
                                                        ? tx.toAccount.id
                                                        : "-"}
                                                </td>

                                                <td>₹{tx.amount}</td>

                                                <td>{tx.type}</td>

                                                <td>
                                                    {tx.timestamp
                                                        ? new Date(tx.timestamp).toLocaleString()
                                                        : "-"}
                                                </td>

                                            </tr>
                                        ))

                                    )}
                                </tbody>
                            </table>

                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}

export default TransactionHistory;