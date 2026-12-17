
"use server";

import { createClient } from "@/app/lib/supabase/server";
import { redirect } from "next/navigation";

export async function formhandler(formData: FormData) {
  const supabase = await createClient();

  const fullName = String(formData.get("fullName") ?? "").trim();
  const age = Number(formData.get("age"));
  const className = String(formData.get("class") ?? "");
  const dateOfBirth = String(formData.get("dateOfBirth") ?? "");
  const hobbies = String(formData.get("hobbies") ?? "").trim();
  const mothersName = String(formData.get("mothersName") ?? "").trim();
  const fathersName = String(formData.get("fathersName") ?? "").trim();
  const phone = String(formData.get("phone") ?? "").trim();
  const email = String(formData.get("email") ?? "").trim();

  if (
    !fullName ||
    !Number.isInteger(age) ||
    age < 1 ||
    !className ||
    !dateOfBirth ||
    !mothersName ||
    !fathersName ||
    !phone
  ) {
    throw new Error("Please fill in all required fields correctly.");
  }

  const { error } = await supabase
    .from("Registration")
    .insert({
      fullName,
      age,
      class: className,
      dateOfBirth,
      hobbies,
      mothersName,
      fathersName,
      phone,
      email,
    });

  if (error) {
    console.error("SUPABASE REGISTRATION ERROR:", error.message);
    throw new Error("Registration failed. Please try again.");
  }

  redirect("/Students");
}
