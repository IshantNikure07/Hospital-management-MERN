import React, { useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import useAdminLogin from "../../hooks/auth/useAdminLogin";
import useDoctorLogin from "../../hooks/auth/useDoctorLogin";
import { FaEye, FaEyeSlash } from "react-icons/fa";

const roles = [
	{ key: "admin", label: "Admin", subtitle: "Login as Administrator" },
	{ key: "doctor", label: "Doctor", subtitle: "Login as Doctor" },
];

export default function Login() {
	const { adminLogin, loading: adminLoading } = useAdminLogin();
	const { doctorLogin, loading: doctorLoading } = useDoctorLogin();
	const [role, setRole] = useState("admin");
	const [showPassword, setShowPassword] = useState(false);

	const initialValues = {
		email: "",
		password: "",
	};

	const validationSchema = Yup.object({
		email: Yup.string().email("Invalid email address").required("Email is required"),
		password: Yup.string().min(6, "Password must be at least 6 characters").required("Password is required"),
	});

	return (
		<div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-100 via-white to-blue-50 relative">
			{/* Glassmorphism Blur */}
			<div className="absolute inset-0 backdrop-blur-sm pointer-events-none" />
			<div className="relative z-10 w-full max-w-lg p-6 sm:p-8">
				<div className="bg-white/80 rounded-2xl shadow-2xl px-8 py-10 flex flex-col items-center gap-6 border border-blue-100">
					{/* Heading */}
					<h1 className="text-2xl sm:text-3xl font-bold text-blue-700 text-center">Hospital Management System</h1>

					{/* Role Toggle */}
					<div className="w-full flex justify-center mb-2">
						<div className="flex bg-blue-50 rounded-full p-1 gap-1 shadow-inner">
							{roles.map((r) => (
								<button
									key={r.key}
									type="button"
									className={`transition-all px-5 py-2 rounded-full font-medium text-sm focus:outline-none focus:ring-2 focus:ring-blue-300 ${
										role === r.key
											? "bg-linear-to-r from-blue-400 to-blue-600 text-white shadow-lg scale-105"
											: "text-blue-700 hover:bg-blue-100"
									}`}
									onClick={() => setRole(r.key)}
									aria-pressed={role === r.key}
								>
									{r.label}
								</button>
							))}
						</div>
					</div>
					<p className="text-xs text-blue-400 font-semibold mb-2 text-center">
						{roles.find((r) => r.key === role)?.subtitle}
					</p>

					{/* Formik Form */}
					<Formik
						initialValues={initialValues}
						validationSchema={validationSchema}
						 onSubmit={(values) => {
							 if (role === "admin") {
								 adminLogin(values.email, values.password);
							 } else {
								 doctorLogin(values.email, values.password);
							 }
						 }}
					>
						{({ values, errors, touched, handleChange, handleBlur }) => (
							<Form className="w-full flex flex-col gap-5">
								{/* Email Input */}
								<div className="relative">
									<label
										htmlFor="email"
										className=" text-blue-400 mb-1 text-sm pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm bg-white/80 px-1"
									>
										Email Address
									</label>
									<Field
										type="email"
										name="email"
										id="email"
										className={`peer w-full px-4 py-3 rounded-xl border border-blue-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-300 text-blue-900 placeholder-transparent transition-all ${errors.email && touched.email ? 'border-red-400' : ''}`}
										placeholder="Email Address"
										autoComplete="email"
										aria-label="Email Address"
									/>
									<ErrorMessage name="email">
										{msg => <div className="absolute left-12 -bottom-5 text-xs text-red-500">{msg}</div>}
									</ErrorMessage>
								</div>

								{/* Password Input */}
								<div className="relative">
									<label
										htmlFor="password"
										className="text-blue-400 text-sm pointer-events-none transition-all peer-placeholder-shown:top-4 peer-placeholder-shown:text-base peer-focus:top-2.5 peer-focus:text-sm bg-white/80 px-1"
									>
										Password
									</label>
									<Field
										type={showPassword ? "text" : "password"}
										name="password"
										id="password"
										className={`peer w-full px-4 py-3 rounded-xl border border-blue-200 bg-white/90 focus:outline-none focus:ring-2 focus:ring-blue-300 text-blue-900 placeholder-transparent transition-all ${errors.password && touched.password ? 'border-red-400' : ''}`}
										placeholder="Password"
										autoComplete="current-password"
										aria-label="Password"
									/>
								
									{/* Show/Hide Password Toggle */}
									<button
										type="button"
										tabIndex={-1}
										className="absolute right-4 top-10 text-blue-400 hover:text-blue-600 transition-colors"
										onClick={() => setShowPassword((v) => !v)}
										aria-label={showPassword ? "Hide password" : "Show password"}
									>
										{showPassword ? (
											// <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M3 12s3.5-7 9-7 9 7 9 7-3.5 7-9 7-9-7-9-7zm9 3a3 3 0 1 1 0-6 3 3 0 0 1 0 6z"/></svg>
											<FaEye />
										) : (
											<FaEyeSlash />
											// <svg width="20" height="20" fill="none" viewBox="0 0 24 24"><path stroke="currentColor" strokeWidth="2" d="M17.94 17.94A9.98 9.98 0 0 1 12 19c-5.5 0-9-7-9-7a17.6 17.6 0 0 1 3.07-4.28M9.88 9.88A3 3 0 0 1 14.12 14.12M3 3l18 18"/></svg>
										)}
									</button>
									<ErrorMessage name="password">
										{msg => <div className="absolute left-12 -bottom-5 text-xs text-red-500">{msg}</div>}
									</ErrorMessage>
								</div>

								{/* Login Button */}
								 <button
									 type="submit"
									 className="w-full py-3 rounded-xl bg-linear-to-r from-blue-500 to-blue-700 text-white font-bold text-lg shadow-md hover:scale-105 transition-transform duration-150 focus:outline-none focus:ring-2 focus:ring-blue-300"
									 disabled={adminLoading || doctorLoading}
								 >
									 {adminLoading || doctorLoading ? "Logging in..." : "Login"}
								 </button>
								
							</Form>
						)}
					</Formik>

					{/* Footer */}
					<div className="pt-4 text-xs text-blue-300 text-center">
						Powered by Hospital Management System
					</div>
				</div>
			</div>
		</div>
	);
}
