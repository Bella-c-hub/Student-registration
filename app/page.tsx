
import { formhandler } from "./action/action";

export default function Register() {
  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-5">

      <form
        action={formhandler}
        className="bg-white w-full max-w-2xl p-8 rounded-xl space-y-4"
      >
        <h1 className="text-3xl font-bold text-center text-blue-700">
          Student Registration
        </h1>

        <p className="text-center text-black">
          Fill in the student's information below.
        </p>

        <div>
          <label className="text-black font-medium">Full Name</label>
          <input
            type="text"
            name="fullName"
            required
            placeholder="Enter full name"
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-black font-medium">Age</label>
            <input
              type="number"
              name="age"
              required
              min="1"
              className="w-full border p-3 rounded-lg text-black"
            />
          </div>

          <div>
            <label className="text-black font-medium">Class</label>
            <select
              name="class"
              required
              defaultValue=""
              className="w-full border p-3 rounded-lg text-black"
            >
              <option value="" disabled>Select class</option>
              <option value="JSS 1">JSS 1</option>
              <option value="JSS 2">JSS 2</option>
              <option value="JSS 3">JSS 3</option>
              <option value="SS 1">SS 1</option>
              <option value="SS 2">SS 2</option>
              <option value="SS 3">SS 3</option>
            </select>
          </div>
        </div>

        <div>
          <label className="text-black font-medium">Date of Birth</label>
          <input
            type="date"
            name="dateOfBirth"
            required
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div>
          <label className="text-black font-medium">Hobbies</label>
          <textarea
            name="hobbies"
            rows={3}
            placeholder="Enter hobbies"
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div>
          <label className="text-black font-medium">Mother's Name</label>
          <input
            type="text"
            name="mothersName"
            required
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div>
          <label className="text-black font-medium">Father's Name</label>
          <input
            type="text"
            name="fathersName"
            required
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div>
          <label className="text-black font-medium">Phone Number</label>
          <input
            type="tel"
            name="phone"
            required
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <div>
          <label className="text-black font-medium">Email Address</label>
          <input
            type="email"
            name="email"
            className="w-full border p-3 rounded-lg text-black"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white p-3 mt-4 rounded-lg hover:bg-blue-700 transition"
        >
          Submit Registration
        </button>

      </form>
    </div>
  );
}
