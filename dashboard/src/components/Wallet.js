import React, { useState, useEffect } from "react";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import "./Wallet.css";

const Wallet = () => {
  const [balance, setBalance] = useState(15000);
  const [amount, setAmount] = useState("");
  const [error, setError] = useState("");
  const [step, setStep] = useState(1);
  const [userDetails, setUserDetails] = useState({ name: "", email: "", contact: "" });
  const [transactionDetails, setTransactionDetails] = useState(null);

  const handleTransaction = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }
    setStep(2);
    setError("");
  };

  const handleInputChange = (e) => {
    setUserDetails({ ...userDetails, [e.target.name]: e.target.value });
  };

  const handleVerifyDetails = () => {
    const { name, email, contact } = userDetails;
    if (!name || !email || !contact) {
      setError("All fields are required!");
      return;
    }
    setStep(3);
    setError("");
  };

  const handlePayment = () => {
    const numAmount = parseFloat(amount);
    if (isNaN(numAmount) || numAmount <= 0) {
      setError("Please enter a valid amount.");
      return;
    }

    const options = {
      key: "rzp_test_0SBF8aIIDnVphN",
      amount: numAmount * 100,
      currency: "INR",
      name: "My Wallet",
      description: "Deposit to Wallet",
      handler: function (response) {
        setBalance((prevBalance) => prevBalance + numAmount);
        setTransactionDetails({
          id: response.razorpay_payment_id,
          amount: numAmount,
          name: userDetails.name,
          email: userDetails.email,
          contact: userDetails.contact,
        });
        setStep(4);
      },
      prefill: { name: userDetails.name, email: userDetails.email, contact: userDetails.contact },
      theme: { color: "#3399cc" },
    };

    const rzp = new window.Razorpay(options);
    rzp.open();
  };

  const downloadReceipt = () => {
    const input = document.getElementById("receipt");
    html2canvas(input).then((canvas) => {
      const imgData = canvas.toDataURL("image/png");
      const pdf = new jsPDF();
      pdf.addImage(imgData, "PNG", 10, 10);
      pdf.save("receipt.pdf");
    });
  };

  useEffect(() => {
    if (step === 4) {
      const timer = setTimeout(() => setStep(1), 60000);
      return () => clearTimeout(timer);
    }
  }, [step]);

  return (
    <div className="wallet-container">
      <h2 className="wallet-title">My Wallet</h2>

      <div className="wallet-balance">
        <p>Current Balance</p>
        <h3>₹{balance.toLocaleString()}</h3>
      </div>

      {step === 1 && (
        <div className="wallet-actions">
          <input type="number" placeholder="Enter Amount" value={amount} onChange={(e) => setAmount(e.target.value)} />
          {error && <p className="error-message">{error}</p>}
          <button className="next-btn" onClick={handleTransaction}>Next</button>
        </div>
      )}

      {step === 2 && (
        <div className="user-details">
          <input type="text" name="name" placeholder="Enter Name" value={userDetails.name} onChange={handleInputChange} />
          <input type="email" name="email" placeholder="Enter Email" value={userDetails.email} onChange={handleInputChange} />
          <input type="text" name="contact" placeholder="Enter Mobile Number" value={userDetails.contact} onChange={handleInputChange} />
          {error && <p className="error-message">{error}</p>}
          <button className="next-btn" onClick={handleVerifyDetails}>Verify Details</button>
        </div>
      )}

      {step === 3 && (
        <div className="payment-options">
          <h4>Proceed to Payment</h4>
          <button className="payment-btn" onClick={handlePayment}>Pay with Razorpay</button>
        </div>
      )}

      {step === 4 && transactionDetails && (
        <div className="success-page" id="receipt">
          <h3>Payment Successful!</h3>
          <p>Transaction ID: {transactionDetails.id}</p>
          <p>Amount: ₹{transactionDetails.amount}</p>
          <p>Name: {transactionDetails.name}</p>
          <p>Email: {transactionDetails.email}</p>
          <p>Contact: {transactionDetails.contact}</p>
          <button className="download-btn" onClick={downloadReceipt}>Download Receipt</button>
        </div>
      )}
    </div>
  );
};

export default Wallet;
