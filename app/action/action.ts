"use server";

import { createClient } from "@/app/lib/supabase/server";
import { redirect } from "next/navigation";

export const formhandler = async (formData: FormData) => {
  console.log("FORM SUBMITTED!");

  const supabase = await createClient();
  const fullname = formData.get("fullName");
  const age = formData.get("age");
  const className = formData.get("class");
  const dateofbirth = formData.get("dateOfBirth");
  const hobbies = formData.get("hobbies");
  const mothername = formData.get("mothersName");
  const fathername = formData.get("fathersName");
  const phone = formData.get("phone");
  const email = formData.get("email");

  console.log("FORM DATA:", {
    fullname,
    age,
    className,
    dateofbirth,
    hobbies,
    mothername,
    fathername,
    phone,
    email,
  });

 const { error } = await supabase
  .from("Registration")
  .insert({
    fullName: fullname,
    age: Number(age),
    class: className,
    dateOfBirth: dateofbirth,
    hobbies: hobbies,
    mothersName: mothername,
    fathersName: fathername,
    phone: phone,
    email: email,
  });

// if (error) {
//   console.log("SUPABASE ERROR:", error);
//   throw new Error(error.message);
// }

console.log("STUDENT REGISTERED SUCCESSFULLY!");

redirect("/Students");
};
