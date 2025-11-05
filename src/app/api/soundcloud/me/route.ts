import { NextResponse, type NextRequest } from "next/server";
import { SOUNDCLOUD_API_URL } from "@/lib/soundcloud";
import { authorizedFetch } from "@/lib/server-utils"; // We'll create this helper

export async function GET(request: NextRequest) {
    try {
        const response = await authorizedFetch(`${SOUNDCLOUD_API_URL}/me`, request, { useOAuthPrefix: false });
        if (!response.ok) {
            return NextResponse.json({ authenticated: false, user: null });
        }
        const user = await response.json();
        return NextResponse.json({ authenticated: true, user });
    } catch (error) {
        console.error("[API /me] Error:", error);
        return NextResponse.json({ authenticated: false, user: null });
    }
}