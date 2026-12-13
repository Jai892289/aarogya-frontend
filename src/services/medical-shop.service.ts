import { api } from "@/lib/data/api";
import type { MedicalShop } from "@/types/shop";

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export function getMedicalShopById(id: string) {
  return api<ApiResponse<MedicalShop>>(`/medical-shops/${id}`);
}