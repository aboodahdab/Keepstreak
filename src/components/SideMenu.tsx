import { useNavigate } from "react-router-dom";
function SideMenu({
  setCurrentView,
  setIsMenuOpened,
  isMenuOpened,
  currentView,
}) {
  const navigate = useNavigate();

  return (
    <>
      <div
        onMouseDown={(event) => {
          if (event.target == event.currentTarget) {
            setIsMenuOpened(false);
          }
        }}
        className={` fixed inset-0 z-50 bg-black/50 dark:bg-black/60 fixed inset-0 z-50 bg-black/50 dark:bg-black/60 transition-[opacity,visibility] duartion-500  ${isMenuOpened ? "visible opacity-100" : "invisible opacity-0"}`}
      >
        <nav
          aria-label="Main menu"
          className={`flex h-full w-64 max-w-[80vw] flex-col border-r border-neutral-200 bg-white p-3 dark:border-neutral-800 dark:bg-neutral-900 transition-transform duartion-500 ease-out ${isMenuOpened ? "translate-x-0" : "-translate-x-full"}`}
        >
          <div className="flex items-center justify-between px-2 pb-3">
            <span className="text-sm font-medium text-neutral-900 dark:text-neutral-100">
              Menu
            </span>
            <button
              onClick={() => {
                setIsMenuOpened(false);
              }}
              aria-label="Close menu"
              // onClick: close the menu
              className="cursor-pointer rounded-md p-1 text-neutral-400 outline-none hover:text-neutral-600 focus-visible:ring-2 focus-visible:ring-neutral-400 dark:text-neutral-500 dark:hover:text-neutral-200"
            >
              <svg
                width="16"
                height="16"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M18 6L6 18" />
                <path d="M6 6l12 12" />
              </svg>
            </button>
          </div>

          <div className="flex flex-col gap-1">
            {/* Today: highlighted because it is the current view */}
            <button
              onClick={() => {
                navigate("/");
                console.log(currentView);
                if (currentView != "t") {
                  setCurrentView("t");
                }
              }}
              className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-500 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${currentView == "t" ? "bg-neutral-200 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-50 dark:hover:bg-neutral-700" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3.5 5.5l1.5 1.5l2.5 -2.5" />
                <path d="M3.5 11.5l1.5 1.5l2.5 -2.5" />
                <path d="M3.5 17.5l1.5 1.5l2.5 -2.5" />
                <path d="M11 6h9" />
                <path d="M11 12h9" />
                <path d="M11 18h9" />
              </svg>
              Today
            </button>

            <button
              onClick={() => {
                navigate("/stats");
                if (currentView != "st") {
                  setCurrentView("st");
                }
              }}
              className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-500 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${currentView == "st" ? "bg-neutral-200 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-50 dark:hover:bg-neutral-700" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M5 20v-6" />
                <path d="M12 20V6" />
                <path d="M19 20v-10" />
              </svg>
              Stats
            </button>

            <button
              onClick={() => {
                navigate("/deletedHabits");
                if (currentView != "dh") {
                  setCurrentView("dh");
                }
              }}
              className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-500 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${currentView == "dh" ? "bg-neutral-200 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-50 dark:hover:bg-neutral-700" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M3 6h18" />
                <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
              </svg>
              Deleted habits
            </button>
          </div>

          {/* Settings, pinned to the bottom by mt-auto */}
          <div className="mt-auto border-t border-neutral-200 pt-3 dark:border-neutral-800">
            <button
              onClick={() => {
                navigate("/settings");
                if (currentView != "se") {
                  setCurrentView("se");
                }
              }}
              className={`flex h-10 w-full cursor-pointer items-center gap-3 rounded-lg px-3 text-sm transition-colors duration-500 outline-none focus-visible:ring-2 focus-visible:ring-neutral-400 ${currentView == "se" ? "bg-neutral-200 text-neutral-900 hover:bg-neutral-200 dark:bg-neutral-700 dark:text-neutral-50 dark:hover:bg-neutral-700" : "text-neutral-700 hover:bg-neutral-100 hover:text-neutral-900 dark:text-neutral-300 dark:hover:bg-neutral-800 dark:hover:text-neutral-100"}`}
            >
              <svg
                width="18"
                height="18"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 8h4" />
                <path d="M12 8h8" />
                <circle cx="10" cy="8" r="2" />
                <path d="M4 16h10" />
                <path d="M18 16h2" />
                <circle cx="16" cy="16" r="2" />
              </svg>
              Settings
            </button>
          </div>
        </nav>
      </div>
    </>
  );
}
export { SideMenu };
