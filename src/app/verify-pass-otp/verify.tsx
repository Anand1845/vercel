"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { api } from "@/lib/api";
import { DataContext } from "@/providers/context-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const formSchema = z.object({
  email: z.string().min(1, { message: "email required" }).email({
    message: "must be valid email",
  }),
  otp: z.string().min(6, { message: "otp should be 6 characters long" }),
});

export function Verify() {
  const { email } = useContext(DataContext);
  console.log(email);
  const router = useRouter();
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      email: email,
      otp: "",
    },
  });

  async function callResend() {
    try {
      await api.put("/resendotp/", { email: email });
      // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    } catch (error: any) {
      console.error("Resend otp error:", error.response?.data || error.message);
    }
  }

  async function callApi(values: z.infer<typeof formSchema>) {
    try {
      console.log(values);
      await api.put("/verifyotp/", values);

      router.push("/reset-password");
      // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    } catch (error: any) {
      console.error(
        "Registration error:",
        error.response?.data || error.message
      );
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    callApi(values);
  }

  return (
    <>
      <h1 className="text-center font-semibold text-3xl">Verify OTP</h1>
      <p className="my-5">we have sent otp to your email</p>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="email"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Email</FormLabel>
                <FormControl>
                  <Input type="email" placeholder="Enter Email" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="otp"
            render={({ field }) => (
              <FormItem>
                <FormLabel>OTP</FormLabel>
                <FormControl>
                  <Input placeholder="Enter OTP" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <Button type="submit">Submit</Button>
        </form>
        <div className="text-right">
          {/* biome-ignore lint/a11y/useKeyWithClickEvents: <explanation> */}
          <p className="w-full text-right text-blue-700" onClick={callResend}>
            Resend OTP
          </p>
        </div>
      </Form>
    </>
  );
}
