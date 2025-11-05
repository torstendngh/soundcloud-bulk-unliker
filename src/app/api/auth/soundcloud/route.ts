import { NextResponse } from "next/server";
import { randomString, codeChallengeS256 } from "@/lib/pkce";
import { buildAuthUrl, setAuthCookies } from "@/lib/soundcloud";

export async function GET() {
    const state = randomString(16);
    const codeVerifier = randomString(64);
    const codeChallenge = codeChallengeS256(codeVerifier);

    const authUrl = buildAuthUrl(
        process.env.SOUNDCLOUD_CLIENT_ID!,
        process.env.SOUNDCLOUD_REDIRECT_URI!,
        codeChallenge,
        state
    );

    const response = NextResponse.redirect(authUrl);
    setAuthCookies(response, state, codeVerifier);

    return response;
}