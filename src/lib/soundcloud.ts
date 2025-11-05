import type { SoundCloudToken } from "@/lib/types";
import type { NextResponse } from "next/server";

export const SOUNDCLOUD_AUTH_URL = "https://secure.soundcloud.com/authorize";
export const SOUNDCLOUD_TOKEN_URL = "https://secure.soundcloud.com/oauth/token";
export const SOUNDCLOUD_API_URL = "https://api.soundcloud.com";

export function buildAuthUrl(
    clientId: string,
    redirectUri: string,
    codeChallenge: string,
    state: string
): string {
    const params = new URLSearchParams({
        client_id: clientId,
        redirect_uri: redirectUri,
        response_type: "code",
        code_challenge: codeChallenge,
        code_challenge_method: "S256",
        state,
    });
    return `${SOUNDCLOUD_AUTH_URL}?${params}`;
}

async function fetchToken(body: URLSearchParams): Promise<SoundCloudToken> {
    const response = await fetch(SOUNDCLOUD_TOKEN_URL, {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body,
    });

    if (!response.ok) {
        const error = await response.text();
        throw new Error(`Token fetch failed: ${error}`);
    }
    return response.json();
}

export function exchangeCodeForToken(
    code: string,
    codeVerifier: string
): Promise<SoundCloudToken> {
    const body = new URLSearchParams({
        grant_type: "authorization_code",
        client_id: process.env.SOUNDCLOUD_CLIENT_ID!,
        client_secret: process.env.SOUNDCLOUD_CLIENT_SECRET!,
        redirect_uri: process.env.SOUNDCLOUD_REDIRECT_URI!,
        code,
        code_verifier: codeVerifier,
    });
    return fetchToken(body);
}

export function refreshToken(refreshToken: string): Promise<SoundCloudToken> {
    const body = new URLSearchParams({
        grant_type: "refresh_token",
        client_id: process.env.SOUNDCLOUD_CLIENT_ID!,
        client_secret: process.env.SOUNDCLOUD_CLIENT_SECRET!,
        refresh_token: refreshToken,
    });
    return fetchToken(body);
}

export function setAuthCookies(
    response: NextResponse,
    state: string,
    codeVerifier: string
) {
    const commonOptions = {
        httpOnly: true,
        path: "/",
        sameSite: "lax" as const,
        secure: process.env.NODE_ENV === "production",
    };
    response.cookies.set("sc_oauth_state", state, commonOptions);
    response.cookies.set("sc_code_verifier", codeVerifier, commonOptions);
}

export function setTokenCookies(response: NextResponse, token: SoundCloudToken) {
    const commonOptions = {
        httpOnly: true,
        path: "/",
        sameSite: "lax" as const,
        secure: process.env.NODE_ENV === "production",
    };
    response.cookies.set("sc_access_token", token.access_token, {
        ...commonOptions,
        maxAge: token.expires_in ?? 3600,
    });
    if (token.refresh_token) {
        response.cookies.set("sc_refresh_token", token.refresh_token, commonOptions);
    }
}

export function clearAuthCookies(response: NextResponse) {
    const options = { path: "/", httpOnly: true, maxAge: 0 };
    response.cookies.set("sc_oauth_state", "", options);
    response.cookies.set("sc_code_verifier", "", options);
}