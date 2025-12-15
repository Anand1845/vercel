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
import { apihead } from "@/lib/api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";

const passwordValidation =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const formSchema = z
  .object({
    oldpass: z
      .string()
      .regex(passwordValidation, { message: "Invalid password format" }),
    passwords: z
      .string()
      .regex(passwordValidation, { message: "Invalid password format" }),
    confirm: z.string(),
  })
  .refine((data) => data.passwords === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });
  
type FormSchema = z.infer<typeof formSchema>;

export function ChangePass() {
  const { data: session } = useSession();
  const router = useRouter();

  const form = useForm<FormSchema>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      oldpass: "",
      passwords: "",
      confirm: "",
    },
  });

  async function callApi(values: FormSchema) {
    try {
      const response = await apihead.put(
        "/changepass/",
        {
          old_password: values.oldpass,
          new_password: values.confirm,
        },
        {
          headers: {
            Authorization: `Bearer ${session?.refreshToken}`,
          },
        }
      );

      console.log("response:", response);
      router.push("/login");
    } catch (error: unknown) {
      console.error("Reset password error:", error);
    }
  }

  function onSubmit(values: FormSchema) {
    callApi(values);
  }

  return (
    <>
      <h1 className="text-center font-semibold text-3xl">Change Password</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-5">
          <FormField
            control={form.control}
            name="oldpass"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Old Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter old password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="passwords"
            render={({ field }) => (
              <FormItem>
                <FormLabel>New Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter new password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="confirm"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Confirm Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Confirm new password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Submit</Button>
        </form>
      </Form>
    </>
  );
}
