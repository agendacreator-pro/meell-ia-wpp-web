export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "17.1"
  }
  public: {
    Tables: {
      admin_allowlist: {
        Row: {
          email: string
        }
        Insert: {
          email: string
        }
        Update: {
          email?: string
        }
        Relationships: []
      }
      agent_settings: {
        Row: {
          active: boolean
          configuration: Json
          id: number
          name: string
          updated_at: string
        }
        Insert: {
          active?: boolean
          configuration?: Json
          id?: number
          name?: string
          updated_at?: string
        }
        Update: {
          active?: boolean
          configuration?: Json
          id?: number
          name?: string
          updated_at?: string
        }
        Relationships: []
      }
      connection_events: {
        Row: {
          created_at: string
          description: string
          id: string
          severity: string
          type: string
        }
        Insert: {
          created_at?: string
          description: string
          id?: string
          severity?: string
          type: string
        }
        Update: {
          created_at?: string
          description?: string
          id?: string
          severity?: string
          type?: string
        }
        Relationships: []
      }
      connection_state: {
        Row: {
          id: number
          last_synced_at: string | null
          phone: string | null
          presence: string | null
          profile_name: string | null
          status: string
          updated_at: string
        }
        Insert: {
          id?: number
          last_synced_at?: string | null
          phone?: string | null
          presence?: string | null
          profile_name?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          id?: number
          last_synced_at?: string | null
          phone?: string | null
          presence?: string | null
          profile_name?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      contacts: {
        Row: {
          avatar_path: string | null
          created_at: string
          id: string
          interested: boolean
          name: string
          phone: string
        }
        Insert: {
          avatar_path?: string | null
          created_at?: string
          id?: string
          interested?: boolean
          name: string
          phone: string
        }
        Update: {
          avatar_path?: string | null
          created_at?: string
          id?: string
          interested?: boolean
          name?: string
          phone?: string
        }
        Relationships: []
      }
      conversations: {
        Row: {
          ai_paused: boolean
          assigned_to: string | null
          contact_id: string
          created_at: string
          id: string
          last_interaction_at: string
          last_message: string | null
          status: string
          unread_count: number
        }
        Insert: {
          ai_paused?: boolean
          assigned_to?: string | null
          contact_id: string
          created_at?: string
          id?: string
          last_interaction_at?: string
          last_message?: string | null
          status?: string
          unread_count?: number
        }
        Update: {
          ai_paused?: boolean
          assigned_to?: string | null
          contact_id?: string
          created_at?: string
          id?: string
          last_interaction_at?: string
          last_message?: string | null
          status?: string
          unread_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      media_items: {
        Row: {
          active: boolean
          category: string
          created_at: string
          description: string
          external_url: string | null
          file_path: string | null
          id: string
          instructions: string
          keywords: string
          kind: string
          name: string
          product_id: string | null
        }
        Insert: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string
          external_url?: string | null
          file_path?: string | null
          id?: string
          instructions?: string
          keywords?: string
          kind: string
          name: string
          product_id?: string | null
        }
        Update: {
          active?: boolean
          category?: string
          created_at?: string
          description?: string
          external_url?: string | null
          file_path?: string | null
          id?: string
          instructions?: string
          keywords?: string
          kind?: string
          name?: string
          product_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "media_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      messages: {
        Row: {
          body: string | null
          conversation_id: string
          created_at: string
          delivery_status: string
          direction: string
          id: string
          kind: string
          media_path: string | null
        }
        Insert: {
          body?: string | null
          conversation_id: string
          created_at?: string
          delivery_status?: string
          direction: string
          id?: string
          kind?: string
          media_path?: string | null
        }
        Update: {
          body?: string | null
          conversation_id?: string
          created_at?: string
          delivery_status?: string
          direction?: string
          id?: string
          kind?: string
          media_path?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      preferences: {
        Row: {
          administrator_name: string
          auto_pause: boolean
          humanization: Json
          notifications: boolean
          theme: string
          updated_at: string
          user_id: string
        }
        Insert: {
          administrator_name?: string
          auto_pause?: boolean
          humanization?: Json
          notifications?: boolean
          theme?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          administrator_name?: string
          auto_pause?: boolean
          humanization?: Json
          notifications?: boolean
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      products: {
        Row: {
          active: boolean
          benefits: string
          checkout_url: string
          conditions: string
          created_at: string
          description: string
          faq: string
          id: string
          image_path: string | null
          name: string
          price: number
          video_url: string
        }
        Insert: {
          active?: boolean
          benefits?: string
          checkout_url?: string
          conditions?: string
          created_at?: string
          description?: string
          faq?: string
          id?: string
          image_path?: string | null
          name: string
          price?: number
          video_url?: string
        }
        Update: {
          active?: boolean
          benefits?: string
          checkout_url?: string
          conditions?: string
          created_at?: string
          description?: string
          faq?: string
          id?: string
          image_path?: string | null
          name?: string
          price?: number
          video_url?: string
        }
        Relationships: []
      }
      prompt_versions: {
        Row: {
          agent_id: number
          configuration: Json
          created_at: string
          created_by: string | null
          id: string
          name: string
        }
        Insert: {
          agent_id: number
          configuration: Json
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
        }
        Update: {
          agent_id?: number
          configuration?: Json
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "prompt_versions_agent_id_fkey"
            columns: ["agent_id"]
            isOneToOne: false
            referencedRelation: "agent_settings"
            referencedColumns: ["id"]
          },
        ]
      }
      sales: {
        Row: {
          amount: number
          conversation_id: string | null
          created_at: string
          external_reference: string | null
          id: string
          product_id: string | null
          status: string
        }
        Insert: {
          amount?: number
          conversation_id?: string | null
          created_at?: string
          external_reference?: string | null
          id?: string
          product_id?: string | null
          status?: string
        }
        Update: {
          amount?: number
          conversation_id?: string | null
          created_at?: string
          external_reference?: string | null
          id?: string
          product_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sales_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "products"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      dashboard_metrics: { Args: { _since: string }; Returns: Json }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      save_agent: {
        Args: { _active: boolean; _configuration: Json; _name: string }
        Returns: undefined
      }
    }
    Enums: {
      app_role: "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin"],
    },
  },
} as const
