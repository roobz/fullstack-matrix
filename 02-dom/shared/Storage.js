// Read a JSON value from localStorage. Returns `fallback` when the key is
// missing, the stored text is not valid JSON, or storage is unavailable.
export const loadJson = (key, fallback) => {
  try {
    const text = localStorage.getItem(key);
    return text === null ? fallback : JSON.parse(text);
  } catch {
    return fallback;
  }
};

// Write a value to localStorage as JSON. Returns false if the browser refused
// (storage full, or blocked by privacy settings), so the caller can tell the user.
export const saveJson = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch {
    return false;
  }
};
