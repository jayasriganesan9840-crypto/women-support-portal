
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, Phone, Globe, Calendar } from "lucide-react";

import { getResourceById } from "../services/api";

const ResourceDetails = () => {

    const { id } = useParams();

    const [resource, setResource] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        const fetchResource = async () => {
            try {
                const data = await getResourceById(id);
                setResource(data.resource);
            } catch (error) {
                setError(error.message);
            } finally {
                setLoading(false);
            }
        };

        fetchResource();

    }, [id]);

    if (loading) {
        return <p>Loading resource details...</p>;
    }

    if (error || !resource) {
        return (
            <div className="resource-details">
                <h2>Resource Not Found</h2>
                <p>{error || "This resource does not exist."}</p>
                <Link to="/resources">Back to Resources</Link>
            </div>
        );
    }

    return (
        <div className="resource-details">

            <Link to="/resources" className="back-link">
                <ArrowLeft size={18} />
                Back to Resources
            </Link>

            <div className="details-card">

                <span className="resource-category">
                    {resource.category}
                </span>

                <h1>{resource.title}</h1>

                <p className="details-description">
                    {resource.description}
                </p>

                <div className="details-information">

                    {resource.contactNumber && (
                        <p>
                            <Phone size={18} />
                            <strong>Contact:</strong>
                            {resource.contactNumber}
                        </p>
                    )}

                    {resource.websiteLink && (
                        <p>
                            <Globe size={18} />
                            <strong>Website:</strong>
                            <a
                                href={resource.websiteLink}
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Visit Website
                            </a>
                        </p>
                    )}

                    <p>
                        <Calendar size={18} />
                        <strong>Date Added:</strong>
                        {new Date(resource.dateAdded).toLocaleDateString()}
                    </p>

                </div>

            </div>

        </div>
    );
};

export default ResourceDetails;
