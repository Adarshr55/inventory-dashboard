import { clsx, type ClassValue } from "clsx"
import { twMerge } from "tailwind-merge"
import data from "@/data/inventory.json"

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs))
}
export function getStockStatus(item: any) {
  if (item.quantity_on_hand === 0) return "out_of_stock"
  if (item.quantity_on_hand <= item.reorder_point) return "low_stock"
  return "in_stock"
}
export function getItems(filters: any) {
  return data.filter((item) => {
    const status = getStockStatus(item)

    if (filters.category && item.category !== filters.category) return false
    if (filters.status && status !== filters.status) return false
    if (filters.search && !item.name.toLowerCase().includes(filters.search.toLowerCase())) return false

    return true
  })
}