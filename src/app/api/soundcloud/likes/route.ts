import { NextResponse, type NextRequest } from "next/server";
import { SOUNDCLOUD_API_URL } from "@/lib/soundcloud";
import { authorizedFetch } from "@/lib/server-utils";
import type { Track } from "@/lib/types";

interface SCUser {
  username?: string;
}

interface SCTrack {
  id: number;
  title: string;
  user?: SCUser;
  artwork_url?: string | null;
  permalink_url: string;
  duration: number;
  created_at: string;
}

type LikesCollectionItem = { track?: SCTrack } | SCTrack;

interface LikesAPIResponse {
  collection: LikesCollectionItem[];
  next_href?: string | null;
}

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const nextHref = searchParams.get("next_href");
    const limit = searchParams.get("limit") || "200";

    const fetchUrl = nextHref
      ? nextHref
      : `${SOUNDCLOUD_API_URL}/me/likes/tracks?limit=${limit}&linked_partitioning=1`;

    const response = await authorizedFetch(fetchUrl, request, {
      useOAuthPrefix: false,
    });

    if (!response.ok) {
      const errorText = await response.text();
      throw new Error(`Failed to fetch likes: ${response.status} ${errorText}`);
    }

    const data: LikesAPIResponse = await response.json();

    const likes: Track[] = (data.collection ?? [])
      .map((item) => {
        const track: SCTrack | undefined =
          "track" in item && item.track ? item.track : (item as SCTrack);

        if (!track || !track.id) return null;

        return {
          id: track.id,
          title: track.title,
          artist: track.user?.username ?? "",
          artwork_url: track.artwork_url ?? null,
          permalink_url: track.permalink_url,
          duration: track.duration,
          created_at: track.created_at,
        } satisfies Track;
      })
      .filter((t): t is Track => t !== null);

    return NextResponse.json({ likes, next_href: data.next_href ?? null });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Server error";
    console.error("[API /likes] Error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
