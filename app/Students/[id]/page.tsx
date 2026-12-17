
import { createClient } from "@/app/lib/supabase/server";
import { notFound } from "next/navigation";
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

  if (!/^\d+$/.test(id)) {
    notFound();
  }

  const supabase = await createClient();

  const { data: student, error } = await supabase
    .from("Registration")
    .select("id, class")
    .eq("id", id)
    .maybeSingle();

  if (error) {
    return (
      <div className="p-10">
        <h1 className="text-red-600 text-2xl">
          Error loading student
        </h1>
        <p>{error.message}</p>
      </div>
    );
  }

  if (!student) {
    notFound();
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
            Student registration information.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow p-6 md:p-8">

          <div className="border-b pb-5 mb-6">
            <h2 className="text-2xl font-bold text-blue-900">
              Student #{student.id}
            </h2>

            <p className="text-gray-500 mt-1">
              {student.class}
            </p>
          </div>

          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Registration Information
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

            <div>
              <p className="text-gray-500 text-sm">Registration ID</p>
              <p className="font-semibold text-gray-800">
                {student.id}
              </p>
            </div>

            <div>
              <p className="text-gray-500 text-sm">Class</p>
              <p className="font-semibold text-gray-800">
                {student.class}
              </p>
            </div>

          </div>

        </div>
      </div>
    </main>
  );
}
