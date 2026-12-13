const alphabet = [
  "a",
  "b",
  "c",
  "d",
  "e",
  "f",
  "g",
  "h",
  "i",
  "j",
  "k",
  "l",
  "m",
  "n",
  "o",
  "p",
  "q",
  "r",
  "s",
  "t",
  "u",
  "v",
  "w",
  "x",
  "y",
  "z",
];
// TPD is Times Per Day.
function getHabitsFromLocalStorage() {
  const data = localStorage.getItem("habits");
  const parsed_data = JSON.parse(data);

  if (!parsed_data) {
    return [];
  }
  return parsed_data;
}

function setInLocalStorage(habits: object) {
  const stringified_query = JSON.stringify(habits);
  console.log("setting habit in local storage....... ");
  localStorage.setItem("habits", stringified_query);
}

function deleteHabit(habit, setAHabit, habits) {
  const id = habit.id;
  console.log(id);

  deleteFromLocalStorage(id, setAHabit, habits);
}

function deleteFromLocalStorage(id: string, setAHabit, habits) {
  for (let i = 0; i < habits.length; i += 1) {
    const current_habit = habits[i];
    if (current_habit["id"] === id) {
      // remove by index
      habits = habits.filter((item, index) => index !== i);
    }
  }
  setAHabit(habits);
}

function editHabit(editingData, id, setAHabit, habits) {
  let array = [];

  habits.map((element) => {
    if (element.id === id) {
      console.log(editingData);
      array.push(editingData);
      return;
    }
    array.push(element);
  });
  console.log(array);
  setAHabit(array);
}

function checkInput(
  name,
  notes,
  TPD,
  setNameError,
  setNotesError,
  setTPDError,
) {
  let state = true;
  if (!name) {
    setNameError("Give your habit a name.");
    console.log("Give your habit a name.");
    setTimeout(() => {
      setNameError("");
    }, 4500);
    state = false;
  }

  if (!Number.isInteger(TPD) || TPD < 1 || TPD > 25) {
    console.log("Enter a whole number from 1 to 25 for Times Per Day.");
    setTPDError("Enter a whole number from 1 to 25 for Times Per Day.");
    setTimeout(() => {
      setTPDError("");
    }, 4500);
    state = false;
  }

  return state;
}

function numberHabit(habit) {
  // A to Z based
  let finalIndex = 27;
  console.log(habit);
  const firstLetter = habit.name[0].toLowerCase();

  if (alphabet.includes(firstLetter)) {
    console.log("that's easy enough");
    finalIndex = alphabet.indexOf(firstLetter) + 1;
  } else {
    for (let k = 1; k < habit.name.length; k += 1) {
      const character = habit.name[k].toLowerCase();
      if (alphabet.includes(character)) {
        console.log("Found one");

        finalIndex = alphabet.indexOf(character) + 1;
        console.log(habit);

        break;
      }
    }
  }
  return finalIndex;
}

function decrementCompletionTimes(habits, id, setAHabit, setChangedStatus) {
  const array = [];
  habits.map((habit) => {
    const timesPerDay = habit["timesPerDay"];
    if (habit.id === id) {
      habit["timesOfCompletion"] -= 1;
      if (habit["timesOfCompletion"] < timesPerDay) {
        habit["done"] = false;
      }
    }
    array.push(habit);
  });
  setAHabit(array);
  setChangedStatus(true);
}
function incrementCompletionTimes(habits, id, setAHabit, setChangedStatus) {
  const array = [];
  habits.map((habit) => {
    const timesPerDay = habit["timesPerDay"];
    if (habit.id === id) {
      if (habit["timesOfCompletion"] < timesPerDay) {
        habit["timesOfCompletion"] += 1;
      }
      if (habit["timesOfCompletion"] >= timesPerDay) {
        console.log("that is done");
        habit["done"] = true;
        array.push(habit);
        return;
      }
    }
    array.push(habit);
  });
  setAHabit(array);
  setChangedStatus(true);
}

function filterTasks(doneOrNot, habits) {
  const filteredArray = [];
  habits.map((habit) => {
    const isHabitDone = habit["done"];
    if (isHabitDone === doneOrNot) {
      filteredArray.push(habit);
    }
  });
  console.log(filteredArray);
  return filteredArray;
}
function filteringHandler(state, habits, setFilteredHabits) {
  let result = [];
  if (state === "All") {
    console.log("All filter checked");

    return habits;
  } else if (state === "To-do") {
    console.log("To do filter checked");
    result = filterTasks(false, habits);
  } else if (state === "Done") {
    result = filterTasks(true, habits);
  }
  setFilteredHabits(result);
  return result;
}
function setThemeColor(value) {
  // param value is either true or false (true === dark, false=== light )
  localStorage.setItem("theme", JSON.stringify(value));
}
function getThemeColor() {
  const theme = JSON.parse(localStorage.getItem("theme"));
  if (!theme) {
    // set light as default
    return false;
  }
  return theme;
}
function sortOldestFirst(habits) {
  const sortedHabits = [...habits].sort((a, b) => {
    return a.createdAt - b.createdAt;
  });

  return sortedHabits;
}
function sortNewestFirst(habits) {
  const sortedHabits = [...habits].sort((a, b) => {
    return b.createdAt - a.createdAt;
  });

  return sortedHabits;
}
function sortAToZ(habits) {
  const sortedHabits = [...habits].sort((a, b) => {
    const indexA = a.AToZRank;
    const indexB = b.AToZRank;

    if (indexA === indexB) {
      return;
    }
    return indexA - indexB;
  });
  return sortedHabits;
}
function sortingHandler(currentSortingMethod, habits, setSortedHabits) {
  let sortedHabits = [];
  console.log("habit sortingHandler", habits);

  if (currentSortingMethod === "oldest") {
    sortedHabits = sortOldestFirst(habits);
  } else if (currentSortingMethod === "newest") {
    sortedHabits = sortNewestFirst(habits);
  } else if (currentSortingMethod === "az") {
    sortedHabits = sortAToZ(habits);
  }
  console.log(sortedHabits, "new ones listen to me");
  setSortedHabits(sortedHabits);
}
function getCreatedAt(id, habits) {
  // Get the time of it when it got created
  for (let i = 0; i < habits.length; i += 1) {
    if (habits[i].id === id) {
      return habits[i]["createdAt"];
    }
  }
}

// Export all functions.
export {
  getCreatedAt,
  sortingHandler,
  numberHabit,
  getThemeColor,
  setThemeColor,
  filteringHandler,
  filterTasks,
  decrementCompletionTimes,
  incrementCompletionTimes,
  checkInput,
  getHabitsFromLocalStorage,
  deleteHabit,
  editHabit,
  deleteFromLocalStorage,
  setInLocalStorage,
};
