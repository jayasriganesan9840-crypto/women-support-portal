
import React from "react";
import ResourceCard from "./ResourceCard";

const ResourceList = ({ resources, onDelete, isAdmin }) => {

    if (resources.length === 0) {
        return (
            <div className="no-resources">
                <h3>No Resources Found</h3>
                <p>Try searching with a different keyword or category.</p>
            </div>
        );
    }

    return (
        <div className="resource-list">
            {resources.map((resource) => (
                <ResourceCard
                    key={resource._id}
                    resource={resource}
                    onDelete={onDelete}
                    isAdmin={isAdmin}
                />
            ))}
        </div>
    );
};

export default ResourceList;
