import { Routes, Route } from "react-router-dom";


// =====================================
// PAGES PUBLIQUES
// =====================================

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";


// =====================================
// PAGES UTILISATEUR
// =====================================

import Dashboard from "./pages/Dashboard";
import Profile from "./pages/Profile";
import LostDocument from "./pages/LostDocument";
import FoundDocument from "./pages/FoundDocument";
import SearchDocument from "./pages/SearchDocument";
import Recovery from "./pages/Recovery";
import RecoveryRequest from "./pages/RecoveryRequest";
import Notifications from "./pages/Notifications";
import UserMatches from "./pages/UserMatches";


// =====================================
// PAGES ADMINISTRATEUR
// =====================================

import AdminDashboard from "./pages/AdminDashboard";
import Users from "./pages/Users";
import Matches from "./pages/Matches";
import HandoverPoints from "./pages/HandoverPoints";
import Reports from "./pages/Reports";
import Settings from "./pages/Settings";
import ValidateRecovery from "./pages/ValidateRecovery";


// =====================================
// LAYOUTS
// =====================================

import MainLayout from "./layouts/MainLayout";
import AdminLayout from "./layouts/AdminLayout";
import Layout from "./components/Layout";


// =====================================
// PROTECTION
// =====================================

import PrivateRoute from "./components/PrivateRoute";
import AdminRoutes from "./components/AdminRoutes";


function App() {

    return (

        <Routes>


            {/* =====================================
                PAGES PUBLIQUES
            ===================================== */}

            <Route element={<MainLayout />}>

                <Route
                    path="/"
                    element={<Home />}
                />

                <Route
                    path="/register"
                    element={<Register />}
                />

            </Route>


            {/* =====================================
                CONNEXION
                Pas de Navbar / Footer
            ===================================== */}

            <Route
                path="/login"
                element={<Login />}
            />


            {/* =====================================
                ESPACE UTILISATEUR
            ===================================== */}

            <Route element={<PrivateRoute />}>

                <Route element={<Layout />}>

                    <Route
                        path="/dashboard"
                        element={<Dashboard />}
                    />

                    <Route
                        path="/matches"
                        element={<UserMatches />}
                    />

                    <Route
                        path="/profile"
                        element={<Profile />}
                    />

                    <Route
                        path="/lost-document"
                        element={<LostDocument />}
                    />

                    <Route
                        path="/found-document"
                        element={<FoundDocument />}
                    />

                    <Route
                        path="/search-document"
                        element={<SearchDocument />}
                    />

                    <Route
                        path="/validate-recovery"
                        element={<ValidateRecovery />}
                    />

                    <Route
                        path="/recovery"
                        element={<Recovery />}
                    />

                    <Route
                        path="/recovery-request/:id"
                        element={<RecoveryRequest />}
                    />

                    <Route
                        path="/notifications"
                        element={<Notifications />}
                    />

                </Route>

            </Route>


            {/* =====================================
                ESPACE ADMINISTRATEUR
            ===================================== */}

            <Route element={<AdminRoutes />}>

                <Route element={<AdminLayout />}>

                    <Route
                        path="/admin"
                        element={<AdminDashboard />}
                    />

                    <Route
                        path="/admin/users"
                        element={<Users />}
                    />

                    <Route
                        path="/admin/matches"
                        element={<Matches />}
                    />

                    <Route
                        path="/admin/handover-points"
                        element={<HandoverPoints />}
                    />

                    <Route
                        path="/admin/reports"
                        element={<Reports />}
                    />

                    <Route
                        path="/admin/settings"
                        element={<Settings />}
                    />

                </Route>

            </Route>


            {/* =====================================
                ROUTE INCONNUE
            ===================================== */}

            <Route
                path="*"
                element={
                    <h1>
                        Page introuvable
                    </h1>
                }
            />

        </Routes>

    );

}


export default App;