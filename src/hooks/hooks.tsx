import { type TypedUseSelectorHook, useDispatch, useSelector } from "react-redux";
import type { RootState, AppDispatch } from "../store/store";
import { useSearchParams } from "react-router-dom";

export const useAppDispatch = () => useDispatch<AppDispatch>();
export const useAppSelector: TypedUseSelectorHook<RootState> = useSelector;

export const useFilters = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  
  const category = searchParams.get("category") || "all";
  const sortOrder = (searchParams.get("sort") as "asc" | "desc") || "asc";
  const page = parseInt(searchParams.get("page") || "1");

  const setFilters = (updates: { 
    category?: string; 
    sortOrder?: "asc" | "desc"; 
    page?: number 
  }) => {
    const params = new URLSearchParams(searchParams);
    
    if (updates.category !== undefined) {
      if (updates.category === "all") {
        params.delete("category");
      } else {
        params.set("category", updates.category);
      }
    }
    
    if (updates.sortOrder !== undefined) {
      if (updates.sortOrder === "asc") {
        params.delete("sort");
      } else {
        params.set("sort", updates.sortOrder);
      }
    }
    
    if (updates.page !== undefined) {
      if (updates.page === 1) {
        params.delete("page");
      } else {
        params.set("page", updates.page.toString());
      }
    }
    
    setSearchParams(params);
  };

  return { category, sortOrder, page, setFilters };
};