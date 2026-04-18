"use client";
import React, { useEffect, useState } from "react";

const UserCard = () => {
  // ১. ডেটা রাখার জন্য স্টেট তৈরি
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  // ২. API থেকে ডেটা ফেচ করা
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data); // স্টেট আপডেট
        setLoading(false); // লোডিং বন্ধ
      });
  });
  if (loading) return <p>Loading card .........</p>;
  return (
    <div>
      <h2 className="text-center font-bold text-[50px] bg-green-500 rounded-3xl">
        Our Clint
      </h2>
      <div className="mt-4 grid grid-cols-4 h-24">
        {users.map((user) => (
          // ৩. ডাইনামিক কার্ড ম্যাপিং
          <div key={user.id} style={cardStyle} className="mt-4">
            <img
              src={`https://robohash.org/your-name.png=${user.name}`}
              alt="avatar"
              style={{ width: "100%", borderRadius: "8px" }}
            />
            <h3>{user.name}</h3>
            <h3>{user.address.city}</h3>
            <h3>{user.phone}</h3>
            <button style={buttonStyle}>View Profile</button>
          </div>
          
        ))}
      </div>
    </div>
  );
};
// সিম্পল ডিজাইন স্টাইল
const cardStyle = {
  border: "1px solid #ddd",
  borderRadius: "12px",
  padding: "16px",
  width: "250px",
  boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
  textAlign: "center",
};

const buttonStyle = {
  backgroundColor: "#0070f3",
  color: "white",
  border: "none",
  padding: "5px 10px",
  borderRadius: "5px",
  cursor: "pointer",
};
export default UserCard;
