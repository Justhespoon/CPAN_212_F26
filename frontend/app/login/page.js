"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

import { authService } from "../services/authService";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const login = async (e) => {
    // Prevent the form from reloading the page when submitted.
    e.preventDefault();

    // Send the entered credentials to the authentication service.

    // Show the service's error and stop if authentication failed.

    // Save the authentication token and user details for later use.

    // Redirect to the home page after a successful login.

  };

  return (
    <div
      className="
      flex
      min-h-screen
      items-center
      justify-center
      bg-gray-100"
    >
      <form
        onSubmit={login}
        className="
        w-96
        rounded-lg
        bg-white
        p-6
        shadow"
      >
        <h1
          className="
          mb-4
          text-2xl
          font-bold"
        >
          Login
        </h1>

        <input
          className="
          mb-3
          w-full
          rounded
          border
          p-2"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          className="
          mb-3
          w-full
          rounded
          border
          p-2"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          className="
          w-full
          rounded
          bg-blue-600
          p-2
          text-white"
        >
          Login
        </button>

        <p className="mt-4 text-center text-sm"> Don&apos;t have an account?{" "}
          <button
            type="button"
            onClick={() => router.push("/register")}
            className="font-semibold text-blue-600 hover:underline"
          >
            Register
          </button>
        </p>
      </form>
    </div>
  );
}
