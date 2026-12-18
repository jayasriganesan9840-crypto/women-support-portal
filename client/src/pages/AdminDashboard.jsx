
import React, { useEffect, useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Plus, Pencil, Trash2, LogOut } from "lucide-react";

import { getResources, deleteResource } from "../services/api";
import { AuthContext } from "../context/AuthContext";

const AdminDashboard = () => {

    const [resources, setResources] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { admin, logout } = useContext(AuthContext);
    const navigate = useNavigate();

    const fetchResources = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getResources();
            setResources(data.resources || []);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, []);

    const handleDelete = async (id) => {

        const confirmDelete = window.confirm(
            "Are you sure you want to delete this resource?"
        );

        if (!confirmDelete) return;

        try {
            await deleteResource(id);
            alert("Resource deleted successfully!");
            fetchResources();
        } catch (error) {
            alert(error.message);
        }
    };

    const handleLogout = () => {
        logout();
        navigate("/admin-login");
    };

    return (
        <div className="dashboard-page">

            <div className="dashboard-heading">
                <div>
                    <h1>Admin Dashboard</h1>
                    <p>Welcome, {admin?.name || "Admin"}!</p>
                </div>

                <button onClick={handleLogout} className="logout-button">
                    <LogOut size={18} />
                    Logout
                </button>
            </div>

            <div className="dashboard-summary">
                <h2>Total Resources: {resources.length}</h2>

                <Link to="/add-resource" className="add-resource-button">
                    <Plus size={18} />
                    Add New Resource
                </Link>
            </div>

            {loading ? (
                <p>Loading resources...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : resources.length === 0 ? (
                <p>No resources available. Add your first resource.</p>
            ) : (

                <div className="dashboard-table-wrapper">

                    <table className="dashboard-table">

                        <thead>
                            <tr>
                                <th>Title</th>
                                <th>Category</th>
                                <th>Status</th>
                                <th>Actions</th>
                            </tr>
                        </thead>

                        <tbody>
                            {resources.map((resource) => (
                                <tr key={resource._id}>

                                    <td>{resource.title}</td>

                                    <td>{resource.category}</td>

                                    <td>{resource.status}</td>

                                    <td className="dashboard-actions">

                                        <Link to={`/edit-resource/${resource._id}`}>
                                            <Pencil size={18} />
                                        </Link>

                                        <button
                                            onClick={() => handleDelete(resource._id)}
                                            title="Delete Resource"
                                        >
                                            <Trash2 size={18} />
                                        </button>

                                    </td>

                                </tr>
                            ))}
                        </tbody>

                    </table>

                </div>
            )}

        </div>
    );
};

export default AdminDashboard;
