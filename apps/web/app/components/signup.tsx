"use client";

import axios from "axios";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function Signup() {
    const router = useRouter();

    const [username, setUsername] = useState("");
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const [showPassword, setShowPassword] = useState(false);

    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSignup(e: React.FormEvent) {
        e.preventDefault();

        setLoading(true);
        setError("");

        try {
            const response = await axios.post("http://localhost:3001/auth/signup", {
                username,
                email,
                password,
            });

            localStorage.setItem("token", response.data.token);

            router.push("/");

        } catch (err: any) {
            setError(err.response?.data?.message || "Something went wrong.");
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen bg-white flex items-center justify-center px-4">
            <div className="w-full max-w-md rounded-2xl bg-[#ff6469] p-10">

                <h1 className="text-5xl font-bold text-white">
                    Sign Up
                </h1>

                <p className="mt-2 mb-8 text-white text-lg">
                    Create your account to continue.
                </p>

                <form onSubmit={handleSignup} className="space-y-5">

                    <input
                        type="text"
                        placeholder="Username"
                        value={username}
                        onChange={(e) => setUsername(e.target.value)}
                        className="w-full rounded-xl bg-white px-5 py-4 outline-none"
                        required
                    />

                    <input
                        type="email"
                        placeholder="Email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        className="w-full rounded-xl bg-white px-5 py-4 outline-none"
                        required
                    />

                    <div className="flex">

                        <input
                            type={showPassword ? "text" : "password"}
                            placeholder="Password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="flex-1 rounded-l-xl bg-white px-5 py-4 outline-none"
                            required
                        />

                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="w-20 rounded-r-xl font-semibold bg-gray-900 text-white"
                        >
                            {showPassword ? "Hide" : "Show"}
                        </button>

                    </div>

                    {error && (
                        <p className="text-sm text-white">{error}</p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full rounded-xl bg-white py-4 text-lg font-bold"
                    >
                        {loading ? "Creating..." : "Sign Up"}
                    </button>

                </form>

                <p className="mt-8 text-center text-white">
                    Already have an account?{" "}
                    <Link
                        href="/signin"
                        className="font-bold underline"
                    >
                        Sign In
                    </Link>
                </p>

            </div>
        </div>
    );
}