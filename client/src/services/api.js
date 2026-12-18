
const API_URL = "http://localhost:5000/api";

// Store JWT token in memory
let authToken = null;

// Set JWT token
export const setApiToken = (token) => {
    authToken = token;
};

// Common API request function
const apiRequest = async (endpoint, options = {}) => {

    const headers = {
        "Content-Type": "application/json",
        ...options.headers
    };

    // Attach JWT token to Authorization header
    if (authToken) {
        headers.Authorization = `Bearer ${authToken}`;
    }

    const response = await fetch(`${API_URL}${endpoint}`, {
        ...options,
        headers
    });

    const data = await response.json();

    if (!response.ok) {
        throw new Error(data.message || "Something went wrong");
    }

    return data;
};


// ADMIN LOGIN
export const adminLogin = async (email, password) => {

    return await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({ email, password })
    });
};


// GET ALL RESOURCES / FILTER BY CATEGORY
export const getResources = async (category = "") => {

    let endpoint = "/resources";

    if (category && category !== "All") {
        endpoint += `?category=${encodeURIComponent(category)}`;
    }

    return await apiRequest(endpoint);
};


// GET SINGLE RESOURCE
export const getResourceById = async (id) => {

    return await apiRequest(`/resources/${id}`);
};


// ADD RESOURCE
export const addResource = async (resourceData) => {

    return await apiRequest("/resources", {
        method: "POST",
        body: JSON.stringify(resourceData)
    });
};


// UPDATE RESOURCE
export const updateResource = async (id, resourceData) => {

    return await apiRequest(`/resources/${id}`, {
        method: "PUT",
        body: JSON.stringify(resourceData)
    });
};


// DELETE RESOURCE
export const deleteResource = async (id) => {

    return await apiRequest(`/resources/${id}`, {
        method: "DELETE"
    });
};
