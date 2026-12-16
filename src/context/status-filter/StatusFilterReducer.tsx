interface StatusFilterState {
  selectedStatus: string;
  selectedGenre: string;
}

type StatusFilterAction =
  | { type: "set-status"; status: string }
  | { type: "set-genre"; genre: string };

function statusFilterReducer(
  currentState: StatusFilterState,
  action: StatusFilterAction,
): StatusFilterState {
  // reducer รับ state เดิมและ action แล้วคืน state ใหม่แบบ immutable
  switch (action.type) {
    case "set-status":
      return { ...currentState, selectedStatus: action.status };
    case "set-genre":
      return { ...currentState, selectedGenre: action.genre };
  }
}

export { statusFilterReducer };
export type { StatusFilterAction, StatusFilterState };