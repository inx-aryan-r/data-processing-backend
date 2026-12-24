// "use client";

// import { useState } from "react";
// import { useRouter } from "next/navigation";
// import Link from "next/link";
// import { signIn } from "next-auth/react";

// export default function LoginPage() {

//   // const { refreshCurrentUser } = useAuth();

//   const [formData, setFormData] = useState({
//     email: "",
//     password: "",
//   });

//   const router = useRouter();

//   const [loading, setLoading] = useState(false);
//   const [error, setError] = useState("");

//   const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
//     const { name, value } = e.target;

//     setFormData((prev) => ({
//       ...prev,
//       [name]: value,
//     }));
//   };

//   const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
//   e.preventDefault();

//   setLoading(true);
//   setError("");
//   let res: any
//   try {
//     // const temp = new FormData();
//     // temp.append("email", formData.email)
//     // temp.append("password", formData.password)
//     console.error("not reachable")
//     debugger
//     res = await signIn("credentials", {email: formData.email, password: formData.password});
//     console.log(res, 'res in try')
//     console.error(typeof res, "in try")
//     console.error(typeof res === "object" && res?.error ? res.error : "undefined behaviour", 'in try')
//   } catch (err: any) {
//     console.error("Login error:", err);
//     console.error(typeof res, "in try")
//     console.error(typeof res === "object" && res?.error ? res.error : "undefined behaviour", 'in try')

//     setError(
//       err.response?.data?.message ||
//         err.message ||
//         "Login failed. Please try again.",
//     );
//   } finally {
//     setLoading(false);
//   }
// };

//   return (
//     <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
//       <form
//         onSubmit={handleSubmit}
//         className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-md"
//       >
//         <h1 className="text-center text-2xl font-bold text-gray-900">Login</h1>

//         <div>
//           <label htmlFor="email" className="mb-1 block text-sm font-medium">
//             Email
//           </label>

//           <input
//             id="email"
//             name="email"
//             type="email"
//             value={formData.email}
//             onChange={handleChange}
//             required
//             className="w-full rounded-md border p-2"
//             placeholder="Enter email"
//           />
//         </div>

//         <div>
//           <label htmlFor="password" className="mb-1 block text-sm font-medium">
//             Password
//           </label>

//           <input
//             id="password"
//             name="password"
//             type="password"
//             value={formData.password}
//             onChange={handleChange}
//             required
//             className="w-full rounded-md border p-2"
//             placeholder="Enter password"
//           />
//         </div>

//         {error && <p className="text-sm text-red-600">{error}</p>}

//         <button
//           type="submit"
//           disabled={loading}
//           className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
//         >
//           {loading ? "Logging in..." : "Login"}
//         </button>

//         <p className="text-center text-sm text-gray-600">
//           Don't have an account?{" "}
//           <Link
//             href="/register"
//             className="font-medium text-blue-600 hover:underline"
//           >
//             Register
//           </Link>
//         </p>
//       </form>
//     </main>
//   );
// }


"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { signIn } from "next-auth/react";

export default function LoginPage() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });

  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    setLoading(true);
    setError("");

    try {
      const res = await signIn("credentials", {
        email: formData.email,
        password: formData.password,
        redirect: false,
      });

      console.log("NextAuth signIn response:", res);

      if (res?.error) {
        setError("Invalid email or password.");
        return;
      }

      if (res?.ok) {
        router.replace("/dashboard");
        router.refresh();
      }
    } catch (err: any) {
      console.error("Login error:", err);

      setError(
        err.message || "Login failed. Please try again.",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-100 px-4">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md space-y-5 rounded-xl bg-white p-8 shadow-md"
      >
        <h1 className="text-center text-2xl font-bold text-gray-900">
          Login
        </h1>

        <div>
          <label htmlFor="email" className="mb-1 block text-sm font-medium">
            Email
          </label>

          <input
            id="email"
            name="email"
            type="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full rounded-md border p-2"
            placeholder="Enter email"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block text-sm font-medium">
            Password
          </label>

          <input
            id="password"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
            className="w-full rounded-md border p-2"
            placeholder="Enter password"
          />
        </div>

        {error && <p className="text-sm text-red-600">{error}</p>}

        <button
          type="submit"
          disabled={loading}
          className="w-full rounded-md bg-blue-600 py-2 text-white hover:bg-blue-700 disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <p className="text-center text-sm text-gray-600">
          Don't have an account?{" "}
          <Link
            href="/register"
            className="font-medium text-blue-600 hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </main>
  );
}