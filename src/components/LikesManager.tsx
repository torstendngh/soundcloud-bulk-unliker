import { useState } from "react";
import { useSelection } from "@/hooks/useSelection";
import { TrackTable } from "@/components/TrackTable";
import { Button } from "@/components/ui/Button";
import type { Track } from "@/lib/types";

interface LikesManagerProps {
  likes: Track[];
  onUnlikeSuccess: (updatedLikes: Track[]) => void;
}

export function LikesManager({ likes, onUnlikeSuccess }: LikesManagerProps) {
  const { selectedIds, handleSelection, selectAll, unselectAll } =
    useSelection(likes);
  const [isUnliking, setIsUnliking] = useState(false);

  const bulkUnlike = async () => {
    if (selectedIds.size === 0) return;
    if (
      !confirm(`Are you sure you want to unlike ${selectedIds.size} track(s)?`)
    )
      return;

    setIsUnliking(true);
    try {
      const response = await fetch("/api/soundcloud/unlike", {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ trackIds: Array.from(selectedIds) }),
      });
      const result = await response.json();

      if (result.success > 0) {
        const newLikes = likes.filter((like) => !selectedIds.has(like.id));
        onUnlikeSuccess(newLikes);
        unselectAll();
        // Ideally, replace alert with a toast notification
        alert(`Successfully unliked ${result.success} track(s).`);
      } else {
        throw new Error(result.error || "Failed to unlike tracks");
      }
    } catch (error) {
      console.error("Bulk unlike failed:", error);
      alert(
        `Failed to unlike tracks: ${
          error instanceof Error ? error.message : "Unknown error"
        }`
      );
    } finally {
      setIsUnliking(false);
    }
  };

  return (
    <div className="flex flex-col">
      <div className="flex items-center justify-between p-4  border-b border-gray-300 sticky top-0 bg-gray-50">
        <div className="flex items-center gap-4">
          <span className=" ">Total likes: {likes.length}</span>
          <span className="text-gray-600">
            Tip:
            <span className="inline-flex items-center gap-1">
              <kbd className="px-1.5 py-0.5 rounded border border-gray-300 bg-white">
                Shift
              </kbd>
              +
              <kbd className="px-1.5 py-0.5 rounded border border-gray-300 bg-white">
                Click
              </kbd>
            </span>
            &nbsp;to select a range.
          </span>
        </div>
        <div className="flex gap-2">
          <Button onClick={unselectAll} disabled={!(selectedIds.size > 0)}>
            Unselect All
          </Button>

          <Button onClick={selectAll}>Select All</Button>

          <Button
            onClick={bulkUnlike}
            disabled={selectedIds.size === 0 || isUnliking}
            variant="danger"
          >
            {isUnliking
              ? "Unliking..."
              : `Unlike Selected (${selectedIds.size})`}
          </Button>
        </div>
      </div>
      <TrackTable
        tracks={likes}
        selectedIds={selectedIds}
        onRowClick={(trackId, event) =>
          handleSelection(trackId, event.shiftKey)
        }
      />
    </div>
  );
}
