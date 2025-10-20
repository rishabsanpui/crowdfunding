import React, { useEffect, useState } from "react";
import { BrowserProvider, Contract, formatEther } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../utils/contract";

const CampaignList = () => {
  const [campaigns, setCampaigns] = useState([]);

  const fetchCampaigns = async () => {
    try {
      const provider = new BrowserProvider(window.ethereum);
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);

      const campaigns = await contract.getCampaigns();
      setCampaigns(campaigns);
    } catch (err) {
      console.error("Error fetching campaigns:", err);
    }
  };

  useEffect(() => {
    fetchCampaigns();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>🎯 All Campaigns</h2>
      {campaigns.length === 0 ? (
        <p>No campaigns found.</p>
      ) : (
        campaigns.map((c, index) => (
          <div key={index} style={{ border: "1px solid #ccc", marginBottom: "16px", padding: "12px" }}>
            <img src={c.image} alt={c.title} style={{ width: "100%", maxHeight: "200px", objectFit: "cover" }} />
            <h3>{c.title}</h3>
            <p>{c.description}</p>
            <p>Target: {formatEther(c.target)} ETH</p>
            <p>Deadline: {new Date(c.deadline * 1000).toLocaleDateString()}</p>
            {/* Add View Details or Donate button here later */}
          </div>
        ))
      )}
    </div>
  );
};

export default CampaignList;
