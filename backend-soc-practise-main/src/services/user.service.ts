import { IUserRepository, UserRepository } from "../repositories/user.repository";
import { User } from "../types/user.types";

let userRepository: IUserRepository = new UserRepository();

export class UserService {
    static getAllUsers() {
        throw new Error("Method not implemented.");
    }

    static createUser(arg0: { id: string; name: string; email: string }) {
        throw new Error("Method not implemented.");
    }

    getAllUsers = () => {
        let response = userRepository
            .getAllUsers()
            .map((user) => {
                return { ...user, name: user.name.toUpperCase() };
            });
        return response;
    }

    createUser = (user: User) => {
        const exist = userRepository.getOneUser(user.id);
        if (exist) {
            throw new Error('User with this ID already exists');
        }
        return userRepository.createUser(user);
    }
}
