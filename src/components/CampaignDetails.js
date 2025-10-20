import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { BrowserProvider, Contract, parseEther, formatEther } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../utils/contract";
import WithdrawFunds from "./WithdrawFunds";

const CampaignDetails = ({ account }) => {
  const { id } = useParams();
  const [campaign, setCampaign] = useState(null);
  const [donation, setDonation] = useState("");

  const fetchCampaign = async () => {
    try {
      const provider = new BrowserProvider(window.ethereum);
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, provider);
      const campaignData = await contract.campaigns(id);
      setCampaign(campaignData);
    } catch (err) {
      console.error("Error fetching campaign:", err);
    }
  };

  const handleDonate = async () => {
    if (!donation || parseFloat(donation) <= 0) {
      alert("Enter a valid amount");
      return;
    }

    try {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const tx = await contract.donateToCampaign(id, {
        value: parseEther(donation),
      });

      await tx.wait();
      alert("🎉 Donation successful!");
      fetchCampaign();
    } catch (err) {
      console.error("Donation failed:", err);
      alert("❌ Failed to donate");
    }
  };

  useEffect(() => {
    fetchCampaign();
  }, [id]);

  if (!campaign) return <p>Loading...</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h2>{campaign.title}</h2>
      <img src={campaign.image} alt="Campaign" width="300" />
      <p><strong>Description:</strong> {campaign.description}</p>
      <p><strong>Target:</strong> {formatEther(campaign.target)} ETH</p>
      <p><strong>Raised:</strong> {formatEther(campaign.amountCollected)} ETH</p>
      <p><strong>Deadline:</strong> {new Date(campaign.deadline * 1000).toLocaleDateString()}</p>

      <hr />
      <h3>Donate to this campaign</h3>
      <input
        type="number"
        placeholder="Amount in ETH"
        value={donation}
        onChange={(e) => setDonation(e.target.value)}
      />
      <button onClick={handleDonate}>💸 Donate</button>

      <WithdrawFunds campaignId={id} account={account} owner={campaign.owner} />
    </div>
  );
};

export default CampaignDetails;
