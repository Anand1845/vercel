"use client";

import { useSession } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") {
      router.push("/login");
    }
  }, [status, router]);

  if (status === "loading") {
    return <p>Loading...</p>;
  }
  return (
    <div>
      <h1>Welcome, {session?.user?.email || "User"}</h1>
      <p>Access Token: {session?.refreshToken || "N/A"}</p>
      <Link href={"/change-password"} className="text-blue-700">
        Change password
      </Link>
    </div>
  );
}
