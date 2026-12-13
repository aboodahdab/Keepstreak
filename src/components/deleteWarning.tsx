import { deleteHabit } from "../functions";
function DeleteWarningModal({
  showDeleteWarning,
  habits,
  setAHabit,
  currentHabit,
  setShowDeleteWarning,
}) {
  function closeWarning() {
    setShowDeleteWarning(false);
  }
  return (
    <>
      <div
        onMouseDown={(e) => {
          if (e.target == e.currentTarget) {
            closeWarning();
          }
        }}
        className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 dark:bg-black/60 ${showDeleteWarning ? "block" : "hidden"}`}
      >
        <div
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="delete-title"
          aria-describedby="delete-desc"
          className="relative w-full max-w-xs rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-700 dark:bg-neutral-800"
        >
          <button
            onClick={closeWarning}
            aria-label="Close"
            className="absolute top-3 right-3 cursor-pointer rounded-md p-1 text-neutral-400 transition-colors duration-300 outline-none hover:text-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-500 dark:hover:text-neutral-200"
          >
            <svg
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M18 6L6 18" />
              <path d="M6 6l12 12" />
            </svg>
          </button>
          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600 dark:bg-red-500/10 dark:text-red-400">
            <svg
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <path d="M3 6h18" />
              <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
              <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
            </svg>
          </div>

          <h3
            id="delete-title"
            className="mt-3 text-base font-medium text-neutral-900 dark:text-neutral-100"
          >
            Delete this habit?
          </h3>
          <p
            id="delete-desc"
            className="mt-1 break-words text-sm text-neutral-600 dark:text-neutral-400"
          >
            “{currentHabit.name}" will be removed from your list. This can be
            undone.
          </p>

          <div className="mt-5 flex gap-2">
            <button
              className="h-9 flex-1 cursor-pointer rounded-lg border border-neutral-300 bg-white text-sm font-medium text-neutral-700 transition-colors duration-300 outline-none hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-600 dark:bg-transparent dark:text-neutral-200 dark:hover:bg-neutral-700/50"
              onClick={() => {
                closeWarning();
              }}
            >
              Keep habit
            </button>
            <button
              className="h-9 flex-1 cursor-pointer rounded-lg bg-red-600 text-sm font-medium text-white transition-colors duration-300 outline-none hover:bg-red-700 focus-visible:ring-2 focus-visible:ring-red-400 dark:hover:bg-red-500"
              onClick={() => {
                deleteHabit(currentHabit, setAHabit, habits);
                closeWarning();
              }}
            >
              Delete habit
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
export { DeleteWarningModal };
