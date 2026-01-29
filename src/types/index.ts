export type Status = 'TODO' | 'IN_PROGRESS' | 'DONE';

export interface Task{
    id: string,
    title: string,
    status: Status
    description?: string
    createdAt: number
}

export interface Column {
    id:string,
    title:string
}