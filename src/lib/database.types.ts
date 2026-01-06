export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      producers: {
        Row: {
          id: string
          name: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          created_at?: string
        }
      }
      products: {
        Row: {
          id: string
          name: string
          category: string
          producer_id: string
          status: string
          last_updated: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          category: string
          producer_id: string
          status?: string
          last_updated?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          category?: string
          producer_id?: string
          status?: string
          last_updated?: string
          created_at?: string
        }
      }
      product_versions: {
        Row: {
          id: string
          product_id: string
          version_number: number
          status: string
          declared_on: string
          evidence_attached: boolean
          evidence_count: number
          notes: string | null
          created_at: string
        }
        Insert: {
          id?: string
          product_id: string
          version_number: number
          status: string
          declared_on: string
          evidence_attached?: boolean
          evidence_count?: number
          notes?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          product_id?: string
          version_number?: number
          status?: string
          declared_on?: string
          evidence_attached?: boolean
          evidence_count?: number
          notes?: string | null
          created_at?: string
        }
      }
    }
  }
}
