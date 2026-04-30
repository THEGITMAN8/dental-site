"use server";

export type BookAppointmentInput = {
  serviceId: string;
  date: string;
  time: string;
  name: string;
  email: string;
  phone: string;
};

export async function bookAppointment(input: BookAppointmentInput) {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { ok: true as const };
}
