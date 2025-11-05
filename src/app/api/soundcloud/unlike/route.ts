import { NextResponse, type NextRequest } from "next/server";
import { SOUNDCLOUD_API_URL } from "@/lib/soundcloud";
import { authorizedFetch } from "@/lib/server-utils";

interface UnlikeSuccess {
    trackId: number;
    success: true;
}

export async function DELETE(request: NextRequest) {
    try {
        const { trackIds } = (await request.json()) as { trackIds: number[] };

        if (!Array.isArray(trackIds) || trackIds.length === 0) {
            return NextResponse.json(
                { error: "No track IDs provided" },
                { status: 400 }
            );
        }

        const results = await Promise.allSettled(
            trackIds.map(async (trackId: number): Promise<UnlikeSuccess> => {
                const trackUrn = `soundcloud:tracks:${trackId}`;
                const response = await authorizedFetch(
                    `${SOUNDCLOUD_API_URL}/likes/tracks/${trackUrn}`,
                    request,
                    { method: "DELETE" }
                );

                if (!response.ok) {
                    throw new Error(`Failed to unlike track ${trackId}: ${response.status}`);
                }
                return { trackId, success: true as const };
            })
        );

        const fulfilled = results.filter(
            (r): r is PromiseFulfilledResult<UnlikeSuccess> => r.status === "fulfilled"
        );
        const rejected = results.filter(
            (r): r is PromiseRejectedResult => r.status === "rejected"
        );

        const successful = fulfilled.map((r) => r.value);
        const errors = rejected.map((r) =>
            r.reason instanceof Error ? r.reason.message : String(r.reason)
        );

        return NextResponse.json({
            success: successful.length,
            failed: errors.length,
            errors,
        });
    } catch (error) {
        const message = error instanceof Error ? error.message : "Server error";
        console.error("[API /unlike] Error:", message);
        return NextResponse.json({ error: message }, { status: 500 });
    }
}
