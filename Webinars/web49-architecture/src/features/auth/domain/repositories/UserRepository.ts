import {User} from "../entities/User";

export interface IUserRepository {
    // getAllUsers(): Promise<User[]>;
    // addNewUser(id: string): Promise<string>; // should return added user id
    // removeUser(id: string): Promise<string>; // should return removed user id
    // updateUser(user:User): Promise<User>; // should return updated user
    // findUserById(id:string): Promise<User>; // should return user by id

    signIn(email: string, password: string): Promise<User>;

    signUp(name: string, email: string, password: string): Promise<User>;
}


export class FetchUserRepository implements IUserRepository {
    async signIn(email: string, password: string): Promise<User> {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users?email=${email}&password=${password}`)
        const data = await res.json()
        return data
    }

    async signUp(name: string, email: string, password: string): Promise<User> {
        const res = await fetch(`https://jsonplaceholder.typicode.com/users?email=${email}&password=${password}`)
        const data = await res.json()
        return data
    }
}

export class LocalStorageRepository implements IUserRepository {
    async signIn(email: string, password: string): Promise<User> {
        throw new Error("Method not implemented.");
    }

    async signUp(name: string, email: string, password: string): Promise<User> {
        throw new Error("Method not implemented.");
    }
}

const userRepository: IUserRepository = new FetchUserRepository()
userRepository.signIn('test@test.com', 'test').then(user => console.log(user));
userRepository.signUp('test', 'test@test.com', 'test').then(user => console.log(user));
