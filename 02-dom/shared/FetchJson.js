const GENEROUS_MS = 10_000;
const IMPOSSIBLE_MS = 1;

const fetchWithTimeout = async (url, timeoutMs) => {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);

try {
  const response = await fetch(url, { signal: controller.signal });

  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }

  return await response.json();

} catch (error) {
  if (error.name === 'AbortError') {
    throw new Error(`Request to ${url} timed out after ${timeoutMs} ms`, { cause: error });
  }
    throw error;

  } finally {
  clearTimeout(timer);     // do not leave a timer running after success
  }
};

const story = await fetchWithTimeout(URL, GENEROUS_MS);
assert.equal(typeof story.title, 'string');

await assert.rejects(
  () => fetchWithTimeout(URL, IMPOSSIBLE_MS),
  (error) => error.message.includes('timed out') && error.cause?.name === 'AbortError',
);

// Fetch a URL and parse the JSON body. Throws on a non-2xx status,
// because fetch itself only throws on network failure (Module 1, lesson 3.6).
// `options` is passed straight to fetch, so callers can include a `signal`.
export const fetchJson = async (url, options = {}) => {
  const response = await fetch(url, options);
  if (!response.ok) {
    throw new Error(`HTTP ${response.status} for ${url}`);
  }
  return response.json();
};

// True when an error came from AbortController.abort(), meaning the request
// was cancelled on purpose and there is nothing to report to the user.
export const isAbortError = (error) => error instanceof DOMException && error.name === 'AbortError';
