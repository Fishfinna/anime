import {
  Context,
  createContext,
  createSignal,
  onMount,
  createEffect,
} from "solid-js";
import { Title } from "../types/titles";
import { Mode, SearchType, Settings } from "../types/settings";
import { WatchLog } from "../types/watchLog";

export const SettingsContext = createContext() as Context<Settings>;

export function SettingsProvider(props: { children: any }) {
  const [mode, setMode] = createSignal<Mode>(Mode.none);
  const [titles, setTitles] = createSignal<Title[]>([]);
  const [currentTitle, setCurrentTitle] = createSignal<Title | undefined>();
  const [isDub, setIsDub] = createSignal<boolean>(false);
  const [episodeNumber, setEpisodeNumber] = createSignal<string | undefined>();
  const [timestamp, setTimestamp] = createSignal<number | undefined>(0);
  const [searchTerm, setSearchTerm] = createSignal<string | undefined>();
  const [searchType, setSearchType] = createSignal<SearchType | undefined>();
  const [page, setPage] = createSignal<number>(1);
  const [watchLog, setWatchLog] = createSignal<WatchLog[]>([]);

  let initialized = false;

  onMount(() => {
    try {
      const savedSettings = localStorage.getItem("settings");

      if (savedSettings) {
        const parsed = JSON.parse(savedSettings);

        setMode(parsed.mode ?? Mode.none);
        setTitles(Array.isArray(parsed.titles) ? parsed.titles : []);
        setCurrentTitle(parsed.currentTitle ?? undefined);
        setIsDub(parsed.isDub ?? false);
        setEpisodeNumber(parsed.episodeNumber ?? undefined);
        setTimestamp(parsed.timestamp ?? 0);
        setSearchTerm(parsed.searchTerm ?? undefined);
        setSearchType(parsed.searchType ?? SearchType.text);
        setPage(
          typeof parsed.page === "number" && parsed.page > 0 ? parsed.page : 1,
        );
        setWatchLog(Array.isArray(parsed.watchLog) ? parsed.watchLog : []);
      }
    } catch (err) {
      console.error("Failed to load saved settings", err);
    } finally {
      initialized = true;
    }
  });

  createEffect(() => {
    if (!initialized) return;

    const settings = {
      mode: mode(),
      titles: titles(),
      currentTitle: currentTitle(),
      isDub: isDub(),
      episodeNumber: episodeNumber(),
      timestamp: timestamp(),
      searchTerm: searchTerm(),
      searchType: searchType(),
      page: page(),
      watchLog: watchLog(),
    };

    try {
      localStorage.setItem("settings", JSON.stringify(settings));
    } catch (err) {
      console.error("Failed to save settings", err);
    }
  });

  return (
    <SettingsContext.Provider
      value={{
        mode,
        setMode,
        titles,
        setTitles,
        currentTitle,
        setCurrentTitle,
        isDub,
        setIsDub,
        episodeNumber,
        setEpisodeNumber,
        timestamp,
        setTimestamp,
        searchTerm,
        setSearchTerm,
        searchType,
        setSearchType,
        page,
        setPage,
        watchLog,
        setWatchLog,
      }}
    >
      {props.children}
    </SettingsContext.Provider>
  );
}
