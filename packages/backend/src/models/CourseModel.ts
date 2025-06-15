export interface Course {
    id: string
    title: string
    description: string
    videoUrl: string
    uploadedAt: Date
    isActive: boolean
}

export let courses: Course[] = [
]
