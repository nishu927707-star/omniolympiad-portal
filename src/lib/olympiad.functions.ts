import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const registrationSchema = z.object({
  student_name: z.string().trim().min(2, "Student name is required").max(100),
  student_class: z.string().trim().min(1, "Class is required").max(20),
  school_name: z.string().trim().min(2, "School name is required").max(150),
  state: z.string().trim().min(2, "State is required").max(60),
  district: z.string().trim().min(2, "District is required").max(60),
  city: z.string().trim().min(2, "City is required").max(60),
  parent_name: z.string().trim().min(2, "Parent name is required").max(100),
  phone: z
    .string()
    .trim()
    .regex(/^[6-9]\d{9}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email address").max(255),
  medium: z.enum(["English", "Hindi"]),
});

export type RegistrationInput = z.infer<typeof registrationSchema>;

export const submitRegistration = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => registrationSchema.parse(data))
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_PUBLISHABLE_KEY"]!,
      { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
    );

    const { error } = await supabase.from("registrations").insert({
      ...data,
      payment_status: "pending",
    });

    if (error) {
      console.error("[registration] insert failed", error.message);
      throw new Error("We could not save your registration. Please try again.");
    }

    return {
      ok: true as const,
      reference: `OMN-${Date.now().toString(36).toUpperCase().slice(-6)}`,
    };
  });

const rollSchema = z
  .string()
  .trim()
  .min(4, "Enter a valid roll number")
  .max(24)
  .transform((value) => value.toUpperCase());

export const lookupResult = createServerFn({ method: "POST" })
  .inputValidator((data: unknown) => rollSchema.parse(data))
  .handler(async ({ data }) => {
    const { createClient } = await import("@supabase/supabase-js");
    const supabase = createClient(
      process.env["SUPABASE_URL"]!,
      process.env["SUPABASE_PUBLISHABLE_KEY"]!,
      { auth: { storage: undefined, persistSession: false, autoRefreshToken: false } },
    );

    const { data: row, error } = await supabase
      .from("exam_results")
      .select(
        "roll_number, student_name, student_class, school_name, total_score, max_score, national_rank, state_rank, grade",
      )
      .eq("roll_number", data)
      .maybeSingle();

    if (error) {
      console.error("[result] lookup failed", error.message);
      throw new Error("Result service is unavailable. Please try again shortly.");
    }

    return { result: row ?? null };
  });
