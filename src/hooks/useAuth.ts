import { useState, useEffect, useCallback } from "react";
import type { SoundCloudUser } from "@/lib/types";

export function useAuth() {
    const [user, setUser] = useState<SoundCloudUser | null>(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    const checkAuth = useCallback(async () => {
        setIsAuthLoading(true);
        try {
            const response = await fetch("/api/soundcloud/me");
            if (!response.ok) throw new Error("Auth check failed");
            const data = await response.json();
            setIsAuthenticated(data.authenticated);
            setUser(data.user || null);
        } catch (error) {
            console.error("Auth check failed:", error);
            setIsAuthenticated(false);
            setUser(null);
        } finally {
            setIsAuthLoading(false);
        }
    }, []);

    const logout = useCallback(async () => {
        await fetch("/api/auth/logout", { method: "POST" });
        setIsAuthenticated(false);
        setUser(null);
    }, []);

    useEffect(() => {
        checkAuth();
    }, [checkAuth]);

    return { user, isAuthenticated, isAuthLoading, logout };
}