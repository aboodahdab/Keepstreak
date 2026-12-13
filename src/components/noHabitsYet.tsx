function NoHabitsYetDiv({ isItOpened, setIsItOpened }) {
  function openIt() {
    if (isItOpened === true) {
      return;
    }
    setIsItOpened(true);
  }
  return (
    <>
      <div className="w-full max-w-md mx-auto flex flex-col items-center text-center border border-dashed border-neutral-700 rounded-2xl px-6 py-12">
        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-neutral-900 border border-neutral-800 text-neutral-300">
          <svg
            width="22"
            height="22"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3.5 5.5l1.5 1.5l2.5 -2.5" />
            <path d="M3.5 11.5l1.5 1.5l2.5 -2.5" />
            <path d="M3.5 17.5l1.5 1.5l2.5 -2.5" />
            <path d="M11 6h9" />
            <path d="M11 12h9" />
            <path d="M11 18h9" />
          </svg>
        </div>

        <h3 className="mt-4 text-base font-medium text-neutral-50">
          No habits yet
        </h3>
        <p className="mt-1 max-w-xs text-sm leading-relaxed text-neutral-300">
          You haven't created any habits. Add your first one to start tracking
          and building a streak.
        </p>

        <button
          className="mt-5 inline-flex h-9 items-center gap-2 rounded-lg bg-neutral-100 px-4 text-sm font-medium text-neutral-900 cursor-pointer transition-colors duration-300 hover:bg-white outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
          onClick={openIt}
        >
          <svg
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M12 5v14" />
            <path d="M5 12h14" />
          </svg>
          Create habit
        </button>
      </div>
    </>
  );
}

export { NoHabitsYetDiv };
