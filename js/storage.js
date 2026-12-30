/* ==========================================================================
   Persistent LocalStorage Manager
   Handles completion progress, bookmarks, personal notes, flashcard mastery,
   theme preference, and JSON export/import backups.
   ========================================================================== */
(function () {
  const STORAGE_KEY = "ptit_ki2_study_hub_v1";

  const defaultState = () => ({
    theme: "light",
    done: {},         // { "recsys:ch1": true, ... }
    bookmarks: {},    // { "recsys:ch1": { subjectId, tab, anchorId, title, type, savedAt } }
    notes: {},        // { "recsys:ch1": "user personal note" }
    flashcards: {},   // { "recsys:fc-1": "known" | "review" }
    mcqHistory: {}    // { "recsys:mcq-1": selectedIndex }
  });

  function load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultState();
      const parsed = JSON.parse(raw);
      return Object.assign(defaultState(), parsed);
    } catch (e) {
      return defaultState();
    }
  }

  let state = load();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn("Unable to persist state to localStorage:", e);
    }
  }

  window.StudyStorage = {
    getTheme() { return state.theme || "light"; },
    setTheme(t) { state.theme = t; save(); },

    isDone(key) { return !!state.done[key]; },
    toggleDone(key) {
      if (state.done[key]) delete state.done[key];
      else state.done[key] = true;
      save();
      return !!state.done[key];
    },
    getDoneMap() { return state.done; },

    isBookmarked(key) { return !!state.bookmarks[key]; },
    toggleBookmark(key, meta) {
      if (state.bookmarks[key]) {
        delete state.bookmarks[key];
        save();
        return false;
      } else {
        state.bookmarks[key] = Object.assign({ savedAt: Date.now() }, meta);
        save();
        return true;
      }
    },
    getBookmarks() {
      return Object.entries(state.bookmarks)
        .map(([key, val]) => Object.assign({ key }, val))
        .sort((a, b) => (b.savedAt || 0) - (a.savedAt || 0));
    },
    getBookmarkCount() { return Object.keys(state.bookmarks).length; },

    getNote(key) { return state.notes[key] || ""; },
    setNote(key, text) {
      const trimmed = (text || "").trim();
      if (!trimmed) delete state.notes[key];
      else state.notes[key] = text;
      save();
    },
    getAllNotes() {
      return Object.entries(state.notes).map(([key, text]) => ({ key, text }));
    },

    getFlashcardStatus(key) { return state.flashcards[key] || "new"; },
    setFlashcardStatus(key, status) {
      state.flashcards[key] = status;
      save();
    },

    getMcqAnswer(key) {
      return typeof state.mcqHistory[key] === "number" ? state.mcqHistory[key] : null;
    },
    setMcqAnswer(key, idx) {
      state.mcqHistory[key] = idx;
      save();
    },
    clearSubjectMcq(subjectId) {
      const prefix = subjectId + ":";
      Object.keys(state.mcqHistory).forEach((k) => {
        if (k.startsWith(prefix)) delete state.mcqHistory[k];
      });
      save();
    },

    getSubjectProgress(subject) {
      if (!subject) return { done: 0, total: 0, pct: 0 };
      const keys = [];
      (subject.theoryChapters || []).forEach((c) => keys.push(`${subject.id}:theory:${c.id}`));
      (subject.exerciseGuides || []).forEach((e) => keys.push(`${subject.id}:ex:${e.id}`));
      const total = keys.length;
      const done = keys.filter((k) => !!state.done[k]).length;
      return { done, total, pct: total ? Math.round((done / total) * 100) : 0 };
    },

    exportJSON() {
      return JSON.stringify(state, null, 2);
    },
    importJSON(jsonStr) {
      const parsed = JSON.parse(jsonStr);
      state = Object.assign(defaultState(), parsed);
      save();
      return true;
    },
    resetAll() {
      state = defaultState();
      save();
    }
  };
})();
