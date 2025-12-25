export interface User {
    id: string;
    name: string;
    email: string;
    // store plain password for in-memory demo
    password: string;
    role: string; // 'user' or 'admin'
}

// In-memory storage for demonstration purposes
// In a real application, this would be a database (e.g., MongoDB, PostgreSQL)
export const users: User[] = [
    // default admin user (trainer)
    {
        id: '1',
        name: 'Trainer',
        email: 'trainer@gmail.com',
        password: 'admin123',
        role: 'trainer'
    }
];

export const findUserByEmail = (email: string): User | undefined => {
    if (!email) return undefined;
    const target = email.trim().toLowerCase();
    return users.find(user => user.email.trim().toLowerCase() === target);
};

export const createUser = (user: User): void => {
    // ensure role defaults to 'user' if not provided
    if (!user.role) {
        user.role = 'user';
    }
    // normalize email storage
    user.email = user.email.trim().toLowerCase();
    users.push(user);
};
