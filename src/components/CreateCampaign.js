import React, { useState } from "react";
import { BrowserProvider, Contract, parseEther } from "ethers";
import { CONTRACT_ABI, CONTRACT_ADDRESS } from "../utils/contract";

const CreateCampaign = ({ account }) => {
  const [form, setForm] = useState({
    title: "",
    description: "",
    target: "",
    deadline: "",
    image: "",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const provider = new BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new Contract(CONTRACT_ADDRESS, CONTRACT_ABI, signer);

      const targetInWei = parseEther(form.target);
      const deadlineTimestamp = Math.floor(new Date(form.deadline).getTime() / 1000);

      const tx = await contract.createCampaign(
        account,
        form.title,
        form.description,
        targetInWei,
        deadlineTimestamp,
        form.image
      );

      await tx.wait();
      alert("🎉 Campaign created successfully!");
    } catch (error) {
      console.error("Failed to create campaign:", error);
      alert("❌ Something went wrong. Check console.");
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ padding: "20px", maxWidth: "600px" }}>
      <h2>Create New Campaign</h2>
      <input name="title" placeholder="Title" value={form.title} onChange={handleChange} required />
      <input name="description" placeholder="Description" value={form.description} onChange={handleChange} required />
      <input name="target" type="number" placeholder="Target (ETH)" value={form.target} onChange={handleChange} required />
      <input name="deadline" type="date" value={form.deadline} onChange={handleChange} required />
      <input name="image" placeholder="Image URL" value={form.image} onChange={handleChange} required />
      <button type="submit">🚀 Launch Campaign</button>
    </form>
  );
};

export default CreateCampaign;
