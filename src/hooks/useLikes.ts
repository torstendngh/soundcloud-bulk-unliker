import { useState, useCallback } from "react";
import type { Track } from "@/lib/types";

interface LikesPageResponse {
    likes: Track[];
    next_href: string | null;
    error?: string;
}

export function useLikes() {
    const [likes, setLikes] = useState<Track[]>([]);
    const [isFetchingLikes, setIsFetchingLikes] = useState(false);

    const fetchAllLikes = useCallback(async () => {
        setIsFetchingLikes(true);
        const aggregated: Track[] = [];
        let nextApiUrl: string | null = `/api/soundcloud/likes?limit=200`;

        try {
            while (nextApiUrl) {
                const response: Response = await fetch(nextApiUrl);
                const data: LikesPageResponse = await response.json();

                if (data.error) throw new Error(data.error);

                aggregated.push(...data.likes);
                nextApiUrl = data.next_href
                    ? `/api/soundcloud/likes?next_href=${encodeURIComponent(
                        data.next_href
                    )}`
                    : null;
            }
            setLikes(aggregated);
        } catch (error) {
            console.error("Failed to fetch likes:", error);
        } finally {
            setIsFetchingLikes(false);
        }
    }, []);

    return { likes, setLikes, isFetchingLikes, fetchAllLikes };
}
