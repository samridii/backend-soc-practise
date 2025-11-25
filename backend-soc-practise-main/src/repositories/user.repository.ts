import {UserSchema, User} from "../types/user.types";

let users: User[] = [
  { id: "user1", username: 'john_doe', email: 'john@example.com', name: 'John Doe', age: 30 },
  { id: "user2", username: 'jane_smith', email: 'jane@example.com', name: 'Jane Smith', age: 25 },
];

export interface IUserRepository {
  createUser(user: User): User;
  getOneUser(id: string): User | undefined;
  getAllUsers(): User[];
}

export class UserRepository implements IUserRepository {

  getAllUsers(): User[] {
    return users;
  }

  getOneUser(id: string): User | undefined {
    return users.find(user => user.id === id);
  }

  createUser(user: User): User {
    users.push(user);
    return user;
  }
}


