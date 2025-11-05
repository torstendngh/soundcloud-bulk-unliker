import { memo } from "react";
import Image from "next/image";
import { cn, formatDuration } from "@/lib/utils";
import type { Track } from "@/lib/types";

interface TrackTableProps {
  tracks: Track[];
  selectedIds: Set<number>;
  onRowClick: (
    trackId: number,
    event: React.MouseEvent<HTMLTableRowElement>
  ) => void;
}

export const TrackTable = memo(function TrackTable({
  tracks,
  selectedIds,
  onRowClick,
}: TrackTableProps) {
  return (
    <table className="w-full select-none table-fixed overflow-x-hidden">
      <thead>
        <tr className="border-b border-gray-300">
          <th className="w-6/10 py-0.5 px-2 text-left">Track</th>
          <th className="w-3/10 py-0.5 px-2 text-left">Artist</th>
          <th className="w-1/10 py-0.5 px-2 text-left">Duration</th>
        </tr>
      </thead>
      <tbody>
        {tracks.map((track) => (
          <tr
            key={track.id}
            className={cn(
              "cursor-pointer border-b border-gray-300",
              selectedIds.has(track.id)
                ? "bg-rose-100 hover:bg-rose-200"
                : "hover:bg-white"
            )}
            onClick={(e) => onRowClick(track.id, e)}
          >
            <td className="py-0 pl-0 px-2 min-w-0 truncate">
              <div className="flex items-center gap-2">
                {track.artwork_url && (
                  <Image
                    src={track.artwork_url}
                    alt={`${track.title} artwork`}
                    width={24}
                    height={24}
                    className="h-6 w-6 object-cover"
                  />
                )}
                <span className="flex-1 text-sm truncate font-medium min-w-0">
                  {track.title}
                </span>
              </div>
            </td>
            <td className="truncate">
              <span className="truncate text-sm py-0.5 px-2 text-gray-600">
                {track.artist}
              </span>
            </td>
            <td className="truncate">
              <span className="py-0.5  text-sm px-2 text-gray-600 min-w-0">
                {formatDuration(track.duration)}
              </span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
});
