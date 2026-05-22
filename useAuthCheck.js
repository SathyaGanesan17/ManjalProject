import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../api/axiosConfig";

const useAuthCheck = () => {
    const navigate = useNavigate();

    useEffect(() => {
        const validateSession = async () => {
            const token = localStorage.getItem("token");
            const sessionId = localStorage.getItem("session_id");

            if (!token || !sessionId) {
                localStorage.clear();
                navigate("/login");
                return;
            }

            try {
                // 🔥 This will fail if session_id is invalid
                await api.get("/api/get-profile");
            } catch (error) {
                localStorage.clear();
                navigate("/login");
            }
        };

        validateSession();
    }, [navigate]);
};

export default useAuthCheck;
