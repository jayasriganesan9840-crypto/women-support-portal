
import React from "react";
import { Link } from "react-router-dom";
import { Eye, Pencil, Trash2 } from "lucide-react";

const ResourceCard = ({ resource, onDelete, isAdmin }) => {
    return (
        <div className="resource-card">

            <span className="resource-category">
                {resource.category}
            </span>

            <h3>{resource.title}</h3>

            <p>
                {resource.description.length > 120
                    ? resource.description.substring(0, 120) + "..."
                    : resource.description}
            </p>

            <div className="resource-actions">

                <Link to={`/resources/${resource._id}`}>
                    <Eye size={17} />
                    View
                </Link>

                {isAdmin && (
                    <>
                        <Link to={`/edit-resource/${resource._id}`}>
                            <Pencil size={17} />
                            Edit
                        </Link>

                        <button onClick={() => onDelete(resource._id)}>
                            <Trash2 size={17} />
                            Delete
                        </button>
                    </>
                )}

            </div>
        </div>
    );
};

export default ResourceCard;
