import "./App.css";
import { Route, Routes } from "react-router-dom";
import { Homepage } from "./components/Homepage";
import { useState, useEffect } from "react";
import { SideMenu } from "./components/SideMenu";
import { DeletedHabitsPage } from "./components/DeletedHabitsPage";
import {
  getHabitsFromLocalStorage,
  filteringHandler,
  setInLocalStorage,
  sortingHandler,
} from "./functions";

function App() {
  const [isMenuOpened, setIsMenuOpened] = useState(false);
  const [currentView, setCurrentView] = useState("t");
  const [habits, setAHabit] = useState(getHabitsFromLocalStorage());
  const [filteredHabits, setFilteredHabits] = useState(habits);
  const [highLightedElement, setHighLightedElement] = useState("All");
  const [currentSortingMethod, setCurrentSortingMethod] = useState("newest");
  const [sortedHabits, setSortedHabits] = useState([]);

  const deletedHabits = habits.filter((habit) => {
    return "deleted" in habit;
  });

  const activeHabits = habits.filter((habit) => {
    return !("deleted" in habit);
  });
  useEffect(() => {
    setInLocalStorage(habits);
    console.log(habits);

    filteringHandler(highLightedElement, habits, setFilteredHabits);
    console.log(activeHabits);
  }, [habits]);
  useEffect(() => {
    setInLocalStorage(habits);
    console.log(habits);

    filteringHandler(highLightedElement, habits, setFilteredHabits);
    console.log(activeHabits);
  }, [habits]);

  useEffect(() => {
    const filtered = filteringHandler(
      highLightedElement,
      activeHabits,
      setFilteredHabits,
    );
    sortingHandler(currentSortingMethod, filtered, setSortedHabits);
    console.log("filter:", filtered);
    //  didn't call setFilteredHabits here because it will cause an error
  }, [highLightedElement]);
  useEffect(() => {
    console.log("changed prob");
    let ourHabits = activeHabits;
    if (highLightedElement !== "All") {
      console.log("All filter not checked");
      // we need to use the filtered habits
      ourHabits = filteredHabits;
    }

    sortingHandler(currentSortingMethod, ourHabits, setSortedHabits);

    console.log(`New sorted habits: ${currentSortingMethod}.`, sortedHabits);
  }, [currentSortingMethod, habits]);
  return (
    <>
      <button
        onClick={() => {
          if (!isMenuOpened) {
            setIsMenuOpened(true);
          }
        }}
        aria-label="Open menu"
        aria-controls="side-menu"
        className="fixed top-4 left-4 z-40 flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-neutral-300 bg-white text-neutral-600 transition duration-300 outline-none hover:bg-neutral-50 hover:text-neutral-900 focus-visible:ring-2 focus-visible:ring-neutral-500 active:scale-95 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400 dark:hover:bg-neutral-800 dark:hover:text-neutral-200"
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
          <path d="M4 6h16" />
          <path d="M4 12h16" />
          <path d="M4 18h16" />
        </svg>
      </button>
      <SideMenu
        isMenuOpened={isMenuOpened}
        setIsMenuOpened={setIsMenuOpened}
        currentView={currentView}
        setCurrentView={setCurrentView}
      />
      <Routes>
        <Route
          path="/"
          element={
            <Homepage
              habits={habits}
              setAHabit={setAHabit}
              sortedHabits={sortedHabits}
              activeHabits={activeHabits}
              highLightedElement={highLightedElement}
              setHighLightedElement={setHighLightedElement}
              setCurrentSortingMethod={setCurrentSortingMethod}
            />
          }
        />
        <Route path="/settings" />
        <Route
          path="/deletedHabits"
          element={
            <DeletedHabitsPage
              habits={habits}
              deletedHabits={deletedHabits}
              setAHabit={setAHabit}
            />
          }
        />
        <Route path="/stats" element={<h1>About Page</h1>} />
      </Routes>
    </>
  );
}

export default App;
