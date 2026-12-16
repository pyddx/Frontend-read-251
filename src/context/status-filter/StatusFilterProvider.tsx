import {
  useCallback,
  useMemo,
  useReducer,
  type ReactElement,
  type ReactNode,
} from "react";
import { StatusFilterContext } from "./StatusFilterContext";
import type { StatusFilterContextValue } from "./StatusFilterContext";
import { statusFilterReducer } from "./StatusFilterReducer";
import type { StatusFilterState } from "./StatusFilterReducer";

const INITIAL_STATUS_FILTER: StatusFilterState = {
  selectedStatus: "all",
  selectedGenre: "all",
};

function StatusFilterProvider({
  children,
}: {
  children: ReactNode;
}): ReactElement {
  // useReducer รวม selectedStatus และ selectedGenre ใน state เดียว
  const [filterState, dispatch] = useReducer(
    statusFilterReducer,
    INITIAL_STATUS_FILTER,
  );

  const setStatus = useCallback((status: string): void => {
    dispatch({ type: "set-status", status });
  }, []);

  const setGenre = useCallback((genre: string): void => {
    dispatch({ type: "set-genre", genre });
  }, []);

  const contextValue: StatusFilterContextValue = useMemo(
    () => ({
      selectedStatus: filterState.selectedStatus,
      selectedGenre: filterState.selectedGenre,
      setStatus,
      setGenre,
    }),
    [filterState, setGenre, setStatus],
  );

  return (
    // React 19 ใช้ <Context value> เป็น provider โดยตรง
    <StatusFilterContext value={contextValue}>
      {children}
    </StatusFilterContext>
  );
}

export { StatusFilterProvider };