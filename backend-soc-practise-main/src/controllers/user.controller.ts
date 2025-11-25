import { Request, Response } from "express";
import { createUserDTO } from "../dtos/user.dto";
import { User } from "../types/user.types";
import { UserService } from "../services/user.service";

export class UserController {
    createUser = (req: Request, res: Response) => {
        const validation = createUserDTO.safeParse(req.body);

        if (!validation.success) {
            return res.status(400).json({ errors: validation.error });
        }

        const { id, name, email } = validation.data;

        const newUser = UserService.createUser({ id, name, email });
        return res.status(201).json(newUser);
    }

    getUsers = (req: Request, res: Response) => {
        const response = UserService.getAllUsers();
        return res.status(200).json(response);
    }
}


