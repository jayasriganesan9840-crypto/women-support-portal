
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

    // HANDLE INPUT CHANGES
    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData({
            ...formData,
            [name]: value
        });

        setError("");
    };

    // FORM VALIDATION
    const validateForm = () => {

        const title = formData.title.trim();
        const description = formData.description.trim();
        const contactNumber = formData.contactNumber.trim();
        const websiteLink = formData.websiteLink.trim();

        if (!title) {
            return "Please enter the resource title.";
        }

        if (!formData.category) {
            return "Please select a category.";
        }

        if (description.length < 20) {
            return "Description must contain at least 20 characters.";
        }

        if (description.length > 500) {
            return "Description cannot exceed 500 characters.";
        }

        if (
            contactNumber !== "" &&
            !/^[6-9]\d{9}$/.test(contactNumber)
        ) {
            return "Please enter a valid 10-digit contact number.";
        }

        if (websiteLink !== "") {
            try {
                const url = new URL(websiteLink);

                if (
                    !["http:", "https:"].includes(url.protocol) ||
                    !url.hostname.includes(".")
                ) {
                    return "Please enter a valid website URL.";
                }

            } catch {
                return "Please enter a valid website URL.";
            }
        }

        return "";
    };

    // FORM SUBMISSION
    const handleSubmit = async (e) => {
        e.preventDefault();

        // CHECK VALIDATION BEFORE API CALL
        const validationError = validateForm();

        if (validationError) {
            setError(validationError);
            return;
        }

        try {
            setLoading(true);
            setError("");

            await addResource({
                ...formData,
                title: formData.title.trim(),
                description: formData.description.trim(),
                contactNumber: formData.contactNumber.trim(),
                websiteLink: formData.websiteLink.trim()
            });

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

                <form onSubmit={handleSubmit} noValidate>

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
                        rows={5}
                        required
                    />

                    <small>
                        {formData.description.length} / 500 characters
                    </small>

                    <label>Contact Number</label>
                    <input
                        type="text"
                        name="contactNumber"
                        placeholder="Enter 10-digit contact number"
                        value={formData.contactNumber}
                        onChange={handleChange}
                    />

                    <label>Website Link</label>
                    <input
                        type="text"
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
                        <p className="error-message">
                            {error}
                        </p>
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
