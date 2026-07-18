// src/components/EmployeeDashboard.jsx
import React, { useState, useEffect } from 'react';

export default function EmployeeDashboard() {
    const [employees, setEmployees] = useState([]);
    const [form, setForm] = useState({ empId: '', name: '', email: '', department: '', designation: '' });
    const [serverAlert, setServerAlert] = useState({ message: '', isSuccess: true });

    const API_URL = 'http://localhost:5000/api/employees';

    // Fetch Database Records
    const fetchEmployees = async () => {
        try {
            const res = await fetch(API_URL);
            const resData = await res.json();
            if (resData.success) {
                setEmployees(resData.data);
            }
        } catch (err) {
            console.error("Error loading employees:", err);
        }
    };

    useEffect(() => { fetchEmployees(); }, []);

    // Form Submission Handler
    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            const res = await fetch(API_URL, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(form)
            });
            const resData = await res.json();

            // Display the exact architectural custom message returned from your Node API
            setServerAlert({ message: resData.message, isSuccess: resData.success });

            if (resData.success) {
                setForm({ empId: '', name: '', email: '', department: '', designation: '' });
                fetchEmployees(); // Refresh view
            }
        } catch (err) {
            setServerAlert({ message: "Network connection breakdown.", isSuccess: false });
        }
    };

    // Offboarding (Delete) Handler
    const handleDelete = async (id) => {
        try {
            const res = await fetch(`${API_URL}/${id}`, { method: 'DELETE' });
            const resData = await res.json();
            
            setServerAlert({ message: resData.message, isSuccess: resData.success });
            if (resData.success) fetchEmployees();
        } catch (err) {
            setServerAlert({ message: "Error contacting system server.", isSuccess: false });
        }
    };

    // Calculate metrics
    const totalEmployees = employees.length;
    const uniqueDepartments = new Set(employees.map(emp => emp.department?.trim().toLowerCase()).filter(Boolean)).size;
    const uniqueDesignations = new Set(employees.map(emp => emp.designation?.trim().toLowerCase()).filter(Boolean)).size;

    return (
        <div className="app-container">
            {/* Header section */}
            <header className="app-header">
                <h1 className="app-title">Enterprise Directory</h1>
                <p className="app-subtitle">Employee Onboarding & Active Directory Records</p>
            </header>

            {/* Statistics Row */}
            <section className="stats-grid">
                <div className="stat-card">
                    <span className="stat-label">Total Onboarded</span>
                    <span className="stat-value">{totalEmployees}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Active Departments</span>
                    <span className="stat-value">{uniqueDepartments}</span>
                </div>
                <div className="stat-card">
                    <span className="stat-label">Designations</span>
                    <span className="stat-value">{uniqueDesignations}</span>
                </div>
            </section>

            {/* Banner rendering the custom architecture message */}
            {serverAlert.message && (
                <div className={`alert-banner ${serverAlert.isSuccess ? 'alert-success' : 'alert-error'}`}>
                    <strong>System Log:</strong> {serverAlert.message}
                </div>
            )}

            {/* Main Section Grid */}
            <div className="dashboard-layout">
                {/* Onboarding Form Card */}
                <div className="glass-card">
                    <h2 className="card-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"></path>
                            <circle cx="9" cy="7" r="4"></circle>
                            <line x1="19" y1="8" x2="19" y2="14"></line>
                            <line x1="22" y1="11" x2="16" y2="11"></line>
                        </svg>
                        Onboard Talent
                    </h2>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <input 
                                type="text" 
                                className="form-input"
                                placeholder="Employee ID (e.g., EMP101)" 
                                value={form.empId} 
                                onChange={e => setForm({...form, empId: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="text" 
                                className="form-input"
                                placeholder="Full Name" 
                                value={form.name} 
                                onChange={e => setForm({...form, name: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="email" 
                                className="form-input"
                                placeholder="Corporate Email Address" 
                                value={form.email} 
                                onChange={e => setForm({...form, email: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="text" 
                                className="form-input"
                                placeholder="Department" 
                                value={form.department} 
                                onChange={e => setForm({...form, department: e.target.value})} 
                                required 
                            />
                        </div>
                        <div className="form-group">
                            <input 
                                type="text" 
                                className="form-input"
                                placeholder="Designation Role" 
                                value={form.designation} 
                                onChange={e => setForm({...form, designation: e.target.value})} 
                                required 
                            />
                        </div>
                        <button type="submit" className="btn-primary">Onboard Employee</button>
                    </form>
                </div>

                {/* Records Inventory List */}
                <div className="glass-card">
                    <h2 className="card-title">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                            <rect x="3" y="4" width="18" height="18" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                        Active Directory Records
                    </h2>
                    <div className="table-container">
                        <table className="custom-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>Employee</th>
                                    <th>Department</th>
                                    <th>Role</th>
                                    <th>Action</th>
                                </tr>
                            </thead>
                            <tbody>
                                {employees.length === 0 ? (
                                    <tr>
                                        <td colSpan="5" style={{ textAlign: 'center', color: 'var(--text-secondary)' }}>
                                            No active employee files found.
                                        </td>
                                    </tr>
                                ) : (
                                    employees.map(emp => (
                                        <tr key={emp._id}>
                                            <td>
                                                <span className="emp-id-text">{emp.empId}</span>
                                            </td>
                                            <td>
                                                <div className="emp-name">{emp.name}</div>
                                                <div className="emp-email">{emp.email}</div>
                                            </td>
                                            <td>
                                                <span className="badge badge-dept">{emp.department}</span>
                                            </td>
                                            <td>
                                                <span className="badge badge-role">{emp.designation}</span>
                                            </td>
                                            <td>
                                                <button 
                                                    onClick={() => handleDelete(emp._id)} 
                                                    className="btn-delete"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
}