
import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { ArrowLeft, Save } from "lucide-react";

import { getResourceById, updateResource } from "../services/api";

const EditResource = () => {

    const { id } = useParams();
    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        title: "",
        category: "",
        description: "",
        contactNumber: "",
        websiteLink: "",
        status: "Active"
    });

    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    // Fetch existing resource details
    useEffect(() => {

        const fetchResource = async () => {
            try {
                const data = await getResourceById(id);
                const resource = data.resource;

                setFormData({
                    title: resource.title || "",
                    category: resource.category || "",
                    description: resource.description || "",
                    contactNumber: resource.contactNumber || "",
                    websiteLink: resource.websiteLink || "",
                    status: resource.status || "Active"
                });

            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchResource();

    }, [id]);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });
    };

    // Update resource
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {
            setSaving(true);
            setError("");

            await updateResource(id, formData);

            alert("Resource updated successfully!");
            navigate("/dashboard");

        } catch (error) {
            setError(error.message);
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return <p>Loading resource details...</p>;
    }

    return (
        <div className="resource-form-page">

            <Link to="/dashboard" className="back-link">
                <ArrowLeft size={18} />
                Back to Dashboard
            </Link>

            <div className="resource-form-card">

                <h1>Edit Resource</h1>
                <p>Update the resource information below.</p>

                {error && (
                    <p className="error-message">{error}</p>
                )}

                {!error && (
                    <form onSubmit={handleSubmit}>

                        <label>Resource Title *</label>
                        <input
                            type="text"
                            name="title"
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

                        <button type="submit" disabled={saving}>
                            <Save size={18} />
                            {saving ? "Updating..." : "Update Resource"}
                        </button>

                    </form>
                )}

            </div>

        </div>
    );
};

export default EditResource;
