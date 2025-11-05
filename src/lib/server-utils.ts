import { type NextRequest, NextResponse } from "next/server";
import { setTokenCookies } from "./soundcloud";

/**
 * A server-side fetch helper for API routes that automatically handles token refreshing.
 */
export async function authorizedFetch(
    url: string,
    request: NextRequest,
    options: RequestInit & { useOAuthPrefix?: boolean } = {}
) {
    let accessToken = request.cookies.get("sc_access_token")?.value;
    const refreshToken = request.cookies.get("sc_refresh_token")?.value;
    const { useOAuthPrefix = true, ...fetchOptions } = options;

    if (!accessToken) {
        throw new Error("Not authenticated");
    }

    const performFetch = (token: string) => {
        const headers = new Headers(fetchOptions.headers);
        headers.set("Authorization", `${useOAuthPrefix ? "OAuth" : "Bearer"} ${token}`);
        headers.set("Accept", "application/json");
        return fetch(url, { ...fetchOptions, headers });
    };

    let response = await performFetch(accessToken);

    if (response.status === 401 && refreshToken) {
        console.log("Token expired, attempting refresh...");
        const refreshUrl = new URL("/api/auth/refresh", request.url);
        const refreshResponse = await fetch(refreshUrl.toString(), {
            method: "POST",
            headers: { cookie: request.headers.get("cookie") || "" },
        });

        if (refreshResponse.ok) {
            const newTokenData = await refreshResponse.json();
            accessToken = newTokenData.access_token;

            // Re-attempt the original fetch with the new token
            response = await performFetch(accessToken);

            // Create a temporary response to set the new cookies for the client
            const tempRes = NextResponse.next();
            setTokenCookies(tempRes, newTokenData);

            // Manually copy cookie headers to the final response
            tempRes.headers.forEach((value, key) => {
                if (key.toLowerCase() === 'set-cookie') {
                    response.headers.append(key, value);
                }
            });
        }
    }

    return response;
}