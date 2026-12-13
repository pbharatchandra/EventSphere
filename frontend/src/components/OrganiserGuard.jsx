
import { useEffect, useState } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../api/api";

function OrganiserGuard() {
    const { isAuthenticated } = useAuth();
    const [status, setStatus] = useState("loading");

    useEffect(() => {
        if (!isAuthenticated) {
            setStatus("unauthenticated");
            return;
        }

        let cancelled = false;

        async function checkAccess() {
            try {
                const response = await api.get("/users/profile/");

                if (!cancelled) {
                    setStatus(
                        response.data.role === "ORGANISER"
                            ? "allowed"
                            : "denied"
                    );
                }
            } catch {
                if (!cancelled) setStatus("denied");
            }
        }

        checkAccess();

        return () => {
            cancelled = true;
        };
    }, [isAuthenticated]);

    if (status === "loading") {
        return <div className="organiser-loading">Checking organiser access...</div>;
    }

    if (status === "unauthenticated") {
        return <Navigate to="/login" replace />;
    }

    if (status === "denied") {
        return <Navigate to="/organiser/apply" replace />;
    }

    return <Outlet />;
}

export default OrganiserGuard;
