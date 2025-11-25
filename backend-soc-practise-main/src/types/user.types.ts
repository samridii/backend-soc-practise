import { z } from "zod";
export const UserSchema = z.object({
  id: z.string().min(1, "User ID is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid Email"),
  name: z.string().min(1, "Name is required"),
  age: z.number().optional(),  
});

export type User = z.infer<typeof UserSchema>;
