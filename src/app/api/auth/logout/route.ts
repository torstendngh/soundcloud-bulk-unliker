import { NextResponse } from "next/server";

export async function POST() {
    const response = NextResponse.json({ success: true });
    const options = { path: "/", httpOnly: true, maxAge: 0 };
    response.cookies.set("sc_access_token", "", options);
    response.cookies.set("sc_refresh_token", "", options);
    return response;
}