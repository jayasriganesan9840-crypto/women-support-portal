
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import { addResource } from "../services/api";

const AddResource = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        description: "",
        contactNumber: "",
        websiteLink: "",
        status: "Active"
    });

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setLoading(true);
            setError("");

            await addResource(formData);

            alert("Resource added successfully!");
            navigate("/dashboard");

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="resource-form-page">

            <Link to="/dashboard" className="back-link">
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div className="resource-form-card">

                <h1>Add New Resource</h1>
                <p>Enter the details of the resource below.</p>

                <form onSubmit={handleSubmit}>

                    <label>Resource Title *</label>
                    <input
                        type="text"
                        name="title"
                        placeholder="Enter resource title"
                        value={formData.title}
                        onChange={handleChange}
                        required
                    />

                    <label>Category *</label>
                    <select
                        name="category"
                        value={formData.category}
                        onChange={handleChange}
                        required
                    >
                        <option value="">Select Category</option>
                        <option value="Women's Rights">Women's Rights</option>
                        <option value="Government Schemes">Government Schemes</option>
                        <option value="Helplines">Helplines</option>
                        <option value="Support Organizations">Support Organizations</option>
                    </select>

                    <label>Description *</label>
                    <textarea
                        name="description"
                        placeholder="Enter at least 20 characters"
                        value={formData.description}
                        onChange={handleChange}
                        minLength={20}
                        rows={5}
                        required
                    />

                    <label>Contact Number</label>
                    <input
                        type="text"
                        name="contactNumber"
                        placeholder="Enter contact number"
                        value={formData.contactNumber}
                        onChange={handleChange}
                    />

                    <label>Website Link</label>
                    <input
                        type="url"
                        name="websiteLink"
                        placeholder="https://example.com"
                        value={formData.websiteLink}
                        onChange={handleChange}
                    />

                    <label>Status</label>
                    <select
                        name="status"
                        value={formData.status}
                        onChange={handleChange}
                    >
                        <option value="Active">Active</option>
                        <option value="Inactive">Inactive</option>
                        <option value="Pending">Pending</option>
                    </select>

                    {error && (
                        <p className="error-message">{error}</p>
                    )}

                    <button type="submit" disabled={loading}>
                        <Save size={18} />
                        {loading ? "Saving..." : "Save Resource"}
                    </button>

                </form>

            </div>

        </div>
    );
};

export default AddResource;
