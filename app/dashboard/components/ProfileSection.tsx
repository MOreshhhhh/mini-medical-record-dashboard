"use client";

import { useEffect, useState } from "react";

type User = {
  id: string;
  fullName: string;
  email: string;
  gender: "male" | "female";
  phoneNumber: string;
};

export function ProfileSection() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUser = async () => {
      const response = await fetch("/api/user");

      if (!response.ok) {
        setError("Failed to load user");
        setLoading(false);
        return;
      }

      const result = await response.json();
      setUser(result.data);
      setLoading(false);
    };

    fetchUser();
  }, []);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    if (!user) return;
    setUser({ ...user, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    if (!user) return;

    setSaving(true);
    setError(null);

    const response = await fetch("/api/user", {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        gender: user.gender,
        phoneNumber: user.phoneNumber,
      }),
    });

    if (!response.ok) {
      setError("Failed to save profile");
    }

    setSaving(false);
  };

  if (loading) {
    return (
      <div className="border rounded p-4 bg-white">
        <p className="text-sm text-gray-500">Loading profile…</p>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="border rounded p-4 bg-white">
        <p className="text-sm text-red-600">No user found</p>
      </div>
    );
  }

  return (
    <div className="border rounded p-4 bg-white">
      <h2 className="text-lg font-medium mb-4">Profile</h2>

      <div className="space-y-3">
        <input
          value={user.fullName}
          disabled
          className="w-full border p-2 rounded bg-gray-100"
        />

        <input
          value={user.email}
          disabled
          className="w-full border p-2 rounded bg-gray-100"
        />

        <select
          name="gender"
          value={user.gender}
          onChange={handleChange}
          className="w-full border p-2 rounded"
        >
          <option value="male">Male</option>
          <option value="female">Female</option>
        </select>

        <input
          name="phoneNumber"
          value={user.phoneNumber}
          onChange={handleChange}
          className="w-full border p-2 rounded"
          placeholder="Phone number"
        />

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          onClick={handleSave}
          disabled={saving}
          className="w-full bg-black text-white p-2 rounded"
        >
          {saving ? "Saving…" : "Save"}
        </button>
      </div>
    </div>
  );
}
