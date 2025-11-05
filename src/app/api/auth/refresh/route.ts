import { NextResponse } from "next/server";
import { cookies } from "next/headers";
import { refreshToken, setTokenCookies } from "@/lib/soundcloud";

export async function POST() {
  const cookieStore = await cookies();
  const rt = cookieStore.get("sc_refresh_token")?.value;

  if (!rt) {
    return NextResponse.json({ error: "No refresh token" }, { status: 400 });
  }

  try {
    const token = await refreshToken(rt);
    const response = NextResponse.json(token);
    setTokenCookies(response, token);
    return response;
  } catch (error) {
    const message =
      error instanceof Error ? error.message : "Token refresh failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
