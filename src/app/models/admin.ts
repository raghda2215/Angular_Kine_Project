export interface Admin {
    id: string;
    name: string;
    email: string;
    password?: string;
    country: string;
    state: string;
    city: string;
}