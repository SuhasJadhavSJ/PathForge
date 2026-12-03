import {
  Dialog,
  DialogPanel,
  DialogTitle,
  Description,
} from "@headlessui/react";

import {
  Trash2,
  LoaderCircle,
} from "lucide-react";

export default function DeleteRoadmapModal({
  roadmap,
  deleting,
  onClose,
  onConfirm,
}) {
  return (
    <Dialog
      open={Boolean(roadmap)}
      onClose={() => {
        if (!deleting) {
          onClose();
        }
      }}
      className="relative z-[100]"
    >

      <div className="fixed inset-0 bg-black/75 backdrop-blur-sm" />

      <div className="fixed inset-0 flex items-center justify-center p-4">

        <DialogPanel className="w-full max-w-md rounded-2xl border border-zinc-800 bg-[#141416] p-7">

          <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-red-500/10">

            <Trash2
              size={23}
              className="text-red-400"
            />

          </div>

          <DialogTitle className="mt-5 text-xl font-semibold text-white">
            Delete roadmap?
          </DialogTitle>

          <Description className="mt-3 text-sm leading-relaxed text-zinc-400">
            This will permanently delete your roadmap
            and all associated learning progress.
          </Description>

          <p className="mt-5 rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-sm font-medium text-zinc-200">
            {roadmap?.roadmapJSON?.title}
          </p>

          <div className="mt-7 flex justify-end gap-3">

            <button
              onClick={onClose}
              disabled={deleting}
              className="rounded-xl border border-zinc-700 px-5 py-2.5 text-sm text-zinc-300 hover:bg-zinc-800"
            >
              Cancel
            </button>

            <button
              onClick={onConfirm}
              disabled={deleting}
              className="flex items-center gap-2 rounded-xl bg-red-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-red-500 disabled:opacity-50"
            >

              {deleting && (
                <LoaderCircle
                  size={16}
                  className="animate-spin"
                />
              )}

              {deleting
                ? "Deleting..."
                : "Delete roadmap"}

            </button>

          </div>

        </DialogPanel>

      </div>

    </Dialog>
  );
}