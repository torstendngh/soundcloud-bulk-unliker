"use client";

import { useEffect, useState } from "react";
import Modal from "@/components/ui/Modal";
import { Button } from "@/components/ui/Button";

const STORAGE_KEY = "sbx_hide_tutorial_v1";

export default function TutorialModal() {
  const [open, setOpen] = useState(false);
  const [dontShow, setDontShow] = useState(false);

  useEffect(() => {
    // show on first load if not suppressed
    const hidden =
      typeof window !== "undefined" &&
      localStorage.getItem(STORAGE_KEY) === "1";
    if (!hidden) setOpen(true);
  }, []);

  const close = () => {
    if (dontShow) {
      localStorage.setItem(STORAGE_KEY, "1");
    }
    setOpen(false);
  };

  return (
    <Modal open={open} onClose={close}>
      <header className="flex items-start justify-between gap-4 border-b border-gray-200 p-4">
        <h2 className="text-lg font-semibold">
          How to bulk-unlike
        </h2>
      </header>

      <div className="p-4">
        <div className="w-full overflow-hidden rounded-lg bg-black">
          <video
            src="/tutorial.mp4"
            controls
            className="h-full w-full"
            aria-label="Tutorial video explaining how to use Soundcloud Bulk Unliker"
          />
        </div>
      </div>

      <footer className="flex items-center justify-between gap-4 border-t border-gray-200 p-4">
        <label className="flex select-none items-center gap-2 text-sm text-gray-700">
          <input
            type="checkbox"
            checked={dontShow}
            onChange={(e) => setDontShow(e.target.checked)}
            className="h-4 w-4 accent-gray-900"
          />
          Don’t show this again
        </label>

        <div className="flex gap-2">
          <Button onClick={close} variant="secondary">
            Close
          </Button>
        </div>
      </footer>
    </Modal>
  );
}
