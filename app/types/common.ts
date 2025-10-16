import type { ObjectId } from "mongodb"

export interface Base {
    _id?: ObjectId | string
    createdAt: Date
    updatedAt: Date
    createdBy: string
    updatedBy: string
}

// Tipos para traducciones
export interface MultiLangString {
    [lang: string]: string
}