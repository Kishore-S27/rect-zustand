import React from 'react';
import { BrowserRouter, Routes, Route, useNavigate, Navigate } from 'react-router-dom';
import { create } from "zustand";
import './App.css';



// ----- Zustand store -----
const useUserStore = create((set) => ({
username: "",
setUsername: (name) => set({ username: name }),
clear: () => set({ username: "" }),
}));


// ----- Login Page -----
function LoginPage() {
const [name, setName] = React.useState("");
const setUsername = useUserStore((s) => s.setUsername);
const navigate = useNavigate();


function handleSubmit(e) {
e.preventDefault();
const trimmed = name.trim();
if (!trimmed) return;
setUsername(trimmed);
navigate("/dashboard");
}


return (
<div className="min-h-screen flex items-center justify-center bg-slate-50 p-6">
<div className="max-w-md w-full bg-white p-8 rounded-2xl shadow">
<h1 className="text-2xl font-semibold mb-4">Log in</h1>
<form onSubmit={handleSubmit} className="space-y-4">
<label className="block">
<span className="text-sm font-medium">Username</span><br/>
<input
value={name}
onChange={(e) => setName(e.target.value)}
className="mt-1 block w-full rounded-md border-gray-200 shadow-sm focus:ring-2 focus:ring-slate-300 p-2"
placeholder="Enter your username"
autoFocus
/><br/>
</label>


<button
type="submit"
className="w-full py-2 rounded-lg bg-slate-800 text-white font-medium hover:opacity-95"
>
Continue
</button>
</form>
</div>
</div>
);
}
function Dashboard() {
const username = useUserStore((s) => s.username);
const clear = useUserStore((s) => s.clear);
const navigate = useNavigate();


React.useEffect(() => {
// If no username in store, redirect to login
if (!username) {
navigate("/", { replace: true });
}
}, [username, navigate]);


if (!username) return null; // while redirecting


function handleLogout() {
clear();
navigate("/");
}


return (
<div className="min-h-screen flex items-center justify-center bg-gradient-to-b from-white to-slate-50 p-6">
<div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow">
<h2 className="text-xl font-semibold">Dashboard</h2>
<p className="mt-4 text-lg">Welcome, <span className="font-medium">{username}</span> 👋</p>


<div className="mt-6 flex gap-2">
<button
onClick={handleLogout}
className="py-2 px-4 rounded-lg border border-slate-200 hover:bg-slate-50"
>
Logout
</button>
</div>
</div>
</div>
);
}


// ----- App + Routes -----
export default function App() {
return (
<BrowserRouter>
<Routes>
<Route path="/" element={<LoginPage />} />
<Route path="/dashboard" element={<Dashboard />} />
{/* Catch-all: redirect to root */}
<Route path="*" element={<Navigate to="/" replace />} />
</Routes>
</BrowserRouter>
);
}