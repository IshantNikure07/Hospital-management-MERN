import React, { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { useNavigate } from "react-router-dom";

const sidebarLinks = [
	{ label: "Hospitals", to: "/admin/Hospitals", icon: "🏠" },
	{ label: "Doctors", to: "/admin/doctors", icon: "👨‍⚕️" },
	{ label: "Medicines", to: "/admin/medicines", icon: "🧑‍🤝‍🧑" },
	{ label: "Patients", to: "/admin/patients", icon: "📅" },
	// { label: "Settings", to: "/admin/settings", icon: "⚙️" },
];

export default function AdminLayout() {
	const [sidebarOpen, setSidebarOpen] = useState(false);
	const location = useLocation();
	const navigate = useNavigate();

	const handleLogout = () => {
		sessionStorage.removeItem("token");
		sessionStorage.removeItem("role");
		navigate("/");
	};

	return (
		<div className="w-full min-h-auto flex bg-linear-to-b  relative">
			{/* Glassmorphism Blur */}
			{/* <div className="absolute z-0 inset-0 backdrop-blur-sm pointer-events-none" /> */}

			{/* Sidebar */}
			<aside className={`fixed z-30 top-0 left-0 min-h-full w-64 bg-white/80 border-r border-blue-100 shadow-2xl flex flex-col pt-8 transition-transform duration-300 ${sidebarOpen ? "translate-x-0" : "-translate-x-64"} md:translate-x-0 md:static md:w-64 md:flex`}>
				<div className="px-8 pb-6 flex flex-col gap-4">
					<h2 className="text-2xl font-bold text-blue-700 mb-4">Admin Panel</h2>
					{sidebarLinks.map(link => (
						<Link
							key={link.to}
							to={link.to}
							className={`flex items-center gap-3 px-4 py-2 rounded-lg font-medium transition-all text-blue-700 hover:bg-blue-100 ${location.pathname === link.to ? "bg-linear-to-r from-blue-400 to-blue-600 text-white shadow-lg" : ""}`}
							onClick={() => setSidebarOpen(false)}
						>
							<span>{link.icon}</span>
							{link.label}
						</Link>
					))}
				</div>
				<div className="mt-auto px-8 pb-6 text-xs text-blue-300">© Hospital Management</div>
			</aside>

			{/* Main Content */}
			<div className="flex-1 flex flex-col min-h-screen ">
				{/* Navbar */}
				<nav className="sticky top-0 z-20 bg-white/80 border-b border-blue-100 shadow flex items-center justify-between px-4 py-3 md:px-8">
					<button
						className="md:hidden text-blue-600 focus:outline-none"
						onClick={() => setSidebarOpen(v => !v)}
						aria-label="Toggle sidebar"
					>
						<svg width="28" height="28" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"/></svg>
					</button>
					<span className="text-lg font-bold text-blue-700">Hospital Admin</span>
					<div className="flex items-center gap-4">
						<span className="hidden sm:inline text-blue-500 font-medium">Welcome, Admin</span>
						<button onClick={handleLogout} className="bg-linear-to-r from-blue-500 to-blue-700 text-white px-4 py-2 rounded-xl font-semibold shadow hover:scale-105 transition-transform">Logout</button>
					</div>
				</nav>

				{/* Content Area */}
				<main className="md:flex-1 p-4 sm:p-8">
					<Outlet />
				</main>
			</div>

			{/* Mobile Sidebar Overlay */}
			{sidebarOpen && (
				<div
					className="fixed inset-0 z-20 bg-black/30 md:hidden"
					onClick={() => setSidebarOpen(false)}
					aria-label="Close sidebar overlay"
				/>
			)}
		</div>
	);
}
