import { api } from "@/lib/data/api";


export interface DoctorShop {
  id: string;
  consultationFee: number | string;
  doctor: {
    id: string;
    name: string;
    specialization: string;
    qualification: string;
    experience: number;
  };
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export function getDoctorsByShopId(shopId: string) {
  return api<ApiResponse<DoctorShop[]>>(
    `/doctor-shops/shop/${shopId}/doctors`
  );
}
