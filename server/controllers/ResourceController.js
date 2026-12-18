
const Resource = require("../models/Resource");

// GET ALL RESOURCES / FILTER BY CATEGORY
const getAllResources = async (req, res, next) => {
    try {
        const { category } = req.query;

        let filter = {};

        if (category) {
            filter.category = category;
        }

        const resources = await Resource.find(filter);

        res.status(200).json({
            success: true,
            count: resources.length,
            resources
        });

    } catch (error) {
        next(error);
    }
};


// GET SINGLE RESOURCE
const getResourceById = async (req, res, next) => {
    try {
        const resource = await Resource.findById(req.params.id);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            resource
        });

    } catch (error) {
        next(error);
    }
};


// ADD NEW RESOURCE
const addResource = async (req, res, next) => {
    try {
        const {
            title,
            category,
            description,
            contactNumber,
            websiteLink,
            status
        } = req.body;

        if (!title || !category || !description) {
            return res.status(400).json({
                success: false,
                message: "Title, category and description are required"
            });
        }

        const resource = await Resource.create({
            title,
            category,
            description,
            contactNumber,
            websiteLink,
            status
        });

        res.status(201).json({
            success: true,
            message: "Resource added successfully",
            resource
        });

    } catch (error) {
        next(error);
    }
};


// UPDATE RESOURCE
const updateResource = async (req, res, next) => {
    try {
        const allowedFields = [
            "title",
            "category",
            "description",
            "contactNumber",
            "websiteLink",
            "status"
        ];

        const updateData = {};

        allowedFields.forEach((field) => {
            if (req.body[field] !== undefined) {
                updateData[field] = req.body[field];
            }
        });

        const resource = await Resource.findByIdAndUpdate(
            req.params.id,
            updateData,
            {
                new: true,
                runValidators: true
            }
        );

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource updated successfully",
            resource
        });

    } catch (error) {
        next(error);
    }
};


// DELETE RESOURCE
const deleteResource = async (req, res, next) => {
    try {
        const resource = await Resource.findByIdAndDelete(req.params.id);

        if (!resource) {
            return res.status(404).json({
                success: false,
                message: "Resource not found"
            });
        }

        res.status(200).json({
            success: true,
            message: "Resource deleted successfully"
        });

    } catch (error) {
        next(error);
    }
};


// EXPORT CONTROLLERS
module.exports = {
    getAllResources,
    getResourceById,
    addResource,
    updateResource,
    deleteResource
};
