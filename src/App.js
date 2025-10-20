// src/App.js
import React, { useEffect, useState } from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { ethers } from "ethers";
import CreateCampaign from "./components/CreateCampaign";
import CampaignList from "./components/CampaignList";

function App() {
  const [account, setAccount] = useState(null);

  const connectWallet = async () => {
    if (window.ethereum) {
      try {
        const accounts = await window.ethereum.request({
          method: "eth_requestAccounts",
        });
        setAccount(accounts[0]);
      } catch (error) {
        console.error("Wallet connection failed");
      }
    }
  };

  useEffect(() => {
    connectWallet();
  }, []);

  return (
    <Router>
      <div style={{ padding: "20px" }}>
        <h1>🚀 Crowdfunding dApp</h1>
        {account ? (
          <>
            <p>✅ Connected: {account}</p>
            <nav>
              <Link to="/" style={{ marginRight: "10px" }}>All Campaigns</Link>
              <Link to="/create">Create Campaign</Link>
            </nav>
            <Routes>
              <Route path="/" element={<CampaignList />} />
              <Route path="/create" element={<CreateCampaign account={account} />} />
            </Routes>
          </>
        ) : (
          <button onClick={connectWallet}>Connect Wallet</button>
        )}
      </div>
    </Router>
  );
}

export default App;
