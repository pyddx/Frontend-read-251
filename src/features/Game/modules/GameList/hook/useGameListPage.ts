import type { GameListPageHook } from "./type";
import type { GameListPage } from "../../../libs/loader/game-loader.type";
import { useLoaderData, useLocation, useNavigation, useSearchParams, type Location } from "react-router";
import { useContext, useEffect } from "react";
import { StatusFilterContext } from "../../../../../context/status-filter/StatusFilterContext";

function useGameListPage(): GameListPageHook {
  // useLoaderData อ่านผลลัพธ์ที่ GameLoader คืนให้ route
  const gameListPage: GameListPage = useLoaderData<GameListPage>();
  // useSearchParams ใช้ URL เป็น source of truth ของ filter
  const [searchParams, setSearchParams] = useSearchParams();
  // Context ใช้ส่งค่าที่เลือกไปแสดงบน Navbar โดยไม่ต้อง prop drilling
  const { setStatus, setGenre } = useContext(StatusFilterContext);

  // อันนี้จะได้ location ปัจจุบัน เป็น object {pathname: string, search: string}
  const pathname: string = useLocation().pathname;

  // แทร็ก location มี 2 state, idle (นิ่ง), loading(ตอน router กำลังเปลี่ยน) ได้ {state: "idle" | "loading", location: Location | undefined }
  // location จะได้เป็น Location object ก็ต่อเมื่อ state เป็น loading เท่านั้น
  const pendingLocation: Location | undefined = useNavigation().location;

  // ระหว่าง navigation ใช้ pending URL เพื่อให้ปุ่ม filter เปลี่ยนสถานะทันที
  const filterParams: URLSearchParams = pendingLocation?.pathname === pathname ? new URLSearchParams(pendingLocation.search) : searchParams;

  function readFilterValues(value: string | null): Array<string> {
    // URL เก็บหลายค่าเป็น comma เช่น status=playing,backlog
    return (value ?? "")
      .split(",")
      .map((option: string): string => option.trim())
      .filter((option: string): boolean => option.length > 0);
  }

  const selectedGenres: Array<string> = readFilterValues(filterParams.get("genre"));
  const selectedStatuses: Array<string> = readFilterValues(filterParams.get("status"));
  const selectedGenreText: string =
    selectedGenres.length > 0 ? selectedGenres.join(", ") : "all";
  const selectedStatusText: string =
    selectedStatuses.length > 0 ? selectedStatuses.join(", ") : "all";

  useEffect(() => {
    // sync ค่า filter จาก URL ไป Context เพื่อให้ Navbar แสดงข้อความเดียวกัน
    setGenre(selectedGenreText);
  }, [selectedGenreText, setGenre]);

  useEffect(() => {
    setStatus(selectedStatusText);
  }, [selectedStatusText, setStatus]);

  function updateFilter(field: "genre" | "status", value: string | null): void {
    // clone URLSearchParams เพื่อไม่แก้ object เดิมโดยตรง
    const nextParams: URLSearchParams = new URLSearchParams(filterParams);

    if (value === null) {
      nextParams.delete(field);
    } else {
      // กดค่าเดิมซ้ำ = ยกเลิกค่าเดิม; กดค่าใหม่ = เพิ่มค่าเข้า list
      const selectedValues: Array<string> = field === "genre" ? selectedGenres : selectedStatuses;
      const normalizedValue: string = value.toLowerCase();
      const nextValues: Array<string> = selectedValues.filter(
        (option: string): boolean => option.toLowerCase() !== normalizedValue,
      );

      if (nextValues.length === selectedValues.length) {
        nextValues.push(value);
      }

      if (nextValues.length === 0) {
        nextParams.delete(field);
      } else {
        nextParams.set(field, nextValues.join(","));
      }
    }

    // setSearchParams เปลี่ยน URL และ Router จะเรียก loader ใหม่โดยอัตโนมัติ
    setSearchParams(nextParams);
  }

  return {
    gameListPage,
    selectedGenres,
    selectedStatuses,
    updateFilter
  }
}

export { useGameListPage };
