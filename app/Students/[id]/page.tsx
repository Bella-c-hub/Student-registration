import { connection } from "next/server";
import { createClient } from "@/app/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import Link from "next/link";
import { Suspense } from "react";

interface PageProps {
  params: Promise<{
    id: string;
  }>;
}

export default function StudentDetails({ params }: PageProps) {
  return (
    <Suspense fallback={<p className="p-8">Loading student details...</p>}>
      <StudentDetailsContent params={params} />
    </Suspense>
  );
}

async function StudentDetailsContent({ params }: PageProps) {
  const { id } = await params;
  const studentId = Number(id);

  if (!Number.isInteger(studentId) || studentId <= 0) {
    notFound();
  }

await connection();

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

  // DELETE STUDENT
  async function deleteStudent() {
    "use server";

    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      redirect("/login");
    }

    const { error } = await supabase
      .from("Registration")
      .delete()
      .eq("id", studentId);

    if (error) {
      throw new Error(error.message);
    }

    redirect("/Students");
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-4xl mx-auto">

        <Link
          href="/Students"
          className="text-blue-700 font-semibold hover:underline"
        >
          ← Back to Students
        </Link>

        <div className="mt-8 mb-6">
          <h1 className="text-3xl font-bold text-gray-800">
            Student Profile
          </h1>

          <p className="text-gray-500 mt-2">
            Complete student registration information.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">

          <div className="border-b pb-5 mb-6">
            <h2 className="text-2xl font-bold text-blue-900">
              {student.fullName}
            </h2>

            <p className="text-gray-500 mt-1">
              {student.class}
            </p>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Personal Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-500 text-sm">Full Name</p>
              <p className="font-semibold text-gray-800">
                {student.fullName}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Age</p>
              <p className="font-semibold text-gray-800">
                {student.age}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Class</p>
              <p className="font-semibold text-gray-800">
                {student.class}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Date of Birth</p>
              <p className="font-semibold text-gray-800">
                {student.dateOfBirth}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Hobbies</p>
              <p className="font-semibold text-gray-800">
                {student.hobbies}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Email</p>
              <p className="font-semibold text-gray-800">
                {student.email}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Phone Number</p>
              <p className="font-semibold text-gray-800">
                {student.phone}
              </p>
            </div>

          </div>

          <hr className="my-8" />

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Parent / Guardian Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-500 text-sm">Mother's Name</p>
              <p className="font-semibold text-gray-800">
                {student.mothersName}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Father's Name</p>
              <p className="font-semibold text-gray-800">
                {student.fathersName}
              </p>
            </div>

          </div>

          <hr className="my-8" />

          {/* UPDATE AND DELETE BUTTONS */}

          <div className="flex flex-col sm:flex-row gap-4">

            <Link
              href={`/Students/${student.id}/edit`}
              className="flex-1 text-center bg-blue-700 hover:bg-blue-800 text-white font-semibold py-3 px-6 rounded-lg transition"
            >
              Update Student
            </Link>

            <form
              action={deleteStudent}
              className="flex-1"
              onSubmit={undefined}
            >
              <button
                type="submit"
                onClick={undefined}
                className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 px-6 rounded-lg transition"
              >
                Delete Student
              </button>
            </form>

          </div>

        </div>
      </div>
    </main>
  );
}
