import { Suspense } from "react";
import { createClient } from "@/app/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { connection } from "next/server";
import Link from "next/link";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

async function EditStudentContent({ params }: PageProps) {
  await connection();

  const { id } = await params;
  const studentId = Number(id);

  if (!Number.isInteger(studentId) || studentId <= 0) {
    notFound();
  }

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: student, error } = await supabase
    .from("Registration")
    .select("*")
    .eq("id", studentId)
    .single();

  if (error || !student) {
    notFound();
  }

  async function updateStudent(formData: FormData) {
    "use server";

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/login");
    }

    const fullName = String(formData.get("fullName") || "");
    const age = Number(formData.get("age"));
    const studentClass = String(formData.get("class") || "");
    const dateOfBirth = String(formData.get("dateOfBirth") || "");
    const hobbies = String(formData.get("hobbies") || "");
    const mothersName = String(formData.get("mothersName") || "");
    const fathersName = String(formData.get("fathersName") || "");
    const phone = String(formData.get("phone") || "");
    const email = String(formData.get("email") || "");

    if (
      !fullName.trim() ||
      !Number.isFinite(age) ||
      age <= 0 ||
      !studentClass ||
      !dateOfBirth
    ) {
      throw new Error("Please provide valid student information.");
    }

    const { error } = await supabase
      .from("Registration")
      .update({
        fullName,
        age,
        class: studentClass,
        dateOfBirth,
        hobbies,
        mothersName,
        fathersName,
        phone,
        email,
      })
      .eq("id", studentId);

    if (error) {
      throw new Error(error.message);
    }

    redirect(`/Students/${studentId}`);
  }

  
  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-3xl mx-auto">

        <Link
          href={`/Students/${studentId}`}
          className="text-blue-700 font-semibold hover:underline"
        >
          ← Back to Student Details
        </Link>

        <div className="mt-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Update Student
          </h1>

          <p className="text-gray-500 mt-2">
            Edit the student's registration information.
          </p>
        </div>

        <form
          action={updateStudent}
          className="bg-white rounded-2xl shadow p-6 md:p-8 space-y-5"
        >

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Full Name
            </label>
            <input
              name="fullName"
              defaultValue={student.fullName || ""}
              required
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Age
            </label>
            <input
              name="age"
              type="number"
              defaultValue={student.age || ""}
              required
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Class
            </label>
            <select
              name="class"
              defaultValue={student.class || ""}
              required
              className="w-full border rounded-lg p-3 text-blue-500"
            >
              <option value="">Select Class</option>
              <option value="JSS1">JSS1</option>
              <option value="JSS2">JSS2</option>
              <option value="JSS3">JSS3</option>
              <option value="SS1">SS1</option>
              <option value="SS2">SS2</option>
              <option value="SS3">SS3</option>
            </select>
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Date of Birth
            </label>
            <input
              name="dateOfBirth"
              type="date"
              defaultValue={student.dateOfBirth || ""}
              required
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Hobbies
            </label>
            <input
              name="hobbies"
              defaultValue={student.hobbies || ""}
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Mother's Name
            </label>
            <input
              name="mothersName"
              defaultValue={student.mothersName || ""}
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Father's Name
            </label>
            <input
              name="fathersName"
              defaultValue={student.fathersName || ""}
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Phone Number
            </label>
            <input
              name="phone"
              defaultValue={student.phone || ""}
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <div>
            <label className="block font-semibold mb-2 text-blue-700">
              Email
            </label>
            <input
              name="email"
              type="email"
              defaultValue={student.email || ""}
              className="w-full border rounded-lg p-3 text-blue-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 rounded-lg transition"
          >
            Save Changes
          </button>

        </form>
      </div>
    </main>
  );
}
export default function EditStudent({ params }: PageProps) {
  return (
    <Suspense fallback={<p>Loading student details...</p>}>
      <EditStudentContent params={params} />
    </Suspense>
  );
}
