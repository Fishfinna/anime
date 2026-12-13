const MIRURO_BASE = import.meta.env.VITE_MIRURO_BASE || "/miruro";

const USER_AGENT =
  "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36";

export interface Anime {
  id: string;
  watchId: string;
  title: string;
  englishTitle?: string;
  romajiTitle?: string;
  anilistId?: string;
  malId?: string;
}

export interface Episode {
  number: number;
  id: string;
}

export interface EpisodeVariables {
  showId: string;
  episodeString: string;
  translationType: "sub" | "dub";
}

async function fetchMiruroPage(path: string): Promise<string> {
  const response = await fetch(`${MIRURO_BASE}${path}`, {
    headers: {
      Accept: "text/html",
    },
  });

  if (!response.ok) {
    throw new Error(
      `Miruro request failed: ${response.status} ${response.statusText}`,
    );
  }

  return response.text();
}

/**
 * Extracts a quoted JavaScript property.
 * Handles ordinary escaped quotes.
 */
function getStringProperty(
  source: string,
  property: string,
): string | undefined {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  const match = source.match(
    new RegExp(`${escaped}\\s*:\\s*"((?:\\\\.|[^"\\\\])*)"`),
  );

  if (!match) return undefined;

  return match[1].replace(/\\"/g, '"').replace(/\\\\/g, "\\");
}

/**
 * Extracts an ID from an array such as:
 * anilist:["123"]
 */
function getArrayId(source: string, property: string): string | undefined {
  const escaped = property.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return source.match(new RegExp(`${escaped}\\s*:\\s*\\[\\s*"([^"]+)"`))?.[1];
}

/**
 * Finds the items array in Miruro's embedded page data.
 *
 * This is a lightweight parser for the page structure shown in
 * the supplied ani-cli reference. It is not a general JavaScript parser.
 */
function extractSearchObjects(html: string): string[] {
  const marker = "items:[";
  const start = html.indexOf(marker);

  if (start === -1) return [];

  const arrayStart = start + marker.length;
  const objects: string[] = [];

  let depth = 0;
  let objectStart = -1;
  let inString = false;
  let escaped = false;

  for (let i = arrayStart; i < html.length; i++) {
    const char = html[i];

    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (char === "\\") {
        escaped = true;
      } else if (char === '"') {
        inString = false;
      }
      continue;
    }

    if (char === '"') {
      inString = true;
      continue;
    }

    if (char === "{") {
      if (depth === 0) objectStart = i;
      depth++;
    } else if (char === "}") {
      depth--;

      if (depth === 0 && objectStart !== -1) {
        objects.push(html.slice(objectStart, i + 1));
        objectStart = -1;
      }
    } else if (char === "]" && depth === 0) {
      break;
    }
  }

  return objects;
}

function parseAnimeObject(source: string): Anime | null {
  const id = getStringProperty(source, "id");

  if (!id) return null;

  const englishTitle = getStringProperty(source, "english");
  const romajiTitle = getStringProperty(source, "romaji");

  const anilistId = getArrayId(source, "anilist");
  const malId = getArrayId(source, "mal");

  const title = englishTitle || romajiTitle || id;

  return {
    id,
    watchId: id,
    title,
    englishTitle,
    romajiTitle,
    anilistId,
    malId,
  };
}

/**
 * Search Miruro.
 */
export async function searchAnime(query: string): Promise<Anime[]> {
  const trimmedQuery = query.trim();

  if (!trimmedQuery) return [];

  const html = await fetchMiruroPage(
    `/search?q=${encodeURIComponent(trimmedQuery)}`,
  );

  return extractSearchObjects(html)
    .map(parseAnimeObject)
    .filter((anime): anime is Anime => anime !== null);
}

/**
 * Retrieve available episode numbers.
 *
 * Miruro exposes episode numbers in its watch page data.
 */
export async function fetchShowEpisodes(showId: string): Promise<Episode[]> {
  if (!showId) return [];

  const html = await fetchMiruroPage(
    `/watch/${encodeURIComponent(showId)}/x?ep=1`,
  );

  const matches = html.matchAll(
    /[,{;]number:([0-9]+(?:\.[0-9]+)?)|\.number=([0-9]+(?:\.[0-9]+)?)/g,
  );

  const numbers = new Set<number>();

  for (const match of matches) {
    const number = Number(match[1] ?? match[2]);

    if (Number.isFinite(number)) {
      numbers.add(number);
    }
  }

  return [...numbers]
    .sort((a, b) => a - b)
    .map((number) => ({
      number,
      id: String(number),
    }));
}

/**
 * Fetch the Miruro page containing a particular episode.
 *
 * The decoder/parser will extract tracks, servers and streams
 * from this HTML in the next step.
 */
export async function fetchEpisodePage(
  variables: EpisodeVariables,
): Promise<string> {
  const { showId, episodeString } = variables;

  if (!showId || !episodeString) {
    throw new Error("A show ID and episode number are required.");
  }

  return fetchMiruroPage(
    `/watch/${encodeURIComponent(showId)}/x?ep=${encodeURIComponent(episodeString)}`,
  );
}

/**
 * Compatibility helper for callers that need the show page.
 *
 * Miruro's supplied reference does not show a separate GraphQL
 * show-details endpoint. Search results are the source of metadata.
 */
export async function getShow(showId: string): Promise<Anime | null> {
  if (!showId) return null;

  const results = await searchAnime(showId);

  return results.find((anime) => anime.watchId === showId) ?? null;
}
