"use client";

import { Button } from "@/components/ui/button";
import {
  Form,
  FormControl,
  FormDescription,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { DataContext } from "@/providers/context-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { signIn } from "next-auth/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useContext, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";

const passwordValidation = new RegExp(
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/
);

const formSchema = z.object({
  username: z.string().min(1, { message: "Email required" }).email({
    message: "Must be a valid email",
  }),
  password: z
    .string()
    .min(8, { message: "Password must contain at least 8 characters" })
    .regex(passwordValidation, {
      message:
        "Password must contain at least one uppercase, one lowercase, one special character, and one digit",
    }),
});

export function LoginForm() {
  const { email, setEmail } = useContext(DataContext);
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState("");

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: email,
      password: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setEmail(values.username);
    setErrorMessage("");
    console.log(values);
    const result = await signIn("credentials", {
      email: values.username,
      password: values.password,
      redirect: false,
    });
    console.log("SIGNIN RESULT", result);

    if (result?.error) {
      setErrorMessage("Invalid email or password. Please try again.");
    } else {
      router.push("/dashboard");
    }
  };

  return (
    <>
      <h1 className="text-center font-semibold text-3xl">Sign in</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
          <FormField
            control={form.control}
            name="username"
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
            name="password"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter password"
                    {...field}
                  />
                </FormControl>
                <FormDescription>
                  Password must contain at least one uppercase, one lowercase,
                  one special character, and one digit.
                </FormDescription>
                <FormMessage />
              </FormItem>
            )}
          />
          {errorMessage && <p className="text-red-500">{errorMessage}</p>}
          <div className="mb-0 text-right">
            <Link
              href={"/forgot-password"}
              className="w-full text-right text-blue-700"
            >
              Forgot password?
            </Link>
          </div>
          <div className="mb-4">
            <Button type="submit">Submit</Button>
          </div>
        </form>
        <div className="text-center">
          <span>
            Dont have an account?{" "}
            <Link href={"/signup"} className="w-full text-right text-blue-700">
              Register here
            </Link>
          </span>
        </div>
      </Form>
    </>
  );
}
