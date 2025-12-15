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
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { api } from "@/lib/api";
import { DataContext } from "@/providers/context-api";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { useContext } from "react";
import { useForm } from "react-hook-form";
import { Toaster, toast } from "sonner";
import { z } from "zod";

const phoneValidation = /^91[6789]\d{9}$/;
const passwordValidation =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

const formSchema = z
  .object({
    first_name: z
      .string()
      .min(2, { message: "First name must be at least 2 characters." }),
    last_name: z
      .string()
      .min(2, { message: "Last name must be at least 2 characters." }),
    email: z.string().email({ message: "Must be a valid email" }),
    mobile: z
      .string()
      .regex(phoneValidation, { message: "Invalid mobile number" }),
    passwords: z
      .string()
      .regex(passwordValidation, { message: "Invalid password format" }),
    confirm: z.string(),
    date_of_birth: z.string().min(1, { message: "Date of birth required" }),
    gender: z.string().min(1, { message: "Gender required" }),
  })
  .refine((data) => data.passwords === data.confirm, {
    message: "Passwords do not match",
    path: ["confirm"],
  });

export function ProfileForm() {
  const { setEmail } = useContext(DataContext);
  const form = useForm({
    resolver: zodResolver(formSchema),
    defaultValues: {
      first_name: "John",
      last_name: "Doe",
      email: "",
      mobile: "",
      passwords: "",
      confirm: "",
      date_of_birth: "",
      gender: "",
    },
  });

  const router = useRouter();

  async function callApi(values: z.infer<typeof formSchema>) {
    const formattedDate = values.date_of_birth.replace(/-/g, "/");

    try {
      const responce = await api.post("/register/", {
        first_name: values.first_name,
        last_name: values.last_name,
        email: values.email,
        mobile: values.mobile,
        passwords: values.passwords,
        gender: values.gender,
        date_of_birth: formattedDate,
      });
      toast(responce.data.message);
      router.push("/verify-otp");
      // biome-ignore lint/suspicious/noExplicitAny: <explanation>
    } catch (error: any) {
      // console.error(
      //   "Registration error:",
      //   error.response?.data || error.message
      // );
      toast(error.response.data.message);
      // console.log(error.response.data.message)
    }
  }

  function onSubmit(values: z.infer<typeof formSchema>) {
    setEmail(values.email);
    callApi(values);
  }

  return (
    <>
      <h1 className="text-center font-semibold text-3xl">Sign up</h1>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4 pt-5">
          <div className="flex items-center justify-between gap-4">
            <FormField
              control={form.control}
              name="first_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>First name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter first name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
            <FormField
              control={form.control}
              name="last_name"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Last name</FormLabel>
                  <FormControl>
                    <Input placeholder="Enter last name" {...field} />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />
          </div>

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
            name="mobile"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Phone number</FormLabel>
                <FormControl>
                  <Input placeholder="Enter phone number" {...field} />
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
                <FormLabel>Password</FormLabel>
                <FormControl>
                  <Input
                    type="password"
                    placeholder="Enter password"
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
                    placeholder="Confirm password"
                    {...field}
                  />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="date_of_birth"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Date of Birth</FormLabel>
                <FormControl>
                  <Input type="date" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />

          <FormField
            control={form.control}
            name="gender"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Select Gender</FormLabel>
                <Select
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                >
                  <SelectTrigger className="w-full">
                    <SelectValue placeholder="Select Gender" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectGroup>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                      <SelectItem value="custom">Custom</SelectItem>
                    </SelectGroup>
                  </SelectContent>
                </Select>
                <FormMessage />
              </FormItem>
            )}
          />

          <Button type="submit">Submit</Button>
        </form>
      </Form>
      <Toaster position="top-center" />
    </>
  );
}
