import { connection } from "next/server";
import { redirect } from "next/navigation";
import { createClient } from "@/app/lib/supabase/server";
import Link from "next/link";
import { Suspense } from "react";

export default function StudentsPage() {
  return (
    <Suspense fallback={<p className="p-8">Loading students...</p>}>
      <StudentsContent />
    </Suspense>
  );
}

async function StudentsContent() {
    await connection();
  const supabase = await createClient();

const {
  data: { user },
} = await supabase.auth.getUser();

if (!user) {
  redirect("/login");
}

  const { data: students, error } = await supabase
    .from("Registration")
    .select("id, class")
    .order("id", { ascending: false });

  if (error) {
    return (
      <main className="p-8">
        <h1 className="text-2xl font-bold text-red-600">
          Error loading students
        </h1>
        <p>{error.message}</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gray-100 p-6 md:p-10">
      <div className="max-w-6xl mx-auto">

        <div className="flex flex-col md:flex-row justify-between gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Registered Students
            </h1>

            <p className="text-gray-500 mt-2">
              Manage all registered students.
            </p>
          </div>

          <Link
            href="/"
            className="bg-blue-700 text-white px-5 py-2 rounded-lg hover:bg-blue-800 text-center font-semibold"
          >
            Register New Student
          </Link>
        </div>

        <div className="bg-white rounded-xl shadow p-6 mb-8">
          <p className="text-gray-500">Total Registered Students</p>

          <h2 className="text-4xl font-bold text-blue-700 mt-2">
            {students?.length || 0}
          </h2>
        </div>

        <div className="bg-white rounded-xl shadow overflow-x-auto">
          <table className="w-full text-left">

            <thead className="bg-blue-900 text-white">
              <tr>
                <th className="p-4">Registration ID</th>
                <th className="p-4">Class</th>
                <th className="p-4">Action</th>
              </tr>
            </thead>

            <tbody>
              {students && students.length > 0 ? (
                students.map((student) => (
                  <tr
                    key={student.id}
                    className="border-b hover:bg-gray-50"
                  >
                    <td className="p-4 font-medium text-gray-800">
                      {student.id}
                    </td>

                    <td className="p-4 text-gray-600">
                      {student.class}
                    </td>

                    <td className="p-4 text-blue-700 font-semibold hover:underline">
                      <Link href={`/Students/${student.id}`}>
                        View Details
                      </Link>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={3} className="p-8 text-center text-gray-500">
                    No students have registered yet.
                  </td>
                </tr>
              )}
            </tbody>

          </table>
        </div>
      </div>
    </main>
  );
}
