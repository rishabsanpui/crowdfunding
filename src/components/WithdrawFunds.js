import React from "react";
import { BrowserProvider, Contract } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../utils/contract";

const WithdrawFunds = ({ campaignId, account, owner }) => {
  const handleWithdraw = async () => {
    try {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const tx = await contract.withdraw(campaignId);
      await tx.wait();
      alert("💸 Funds withdrawn successfully!");
    } catch (error) {
      console.error("Withdrawal failed:", error);
      alert("❌ Withdrawal failed. See console.");
    }
  };

  if (!account || !owner || account.toLowerCase() !== owner.toLowerCase()) {
    return null;
  }

  return (
    <button onClick={handleWithdraw} style={{ marginTop: "10px" }}>
      💸 Withdraw Funds
    </button>
  );
};

export default WithdrawFunds;
