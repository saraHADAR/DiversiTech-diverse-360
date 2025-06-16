export interface User {
    id: string
    first_name: string
    last_name: string
    email: string
    phone?: string
    role: string
    group?: string
    created_at: string
    is_active?: boolean
}