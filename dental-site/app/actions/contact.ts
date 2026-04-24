"use server";

export type ContactInput = {
  name: string;
  email: string;
  message: string;
};

export async function sendContactMessage(input: ContactInput) {
  void input;
  await new Promise((resolve) => setTimeout(resolve, 500));
  return { ok: true as const };
}
