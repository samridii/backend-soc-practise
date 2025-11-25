import { z } from "zod";

export const createUserDTO = z.object({
  id: z.string().min(1, "User ID is required"),
  username: z.string().min(1, "Username is required"),
  email: z.string().email("Invalid Email"),
  name: z.string().min(1, "Name is required"),
  age: z.string().optional(),
});

export type CreateUserDTO = z.infer<typeof createUserDTO>;
