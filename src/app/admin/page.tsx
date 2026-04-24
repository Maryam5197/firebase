"use client";

import { useEffect, useState } from "react";
import { auth } from "@/lib/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { getUserRole } from "@/lib/getUserRole";
import { useRouter } from "next/navigation";

export default function Admin() {
  const router = useRouter();
  const [allowed, setAllowed] = useState(false);

  useEffect(() => {
    onAuthStateChanged(auth, async (user) => {
      if (!user) {
        router.push("/login");
        return;
      }

      const role = await getUserRole(user.uid);

      if (role !== "admin") {
        router.push("/dashboard");
        return;
      }

      setAllowed(true);
    });
  }, []);

  if (!allowed) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-black text-white">
        Checking access...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-black text-white flex items-center justify-center">
      <h1 className="text-3xl text-green-400 font-bold">
        Admin Panel 🔥
      </h1>
    </div>
  );
}