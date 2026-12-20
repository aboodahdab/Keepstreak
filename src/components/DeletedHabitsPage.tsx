import { calculateDeletionDate,restoreHabit, deleteForever } from "../functions";

function DeletedHabitsPage({ deletedHabits, habits, setAHabit }) {
  //    <><!-- Page wrapper: space from the screen edges, and room under the fixed menu button -->
  console.log(deletedHabits, "deleted habits");
  let thisCase = false;
  if (deletedHabits.length === 0) {
    thisCase = true;
  }
  return (
    <>
      <div className="w-full px-4 pt-16 pb-24 md:px-8 md:pb-8">
        {/* <!-- DELETED HABITS PAGE --> */}
        <section className="w-full max-w-2xl">
          <h2 className="text-lg font-medium text-neutral-900 dark:text-neutral-100">
            Deleted habits
          </h2>
          <p className="mt-1 text-sm text-neutral-600 dark:text-neutral-400">
            Restore a habit to bring it back with its history.
          </p>

          {/* <!-- Show this list when there is at least one deleted habit. */}
          {/* Newest deleted first. Repeat the <li> for each habit. --> */}
          <ul
            className={` mt-6 ${thisCase === false ? "flex" : "hidden"} flex-col gap-[4px]`}
          >
            {deletedHabits.map((habit) => {
              console.log(habit);
              const name = habit["name"];
              const deletedAt = habit["deletedAt"];
              const id = habit["id"];
              const msg1 = calculateDeletionDate(deletedAt);
              console.log(msg1);
              const msg = msg1["msg"];
              return (
                <>
                  <li
                    data-id={id}
                    key={id}
                    className="flex flex-col gap-3 rounded-xl border border-neutral-200 bg-white p-3 sm:flex-row sm:items-center dark:border-neutral-700 dark:bg-neutral-800"
                  >
                    <div className="flex min-w-0 flex-1 items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-neutral-100 text-xl dark:bg-neutral-900">
                        💧
                      </span>
                      <div className="min-w-0">
                        <p className="truncate text-sm font-medium text-neutral-900 dark:text-neutral-100">
                          {name}
                        </p>
                        <p className="text-xs text-neutral-500 dark:text-neutral-400">
                          {msg}
                        </p>
                      </div>
                    </div>

                    <div className="flex shrink-0 items-center gap-2">
                      <button
                        onClick={(e) => {
                          const target = e.target;
                          const id =
                            target.parentElement.parentElement.dataset.id;
                          //   console.log(id);
                          restoreHabit(habits, setAHabit, id);
                        }}
                        className="h-8 cursor-pointer rounded-lg border border-neutral-300 bg-white px-3 text-sm font-medium text-neutral-700 transition-colors duration-300 outline-none hover:bg-neutral-50 focus-visible:ring-2 focus-visible:ring-neutral-400 dark:border-neutral-600 dark:bg-transparent dark:text-neutral-200 dark:hover:bg-neutral-700/50"
                      >
                        Restore
                      </button>
                      <button
                        onClick={(e) => {
                          const target = e.target;
                          const id =
                            target.parentElement.parentElement.dataset.id;
                          //   console.log(id);
                          deleteForever(habits, setAHabit, id);
                        }}
                        className="h-8 cursor-pointer rounded-lg px-3 text-sm font-medium text-red-600 transition-colors duration-300 outline-none hover:bg-red-50 focus-visible:ring-2 focus-visible:ring-red-400 dark:text-red-400 dark:hover:bg-red-500/10"
                      >
                        Delete forever
                      </button>
                    </div>
                  </li>
                  ;
                </>
              );
            })}
          </ul>

          {/* <!-- Show this instead of the list when there are no deleted habits --> */}
          <div
            className={`mt-6  ${thisCase === true ? "flex" : "hidden"} w-full max-w-md flex-col items-start rounded-2xl border border-dashed border-neutral-300 px-6 py-8 text-left dark:border-neutral-700 `}
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-neutral-200 bg-neutral-100 text-neutral-500 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              <svg
                width="20"
                height="20"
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
            <h3 className="mt-4 text-base font-medium text-neutral-900 dark:text-neutral-50">
              No deleted habits
            </h3>
            <p className="mt-1 max-w-xs text-sm leading-relaxed text-neutral-600 dark:text-neutral-300">
              Habits you delete show up here, so you can restore one if it was a
              mistake.
            </p>
          </div>
        </section>
      </div>
    </>
  );
}
export { DeletedHabitsPage };
