"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { getUserRole } from "@/lib/getUserRole";
import { useRouter } from "next/navigation";

export default function Dashboard() {
  const [role, setRole] = useState<string | null>(null);
  const router = useRouter();

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      const userRole = await getUserRole(user.uid);
      setRole(userRole);
    });
  }, []);

  return (
    <div className="min-h-screen bg-gray-900 text-white flex items-center justify-center">

      <div className="text-center bg-gray-800 p-6 rounded-xl">

        <h1 className="text-2xl font-bold">User Dashboard 👤</h1>

        <p className="mt-2">Role: {role || "loading..."}</p>

        {role === "admin" && (
          <button
            onClick={() => router.push("/admin")}
            className="mt-4 bg-red-500 px-4 py-2 rounded"
          >
            Go Admin Panel
          </button>
        )}

      </div>

    </div>
  );
}