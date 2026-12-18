
import React, { useState, useEffect, useContext } from "react";
import { Link } from "react-router-dom";
import { Plus } from "lucide-react";

import SearchBar from "../components/SearchBar";
import CategoryFilter from "../components/CategoryFilter";
import ResourceList from "../components/ResourceList";

import { getResources, deleteResource } from "../services/api";
import { AuthContext } from "../context/AuthContext";

const Resources = () => {

    const [resources, setResources] = useState([]);
    const [searchTerm, setSearchTerm] = useState("");
    const [selectedCategory, setSelectedCategory] = useState("All");
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const { isAuthenticated } = useContext(AuthContext);

    // Fetch resources
    const fetchResources = async () => {
        try {
            setLoading(true);
            setError("");

            const data = await getResources(selectedCategory);
            setResources(data.resources || []);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchResources();
    }, [selectedCategory]);

    // Search resources
    const filteredResources = resources.filter((resource) => {
        const keyword = searchTerm.toLowerCase();

        return (
            resource.title.toLowerCase().includes(keyword) ||
            resource.description.toLowerCase().includes(keyword)
        );
    });

    // Delete resource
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

    return (
        <div className="resources-page">

            <div className="resources-heading">
                <div>
                    <h1>Explore Resources</h1>
                    <p>
                        Find information, guidance and support in one place.
                    </p>
                </div>

                <Link to="/add-resource" className="add-resource-button">
                    <Plus size={18} />
                    Add Resource
                </Link>
            </div>

            <div className="resource-controls">

                <SearchBar
                    searchTerm={searchTerm}
                    setSearchTerm={setSearchTerm}
                />

                <CategoryFilter
                    selectedCategory={selectedCategory}
                    setSelectedCategory={setSelectedCategory}
                />

            </div>

            {loading ? (
                <p>Loading resources...</p>
            ) : error ? (
                <p className="error-message">{error}</p>
            ) : (
                <ResourceList
                    resources={filteredResources}
                    onDelete={handleDelete}
                    isAdmin={isAuthenticated}
                />
            )}

        </div>
    );
};

export default Resources;
