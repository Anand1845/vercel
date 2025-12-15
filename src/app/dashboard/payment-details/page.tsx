import { Button } from "@/primitives/button";
import Link from "next/link";

const PaymentDetailPage = () => {
  return (
    <div className="w-full bg-background">
      <div className="flex w-full items-center justify-between border-neutral-500 border-b px-3 py-2">
        <div>
          <h1 className="font-semibold text-2xl">Payment details</h1>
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
    </div>
  );
};

export default PaymentDetailPage;
