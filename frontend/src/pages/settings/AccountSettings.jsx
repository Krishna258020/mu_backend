import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";
import { Input } from "../../components/ui/input";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { useToast } from "../../hooks/use-toast";

const AccountSettings = () => {
  const navigate = useNavigate();
  const { toast } = useToast();

  const stored = JSON.parse(localStorage.getItem("userData")) || {};

  const [form, setForm] = useState({
    name: stored.name || "",
    email: stored.email || "",
    phone: stored.phone || "",
    address: stored.address || "",
    city: stored.city || "",
    state: stored.state || "",
    pincode: stored.pincode || "",
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSave = () => {
    localStorage.setItem("userData", JSON.stringify({ ...stored, ...form }));

    toast({
      title: "Saved",
      description: "Account information updated",
    });
  };

  return (
    <div className="min-h-screen bg-gray-50 p-4">
      <div className="flex items-center mb-6">
        <button onClick={() => navigate(-1)}>
          <ArrowLeft />
        </button>
        <h2 className="ml-3 text-lg font-bold">Account Information</h2>
      </div>

      <div className="bg-white rounded-xl p-4 shadow space-y-4">
        <Label>Name</Label>
        <Input name="name" value={form.name} onChange={handleChange} />

        <Label>Email</Label>
        <Input name="email" value={form.email} onChange={handleChange} />

        <Label>Phone</Label>
        <Input name="phone" value={form.phone} onChange={handleChange} />

        <Label>Address</Label>
        <Input name="address" value={form.address} onChange={handleChange} />

        <div className="grid grid-cols-2 gap-3">
          <Input
            name="city"
            placeholder="City"
            value={form.city}
            onChange={handleChange}
          />
          <Input
            name="state"
            placeholder="State"
            value={form.state}
            onChange={handleChange}
          />
        </div>

        <Input
          name="pincode"
          placeholder="Pincode"
          value={form.pincode}
          onChange={handleChange}
        />

        <Button onClick={handleSave} className="w-full">
          <Save className="w-4 h-4 mr-2" />
          Save Changes
        </Button>
      </div>
    </div>
  );
};

export default AccountSettings;
