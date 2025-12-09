import React, { useEffect, useState } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Paper from '@mui/material/Paper';
import Button from '@mui/material/Button';
import AddIcon from '@mui/icons-material/Add';
import VisibilityIcon from '@mui/icons-material/Visibility';
import DeleteIcon from '@mui/icons-material/Delete';
import useHospital from "../../hooks/hospital/useHospital";

// const initialHospitals = [
// 	{ name: "City Hospital", address: "123 Main St, Delhi", phone: "9876543210" },
// 	{ name: "Metro Hospital", address: "456 Park Ave, Mumbai", phone: "9123456780" },
// ];

const validationSchema = Yup.object({
	name: Yup.string().required("Hospital Name is required"),
	address: Yup.string().required("Address is required"),
	phone: Yup.string().required("Phone is required"),
});

export default function Hospitals() {
	// const [hospitals, setHospitals] = useState(initialHospitals);
	const { hospitals, loading, fetchAllHospital, addHospital } = useHospital();
	// Placeholder handlers for actions
	const handleView = (hosp) => {
		// Implement view logic (e.g., open modal or navigate)
		alert(`View hospital: ${hosp.name}`);
	};
	const handleDelete = (hosp) => {
		// Implement delete logic
		if(window.confirm(`Delete hospital: ${hosp.name}?`)){
			// Call delete function here
		}
	};
	const [modalOpen, setModalOpen] = useState(false);

    useEffect(() => {
        fetchAllHospital();
    }, []);

    const handleAddHospital = (values) => {
        addHospital(values);
        setModalOpen(false);
    };

	return (
		<div className="p-2 sm:p-6">
			<div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
				<h1 className="text-2xl font-bold text-blue-700">Hospitals</h1>
				<button
					className="bg-linear-to-r from-blue-500 to-blue-700 text-white px-4 sm:px-6 py-2 rounded-xl font-semibold shadow hover:scale-105 transition-transform text-sm sm:text-base"
					onClick={() => setModalOpen(true)}
				>
					<AddIcon className="mr-1" /> Add Hospital
				</button>
			</div>

			<TableContainer component={Paper} sx={{ borderRadius: 3, boxShadow: 3, background: 'rgba(255,255,255,0.8)', border: '1px solid #dbeafe', overflowX: 'auto' }}>
				<Table sx={{ minWidth: 600 }} size="small" aria-label="hospitals table">
					<TableHead>
						<TableRow sx={{ background: '#eff6ff' }}>
							<TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Name</TableCell>
							<TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Address</TableCell>
							<TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }}>Phone</TableCell>
							<TableCell sx={{ fontWeight: 'bold', color: '#1d4ed8' }} align="center">Actions</TableCell>
						</TableRow>
					</TableHead>
					<TableBody>
						{hospitals?.length === 0 ? (
							<TableRow>
								<TableCell colSpan={4} align="center" sx={{ color: '#60a5fa', py: 4 }}>
									No hospitals found.
								</TableCell>
							</TableRow>
						) : (
							hospitals?.map((hosp, idx) => (
								<TableRow key={idx} hover sx={{ borderColor: '#dbeafe' }}>
									<TableCell>{hosp.name}</TableCell>
									<TableCell>{hosp.address}</TableCell>
									<TableCell>{hosp.phone}</TableCell>
									<TableCell align="center">
										<Button size="small" onClick={() => handleView(hosp)} sx={{ minWidth: 0, color: '#2563eb', mr: 1 }} title="View">
											<VisibilityIcon />
										</Button>
										<Button size="small" onClick={() => handleDelete(hosp)} sx={{ minWidth: 0, color: '#ef4444' }} title="Delete">
											<DeleteIcon />
										</Button>
									</TableCell>
								</TableRow>
							))
						)}
					</TableBody>
				</Table>
			</TableContainer>

			{/* Modal for Add Hospital */}
			{modalOpen && (
				<div className="fixed inset-0 z-40 flex items-center justify-center bg-black/30 px-2">
					<div className="bg-white/90 rounded-2xl shadow-2xl p-4 sm:p-6 w-full max-w-md border border-blue-100 relative max-h-[95vh] overflow-y-auto">
						<button
							className="absolute top-2 right-2 sm:top-3 sm:right-3 text-blue-400 hover:text-blue-700 text-xl font-bold"
							onClick={() => setModalOpen(false)}
							aria-label="Close modal"
						>
							×
						</button>
						<h2 className="text-lg sm:text-xl font-bold text-blue-700 mb-4">Add Hospital</h2>
						<Formik
							initialValues={{ name: "", address: "", phone: "" }}
							validationSchema={validationSchema}
							onSubmit={(values) => {
								handleAddHospital(values);
							}}
						>
							{({ errors, touched }) => (
								<Form className="flex flex-col gap-4">
									<div>
										<label className="block text-blue-500 mb-1">Hospital Name</label>
										<Field name="name" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
										<ErrorMessage name="name" component="div" className="text-xs text-red-500 mt-1" />
									</div>
									<div>
										<label className="block text-blue-500 mb-1">Address</label>
										<Field name="address" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
										<ErrorMessage name="address" component="div" className="text-xs text-red-500 mt-1" />
									</div>
									<div>
										<label className="block text-blue-500 mb-1">Phone</label>
										<Field name="phone" className="w-full px-3 py-2 rounded-lg border border-blue-200 focus:ring-2 focus:ring-blue-300 outline-none text-sm" />
										<ErrorMessage name="phone" component="div" className="text-xs text-red-500 mt-1" />
									</div>
									<button
										type="submit"
										className="w-full py-2 rounded-xl bg-linear-to-r from-blue-500 to-blue-700 text-white font-bold shadow hover:scale-105 transition-transform text-sm"
									>
										Add Hospital
									</button>
								</Form>
							)}
						</Formik>
					</div>
				</div>
			)}
		</div>
	);
}
