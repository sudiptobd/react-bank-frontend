import { useState } from "react";
import * as bankApi from "./BankService";

function App() {
  const [accountNumber, setAccountNumber] = useState("");
  const [accountHolder, setAccountHolder] = useState("");
  const [amount, setAmount] = useState("");
  const [account, setAccount] = useState(null);
  const [message, setMessage] = useState("");

  const handleCreate = async () => {
    const msg = await bankApi.createAccount(accountNumber, accountHolder);
    setMessage(msg);
  };

  const handleDeposit = async () => {
    const msg = await bankApi.deposit(accountNumber, amount);
    setMessage(msg);
  };

  const handleWithdraw = async () => {
    const msg = await bankApi.withdraw(accountNumber, amount);
    setMessage(msg);
  };

  const handleGet = async () => {
    const acc = await bankApi.getAccount(accountNumber);
    setAccount(acc);
  };

  const handleRemove = async () => {
    const msg = await bankApi.removeAccount(accountNumber);
    setMessage(msg);
    setAccount(null);
  };

  return (
      <div style={{ padding: "20px", maxWidth: "600px" }}>
        <h2>Bank Application</h2>

        <input
            placeholder="Account Number"
            value={accountNumber}
            onChange={e => setAccountNumber(e.target.value)}
        /><br /><br />

        <input
            placeholder="Account Holder"
            value={accountHolder}
            onChange={e => setAccountHolder(e.target.value)}
        /><br /><br />

        <input
            placeholder="Amount"
            value={amount}
            onChange={e => setAmount(e.target.value)}
        /><br /><br />

        <button onClick={handleCreate}>Create Account</button>
        <button onClick={handleDeposit}>Deposit</button>
        <button onClick={handleWithdraw}>Withdraw</button>
        <button onClick={handleGet}>Get Account</button>
        <button onClick={handleRemove}>Remove Account</button>

        <p><b>{message}</b></p>

        {account && (
            <div>
              <h3>Account Details</h3>
              <p>Holder: {account.accountHolder}</p>
              <p>Balance: ${account.balance}</p>

              <h4>Transactions</h4>
              <ul>
                {account.transactions.map((t, index) => (
                    <li key={index}>
                      {t.type} - ${t.amount} ({t.date})
                    </li>
                ))}
              </ul>
            </div>
        )}
      </div>
  );
}

export default App;
