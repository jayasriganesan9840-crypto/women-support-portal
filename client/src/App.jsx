
import React from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import { AuthProvider } from "./context/AuthContext";

import Header from "./components/Header";
import Navbar from "./components/Navbar";
import ProtectedRoute from "./components/ProtectedRoute";

import Home from "./pages/Home";
import Resources from "./pages/Resources";
import ResourceDetails from "./pages/ResourceDetails";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import AddResource from "./pages/AddResource";
import EditResource from "./pages/EditResource";

import "./App.css";

const App = () => {
    return (
        <BrowserRouter>

            <AuthProvider>

                <Header />
                <Navbar />

                <main className="main-content">

                    <Routes>

                        <Route path="/" element={<Home />} />

                        <Route path="/resources" element={<Resources />} />

                        <Route
                            path="/resources/:id"
                            element={<ResourceDetails />}
                        />

                        <Route
                            path="/admin-login"
                            element={<AdminLogin />}
                        />

                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <AdminDashboard />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/add-resource"
                            element={
                                <ProtectedRoute>
                                    <AddResource />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="/edit-resource/:id"
                            element={
                                <ProtectedRoute>
                                    <EditResource />
                                </ProtectedRoute>
                            }
                        />

                        <Route
                            path="*"
                            element={
                                <div className="not-found">
                                    <h1>404 - Page Not Found</h1>
                                    <p>The page you are looking for does not exist.</p>
                                </div>
                            }
                        />

                    </Routes>

                </main>

            </AuthProvider>

        </BrowserRouter>
    );
};

export default App;
