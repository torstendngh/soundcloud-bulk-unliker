import { NextResponse, type NextRequest } from "next/server";
import {
    exchangeCodeForToken,
    clearAuthCookies,
    setTokenCookies,
} from "@/lib/soundcloud";

export async function GET(request: NextRequest) {
    const { searchParams } = new URL(request.url);
    const code = searchParams.get("code");
    const state = searchParams.get("state");

    const expectedState = request.cookies.get("sc_oauth_state")?.value;
    const codeVerifier = request.cookies.get("sc_code_verifier")?.value;

    if (!code || !state || state !== expectedState || !codeVerifier) {
        return new NextResponse("Invalid OAuth state or missing params", { status: 400 });
    }

    try {
        const token = await exchangeCodeForToken(code, codeVerifier);
        const response = NextResponse.redirect(new URL("/", request.url));
        clearAuthCookies(response);
        setTokenCookies(response, token);
        return response;
    } catch (error) {
        console.error("Token exchange error:", error);
        const message = error instanceof Error ? error.message : "Token exchange failed";
        return new NextResponse(message, { status: 400 });
    }
}