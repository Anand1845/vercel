"use client";

import { Button } from "@/primitives/button";
import { useSession } from "next-auth/react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function Dashboard() {
  const { status } = useSession();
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
    <div className="w-full bg-background">
      <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
        <div>
          <h1 className="font-semibold text-2xl">Your profile</h1>
        </div>
        <div className="flex gap-4">
          <Link href={"/change-password"}>
            <Button variant={"outline"}>Change password</Button>
          </Link>
          <Link href={"/"}>
            <Button variant={"outline"}>Edit profile</Button>
          </Link>
        </div>
      </div>
      <div className="flex flex-col gap-2 p-4 xl:flex-row">
        <div className=" w-full xl:w-[20%]">
          <Image
            src={"/images.jpg"}
            alt={"/images.jpg"}
            width={200}
            height={200}
          />
        </div>
        <div className="w-full pt-10 lg:px-15 xl:w-[80%] xl:pt-40">
          <h1 className="mb-10 font-bold text-neutral-700">Personal Details</h1>
          <div className="grid w-full grid-cols-1 gap-4 *:w-[50%] md:grid-cols-2">
            <div>
              <p className="mb-2 font-semibold text-neutral-600">First Name</p>
              <p className="font-bold">Shivraj</p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-neutral-600">Last Name</p>
              <p className="font-bold">Kharat</p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-neutral-600">Email</p>
              <p className="font-bold">shivakharat1845@gmail.com</p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-neutral-600">Mobile</p>
              <p className="font-bold">+91-9763970196</p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-neutral-600">
                Date of Birth
              </p>
              <p className="font-bold">06-03-2003</p>
            </div>
            <div>
              <p className="mb-2 font-semibold text-neutral-600">Gender</p>
              <p className="font-bold">Male</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
