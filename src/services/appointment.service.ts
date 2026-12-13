import { api } from "@/lib/data/api";

export function createAppointment(data: {
  patientId: string;
  doctorShopId: string;
  appointmentAt: string;
  age: number;
  reason: string;
}) {
  return api("/appointments", {
    method: "POST",
    body: JSON.stringify(data),
  });
}