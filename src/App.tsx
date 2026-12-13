import "./App.css";

import { NoHabitsYetDiv } from "./components/noHabitsYet";
import { useEffect, useState } from "react";
import { HiddenForm } from "./components/hiddenForm";
import { CreateAHabit } from "./components/CreateAHabitHTML";
import {
  setInLocalStorage,
  getHabitsFromLocalStorage,
  filteringHandler,
  getThemeColor,
  setThemeColor,
  sortingHandler,
} from "./functions";

import { ShowNote } from "./components/showNoteOnClick";
import { DeleteWarningModal } from "./components/deleteWarning";
function App() {
  const [habits, setAHabit] = useState(getHabitsFromLocalStorage());
  const [isThemeDark, setIsThemeDark] = useState(getThemeColor());
  console.log(habits);
  const [currentHabit, setCurrentHabit] = useState([]);
  const [isNoteOpen, setIsNoteOpen] = useState(false);
  const [isItOpened, setIsItOpened] = useState(false);
  const [forEditing, setForEditing] = useState(false);
  const [editId, setEditId] = useState("");
  const [highLightedElement, setHighLightedElement] = useState("All");
  const [currentSortingMethod, setCurrentSortingMethod] = useState("newest");
  const [sortedHabits, setSortedHabits] = useState([]);
  const [showDeleteWarning, setShowDeleteWarning] = useState(false);
  const [filteredHabits, setFilteredHabits] = useState(habits);
  const [changedStatus, setChangedStatus] = useState("");

  // default value of filtered habits should be none since the website starts with the filiter "All"
  // const [sortBy, setSortBy] = useState("newest-first"); add dates first
  // Warning: useEffects zone
  useEffect(() => {
    setInLocalStorage(habits);
    console.log(habits);

    filteringHandler(highLightedElement, habits, setFilteredHabits);
  }, [habits]);

  useEffect(() => {
    const filtered = filteringHandler(
      highLightedElement,
      habits,
      setFilteredHabits,
    );
    sortingHandler(currentSortingMethod, filtered, setSortedHabits);
    console.log("filter:", filtered);
    //  didn't call setFilteredHabits here because it will cause an error
  }, [highLightedElement]);
  useEffect(() => {
    console.log("changed prob");
    let ourHabits = habits;
    if (highLightedElement !== "All") {
      console.log("All filter not checked");
      // we need to use the filtered habits
      ourHabits = filteredHabits;
    }

    sortingHandler(currentSortingMethod, ourHabits, setSortedHabits);

    console.log(`New sorted habits: ${currentSortingMethod}.`, sortedHabits);
  }, [currentSortingMethod, habits]);
  useEffect(() => {
    // change colors to dark/light
    console.log("theme has changed", isThemeDark === true ? "dark" : "light");
  }, [isThemeDark]);

  return (
    <>
      <DeleteWarningModal
        setAHabit={setAHabit}
        currentHabit={currentHabit}
        habits={habits}
        showDeleteWarning={showDeleteWarning}
        setShowDeleteWarning={setShowDeleteWarning}
      />
      <button
        aria-label="Toggle dark theme"
        onClick={() => {
          const previousTheme = getThemeColor();
          const newTheme = !previousTheme;
          setThemeColor(newTheme);
          setIsThemeDark(newTheme);
        }}
        className="fixed top-4 right-4 z-40 flex h-9 w-9 items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-600 hover:text-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:text-neutral-200 cursor-pointer transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
      >
        <svg
          className="hidden dark:block"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M3 12h1m8 -9v1m8 8h1m-9 8v1m-6.4 -15.4l.7 .7m12.1 -.7l-.7 .7m0 11.4l.7 .7m-12.1 -.7l-.7 .7" />
        </svg>
        <svg
          className="block dark:hidden"
          width="16"
          height="16"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          stroke-width="2"
          stroke-linecap="round"
          stroke-linejoin="round"
        >
          <path d="M12 3c.132 0 .263 0 .393 0a7.5 7.5 0 0 0 7.92 12.446a9 9 0 1 1 -8.313 -12.454z" />
        </svg>
      </button>
      <div className="w-full flex flex-wrap items-center justify-center gap-3 mt-30 mb-6 md:mt-4">
        <div
          className="inline-flex items-center h-9 p-0.5 bg-neutral-900 border border-neutral-800 rounded-lg"
          onClick={(e) => {
            const target = e.target;
            setHighLightedElement(target.dataset.filter);
          }}
        >
          <button
            data-filter="All"
            className={`h-8 px-3.5 text-sm rounded-md cursor-pointer transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${highLightedElement === "All" ? "bg-neutral-800 font-medium text-neutral-50 ring-1 ring-neutral-700" : "bg-transparent text-neutral-400 hover:text-neutral-200"}`}
          >
            All
          </button>
          <button
            data-filter="To-do"
            className={`h-8 px-3.5 text-sm rounded-md cursor-pointer transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${highLightedElement === "To-do" ? "bg-neutral-800 font-medium text-neutral-50 ring-1 ring-neutral-700" : "bg-transparent text-neutral-400 hover:text-neutral-200"}`}
          >
            To do
          </button>
          <button
            data-filter="Done"
            className={`h-8 px-3.5 text-sm rounded-md cursor-pointer transition-colors duration-300 outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 ${highLightedElement === "Done" ? "bg-neutral-800 font-medium text-neutral-50 ring-1 ring-neutral-700" : "bg-transparent text-neutral-400 hover:text-neutral-200"}`}
          >
            Done
          </button>
        </div>

        <div className="relative">
          <svg
            className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-neutral-500"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M3 9l4 -4l4 4m-4 -4v14" />
            <path d="M21 15l-4 4l-4 -4m4 4v-14" />
          </svg>
          <select
            onChange={(e) => {
              const newValue = e.target.value;
              // Change the current filter to whatever new value is.
              setCurrentSortingMethod(newValue);
            }}
            aria-label="Sort habits"
            className="h-9 appearance-none bg-neutral-900 border border-neutral-800 rounded-lg pl-9 pr-9 text-sm text-neutral-200 cursor-pointer hover:border-neutral-700 outline-none focus-visible:ring-2 focus-visible:ring-neutral-500 [color-scheme:dark]"
          >
            <option value="newest">Newest first</option>
            <option value="oldest">Oldest first</option>
            <option value="az">A to Z</option>
          </select>
          <svg
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-neutral-500"
            width="15"
            height="15"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            stroke-width="2"
            stroke-linecap="round"
            stroke-linejoin="round"
          >
            <path d="M6 9l6 6l6 -6" />
          </svg>
        </div>
        <button
          onClick={() => {
            if (isItOpened) {
              return;
            }
            setIsItOpened(true);
          }}
          aria-label="New habit"
          className="fixed bottom-4 right-4 z-30 flex h-12 w-12 cursor-pointer items-center justify-center rounded-full bg-neutral-100 text-neutral-900 transition-colors duration-300 outline-none hover:bg-white focus-visible:ring-2 focus-visible:ring-neutral-500 md:static md:h-9 md:w-auto md:gap-2 md:rounded-lg md:px-4 md:text-sm md:font-medium"
        >
          <svg
            className="h-5 w-5 md:h-4 md:w-4"
            width="20"
            height="20"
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
          <span className="hidden md:inline">New habit</span>
        </button>
      </div>

      <div className="flex flex-wrap gap-3  pt-6 pl-6">
        {habits.length > 0 ? (
          sortedHabits.map((habit) => {
            console.log("I am doing so bro");
            return (
              <CreateAHabit
                habits={habits}
                setAHabit={setAHabit}
                key={habit.id}
                isNoteOpen={isNoteOpen}
                setIsNoteOpen={setIsNoteOpen}
                habit={habit}
                forEditing={forEditing}
                setForEditing={setForEditing}
                setEditId={setEditId}
                setIsItOpened={setIsItOpened}
                setCurrentHabit={setCurrentHabit}
                setShowDeleteWarning={setShowDeleteWarning}
                setChangedStatus={setChangedStatus}
              />
            );
          })
        ) : (
          <>
            <NoHabitsYetDiv
              isItOpened={isItOpened}
              setIsItOpened={setIsItOpened}
            />
          </>
        )}

        <HiddenForm
          isItOpened={isItOpened}
          setIsItOpened={setIsItOpened}
          habits={habits}
          setAHabit={setAHabit}
          forEditing={forEditing}
          setForEditing={setForEditing}
          editId={editId}
        />
        <ShowNote
          isNoteOpen={isNoteOpen}
          currentHabit={currentHabit}
          setIsNoteOpen={setIsNoteOpen}
        />
      </div>
    </>
  );
}

export default App;
