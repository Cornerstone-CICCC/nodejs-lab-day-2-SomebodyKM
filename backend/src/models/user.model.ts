import { User } from "../types/user";
import bcrypt from 'bcrypt'
import { v4 as uuidv4 } from 'uuid'

class UserModel {
    private users: User[] = []

    // Create user
    async createUser(newUser: Omit<User, 'id'>) {
        const { username, password, firstname, lastname } = newUser
        const foundIndex = this.users.findIndex(
            u => u.username.toLowerCase() === username.toLowerCase()
        )
        if (foundIndex !== -1) return false
        const hashedPassword = await bcrypt.hash(password, 12)
        this.users.push({
            id: uuidv4(),
            username,
            password: hashedPassword,
            firstname,
            lastname
        })
        return true
    }

    // Check user
    async loginUser(details: Omit<User, 'id' | 'firstname' | 'lastname'>) {
        const { username, password } = details
        const found = this.users.find(u => u.username === username)
        if (!found) return null
        const isMatch = await bcrypt.compare(password, found.password)
        if (!isMatch) return null
        return found
    }

    // Find user by username
    findByUsername(username: string) {
        const user = this.users.find(u => u.username === username)
        if (!user) return false
        return {
            username: user.username,
            firstname: user.firstname,
            lastname: user.lastname
        }
    }
}

export default new UserModel