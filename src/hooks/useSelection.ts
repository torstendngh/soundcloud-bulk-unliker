import { useState, useCallback } from "react";
import type { Track } from "@/lib/types";

export function useSelection(items: Track[]) {
    const [selectedIds, setSelectedIds] = useState<Set<number>>(new Set());
    const [lastSelectedId, setLastSelectedId] = useState<number | null>(null);

    const handleSelection = useCallback((clickedId: number, isShiftKey: boolean) => {
        const newSelectedIds = new Set(selectedIds);

        if (isShiftKey && lastSelectedId && lastSelectedId !== clickedId) {
            const lastIndex = items.findIndex((item) => item.id === lastSelectedId);
            const currentIndex = items.findIndex((item) => item.id === clickedId);

            if (lastIndex !== -1 && currentIndex !== -1) {
                const [start, end] = [lastIndex, currentIndex].sort((a, b) => a - b);
                for (let i = start; i <= end; i++) {
                    newSelectedIds.add(items[i].id);
                }
            }
        } else {
            if (newSelectedIds.has(clickedId)) {
                newSelectedIds.delete(clickedId);
            } else {
                newSelectedIds.add(clickedId);
            }
            setLastSelectedId(clickedId);
        }
        setSelectedIds(newSelectedIds);
    }, [selectedIds, lastSelectedId, items]);

    const selectAll = useCallback(() => {
        const allIds = new Set(items.map((item) => item.id));
        setSelectedIds(allIds);
    }, [items]);

    const unselectAll = useCallback(() => {
        setSelectedIds(new Set());
        setLastSelectedId(null);
    }, []);

    return { selectedIds, handleSelection, selectAll, unselectAll };
}