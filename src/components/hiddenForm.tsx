import { useState, useRef, useEffect } from "react";
import { checkInput, editHabit, getCreatedAt, numberHabit } from "../functions";

type input = {
  isItOpened: boolean;
  setIsItOpened: (isItOpened: boolean) => void;
  habits: object;
  setAHabit: (habit: object) => void;
  editId: string;
};
function HiddenForm({
  isItOpened,
  setIsItOpened,
  habits,
  setAHabit,
  forEditing,
  setForEditing,
  editId,
}: input) {
  const [IsPickerShown, setIsPickerShown] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const [repeats, setRepeats] = useState([]);

  const [clickTimes, setClickTimes] = useState(1);
  const [notes, setNotes] = useState("");
  const [TPDError, setTPDError] = useState("");
  const [nameError, setNameError] = useState("");
  const [notesError, setNotesError] = useState("");
  const repeatsElement = useRef();
  const includesDay = (day) => {
    if (repeats.includes(day)) {
      return "bg-neutral-100 text-neutral-900 ";
    }
    return "text-neutral-400";
  };
  const resetErrors = () => {
    setTPDError("");
    setNotesError("");
    setNameError("");
  };
  const resetInput = () => {
    setInputValue("");
  };
  const resetTPD = () => {
    setClickTimes(1);
  };
  const resetNotes = () => {
    setNotes("");
  };

  // TPD is Times Per Day.
  let editingTPD = 0;
  let timesOfCompletion = null;
  let originalInputValue = "";
  let originalNote = "";
  let originalRepeats = [];
  let doneOrNot = false;
  if (forEditing) {
    habits.map((habit) => {
      if (habit.id === editId) {
        timesOfCompletion = habit["timesOfCompletion"];
        editingTPD = habit["timesPerDay"];
        originalInputValue = habit["name"];
        originalNote = habit["note"];
        originalRepeats = habit["repeats"];
        doneOrNot = habit["done"];

        // console.log(
        //   editingTPD,
        //   originalNote,
        //   originalRepeats,
        //   originalInputValue,
        // );
      }
    });
  }

  useEffect(() => {
    if (forEditing) {
      setRepeats(originalRepeats);
      setInputValue(originalInputValue);
      setNotes(originalNote);
    } else {
      return;
    }
  }, [forEditing]);

  function editHandler() {
    if (
      !checkInput(
        inputValue,
        notes,
        clickTimes,
        setNameError,
        setNotesError,
        setTPDError,
      )
    ) {
      return;
    }
    const createdAt = getCreatedAt(editId, habits);

    const query = {
      done: doneOrNot,
      id: editId,
      name: inputValue,
      repeats: repeats,
      timesPerDay: clickTimes,
      note: notes,
      timesOfCompletion: timesOfCompletion,
      createdAt: createdAt,
    };

    const index = numberHabit(query);

    editHabit(
      {
        ...query,
        AToZRank: index,
      },
      editId,
      setAHabit,
      habits,
    );
    closeModal();
  }
  function itsClicked(event) {
    const element: HTMLElement = event.target;
    const datasetValue = element.dataset.value;
    // console.log(repeats.includes(datasetValue));

    if (element.dataset.activated) {
      if (repeats.includes(datasetValue)) {
        const repeats2 = repeats.filter((x) => x !== datasetValue);

        setRepeats(repeats2);
        console.log("repeats2 ", repeats2);
        element.classList.toggle("bg-neutral-100");
        element.classList.toggle("text-neutral-900");
        element.classList.toggle("text-neutral-400");
        return;
      }
    }
    element.classList.toggle("bg-neutral-100");
    element.classList.toggle("text-neutral-900");
    element.classList.toggle("text-neutral-400");
    if (repeats.includes(datasetValue)) {
      return;
    }
    setRepeats([...repeats, datasetValue]);
    console.log([...repeats, datasetValue]);
  }

  function closeModal() {
    setRepeats([]);
    resetInput();
    resetNotes();
    resetTPD();
    resetErrors();
    setIsItOpened(false);
    if (forEditing) {
      setForEditing(false);
    }
  }

  function addAHabit() {
    // check if the input is ok.
    if (
      !checkInput(
        inputValue,
        notes,
        clickTimes,
        setNameError,
        setNotesError,
        setTPDError,
      )
    ) {
      return;
    }

    const index = numberHabit({ name: inputValue });

    const query = [
      ...habits,
      {
        id: crypto.randomUUID(),
        done: false,
        name: inputValue,
        repeats: repeats,
        timesPerDay: clickTimes,
        note: notes,
        timesOfCompletion: 0,
        AToZRank: index,
        createdAt: Date.now(),
      },
    ];
    setAHabit(query);
    console.log(habits);
    closeModal();
  }

  return (
    <>
      <div
        tabIndex={-1}
        id="habitModal"
        className={` ${isItOpened === false ? "hidden" : ""} fixed outline-none inset-0 bg-black/60 flex items-center justify-center z-50 p-4`}
        onMouseDown={(e) => {
          if (e.target === e.currentTarget) {
            closeModal();
          }
        }}
        onKeyDown={(e) => {
          console.log(e.key);
          if (
            (e.key !== "Enter" && e.key !== "Escape") ||
            e.repeat ||
            e.nativeEvent.isComposing
          ) {
            return;
          }
          if (e.key === "Enter") {
            if (
              e.target.tagName === "TEXTAREA" ||
              e.target.tagName === "BUTTON"
            ) {
              return;
            }
            if (forEditing === false) {
              addAHabit();
              return;
            }
            if (forEditing === true) {
              editHandler();
            }
          } else {
            closeModal();
          }
        }}
      >
        <div className="bg-neutral-800 border border-neutral-700 rounded-xl p-5 w-full max-w-xs max-h-[90dvh] overflow-y-auto relative">
          {/* <!-- Close button --> */}
          <button
            // onClick={document.getElementById('habitModal').classList.add('hidden')"
            aria-label="Close"
            onClick={() => {
              closeModal();
            }}
            className="absolute top-5 right-5 text-neutral-400 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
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

          <h3 className="text-neutral-100 text-sm font-medium mb-3.5">
            {forEditing === true ? "Edit Habit" : "New habit"}
          </h3>

          {/* Error banner: commented out (each field shows its own error now).
          <div
            role="alert"
            className="mb-4 flex items-center gap-2.5 rounded-lg border border-red-500/30 bg-red-500/10 px-3 py-2 text-sm text-red-300"
          >
            <svg
              className="shrink-0"
              width="16"
              height="16"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              stroke-width="2"
              stroke-linecap="round"
              stroke-linejoin="round"
            >
              <circle cx="12" cy="12" r="9" />
              <path d="M12 8v4" />
              <path d="M12 16h.01" />
            </svg>
            <span>Please fix the highlighted fields.</span>
          </div>
          */}

          <div className="mb-3">
            <div className="relative">
              <input
                key={`input-text-${forEditing}`}
                defaultValue={inputValue}
                placeholder="e.g. Go to the gym"
                maxLength={50}
                onChange={(e) => {
                  const value = e.target.value;
                  console.log(value);
                  setInputValue(value);
                }}
                type="text"
                className={`w-full h-9 bg-neutral-900 border border-neutral-500   rounded-lg pl-3 pr-14 text-sm text-neutral-100 placeholder-neutral-500 outline-none  focus-visible:ring-2 focus-visible:ring-neutral-500 ${nameError.length > 1 && "border-red-500/60 focus-visible:ring-2 focus-visible:ring-red-500/40"} `}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500"
              >
                {/* replace(/\s+/g, " "); removes multiple spaces and replaces them with one */}
                {inputValue.trim().replace(/\s+/g, " ").length}
                /50
              </span>
            </div>

            <p
              id="name-error"
              role="alert"
              className={`mt-1 items-center gap-1.5 text-xs text-red-400 ${nameError.length > 1 ? "flex" : "hidden"}`}
            >
              <svg
                className="shrink-0"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
              {nameError}
            </p>
          </div>

          <p className="text-xs text-neutral-400 mb-1.5">Icon</p>
          <div className="flex gap-2 mb-3"></div>

          <div className="mb-3">
            <div className="flex items-center justify-between">
              <label className="flex items-center gap-2 text-sm text-neutral-300">
                Times per day
                <input
                  type="number"
                  min="1"
                  max="25"
                  aria-invalid="true"
                  aria-describedby="times-error"
                  defaultValue={forEditing === true ? editingTPD : "1"}
                  key={`click-times-${forEditing}`}
                  onChange={(e) => {
                    const value = +e.target.value;
                    // convert to int with +

                    setClickTimes(+value);
                  }}
                  className={`w-14 h-8 bg-neutral-900 border border-netural-500 focus-visible:ring-2 focus-visible:ring-neutral-500
                      rounded-lg px-2 text-sm text-neutral-100 text-center outline-none ${nameError.length > 1 && "border-red-500/60 focus-visible:ring-2 focus-visible:ring-red-500/40"}`}
                />
              </label>

              <label className="flex items-center gap-2 text-sm text-neutral-300 cursor-pointer">
                <input
                  type="checkbox"
                  onChange={(e) => {
                    // toggle it
                    const currentState = e.target.checked;

                    if (currentState) {
                      setIsPickerShown(true);
                      return;
                    }

                    setIsPickerShown(false);
                  }}
                  className="cursor-pointer"
                />
                Repeats
              </label>
            </div>

            <p
              id="times-error"
              role="alert"
              className={`mt-1  items-center gap-1.5 text-xs text-red-400 ${TPDError.length > 0 ? "flex" : "hidden"}`}
            >
              <svg
                className="shrink-0"
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              >
                <circle cx="12" cy="12" r="9" />
                <path d="M12 8v4" />
                <path d="M12 16h.01" />
              </svg>
              Enter a whole number from 1 to 25.
            </p>
          </div>

          <div
            id="dayPicker"
            className={`${IsPickerShown === false ? "hidden" : ""}  mb-3`}
          >
            <div className="flex gap-1.5" ref={repeatsElement}>
              <button
                data-value="Su"
                data-activated={repeats.includes("Su") ? "true" : "false"}
                onClick={itsClicked}
                type="button"
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("Su")}`}
              >
                Su
              </button>
              <button
                data-value="M"
                data-activated={repeats.includes("M") ? "true" : "false"}
                type="button"
                onClick={itsClicked}
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("M")}`}
              >
                M
              </button>
              <button
                data-value="Tu"
                data-activated={repeats.includes("Tu") ? "true" : "false"}
                type="button"
                onClick={itsClicked}
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("Tu")}`}
              >
                Tu
              </button>
              <button
                data-value="W"
                data-activated={repeats.includes("W") ? "true" : "false"}
                type="button"
                onClick={itsClicked}
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("W")}`}
              >
                W
              </button>
              <button
                data-activated={repeats.includes("Th") ? "true" : "false"}
                data-value="Th"
                type="button"
                onClick={itsClicked}
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("Th")}`}
              >
                Th
              </button>
              <button
                data-activated={repeats.includes("F") ? "true" : "false"}
                data-value="F"
                type="button"
                onClick={itsClicked}
                className={` w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("F")}`}
              >
                F
              </button>
              <button
                data-activated={repeats.includes("Sa") ? "true" : "false"}
                data-value="Sa"
                type="button"
                onClick={itsClicked}
                className={`w-8 h-8 rounded-full text-xs text-neutral-400 border border-neutral-600 cursor-pointer  ${includesDay("Sa")}`}
              >
                Sa
              </button>
            </div>
            <p
              className={`mt-1.5 text-xs italic text-neutral-500 ${repeats.length > 0 && "hidden"} `}
            >
              Leaving all days unselected may not repeat
            </p>
          </div>
          <div className="relative">
            <textarea
              key={`textarea-notes-${forEditing}`}
              maxLength={150}
              placeholder="e.g. Pack gym clothes the night before and go straight after work"
              defaultValue={notes}
              onChange={(e) => {
                setNotes(e.target.value);
              }}
              className="w-full bg-neutral-900 border border-neutral-600 rounded-lg pl-3 pr-12 py-2 text-sm text-neutral-100 placeholder-neutral-500 mb-3.5 resize-none outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            ></textarea>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-xs text-neutral-500"
            >
              {/* replace(/\s+/g, " "); removes multiple spaces and replaces them with one */}
              {notes.trim().replace(/\s+/g, " ").length}
              /150
            </span>
          </div>

          <button
            className="w-full bg-neutral-100 text-neutral-900 text-sm font-medium py-2 rounded-lg cursor-pointer transition-colors duration-300 hover:bg-white outline-none focus-visible:ring-2 focus-visible:ring-neutral-500"
            onClick={() => {
              if (forEditing === false) {
                addAHabit();
                return;
              }
              if (forEditing === true) {
                editHandler();
              }
            }}
          >
            {forEditing === true ? "Edit Habit" : "Add Habit"}
          </button>
        </div>
      </div>
    </>
  );
}
export { HiddenForm };
