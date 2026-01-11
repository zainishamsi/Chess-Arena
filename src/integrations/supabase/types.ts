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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      chat_messages: {
        Row: {
          created_at: string
          game_id: string | null
          id: string
          is_read: boolean
          message: string
          receiver_id: string | null
          sender_id: string
        }
        Insert: {
          created_at?: string
          game_id?: string | null
          id?: string
          is_read?: boolean
          message: string
          receiver_id?: string | null
          sender_id: string
        }
        Update: {
          created_at?: string
          game_id?: string | null
          id?: string
          is_read?: boolean
          message?: string
          receiver_id?: string | null
          sender_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "chat_messages_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_receiver_id_fkey"
            columns: ["receiver_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "chat_messages_sender_id_fkey"
            columns: ["sender_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      friendships: {
        Row: {
          addressee_id: string
          created_at: string
          id: string
          requester_id: string
          status: string
          updated_at: string
        }
        Insert: {
          addressee_id: string
          created_at?: string
          id?: string
          requester_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          addressee_id?: string
          created_at?: string
          id?: string
          requester_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "friendships_addressee_id_fkey"
            columns: ["addressee_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "friendships_requester_id_fkey"
            columns: ["requester_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      game_moves: {
        Row: {
          created_at: string
          fen_after: string
          from_square: string
          game_id: string
          id: string
          move_number: number
          notation: string
          player_id: string | null
          promotion_piece: string | null
          time_taken: number | null
          to_square: string
        }
        Insert: {
          created_at?: string
          fen_after: string
          from_square: string
          game_id: string
          id?: string
          move_number: number
          notation: string
          player_id?: string | null
          promotion_piece?: string | null
          time_taken?: number | null
          to_square: string
        }
        Update: {
          created_at?: string
          fen_after?: string
          from_square?: string
          game_id?: string
          id?: string
          move_number?: number
          notation?: string
          player_id?: string | null
          promotion_piece?: string | null
          time_taken?: number | null
          to_square?: string
        }
        Relationships: [
          {
            foreignKeyName: "game_moves_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "game_moves_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      games: {
        Row: {
          black_player_id: string | null
          black_player_name: string | null
          black_time_remaining: number | null
          created_at: string
          current_fen: string | null
          ended_at: string | null
          id: string
          invite_code: string | null
          is_rated: boolean
          move_history: Json | null
          pgn: string | null
          result: string | null
          result_reason: string | null
          started_at: string | null
          status: string
          time_control: string
          updated_at: string
          white_player_id: string | null
          white_player_name: string | null
          white_time_remaining: number | null
        }
        Insert: {
          black_player_id?: string | null
          black_player_name?: string | null
          black_time_remaining?: number | null
          created_at?: string
          current_fen?: string | null
          ended_at?: string | null
          id?: string
          invite_code?: string | null
          is_rated?: boolean
          move_history?: Json | null
          pgn?: string | null
          result?: string | null
          result_reason?: string | null
          started_at?: string | null
          status?: string
          time_control?: string
          updated_at?: string
          white_player_id?: string | null
          white_player_name?: string | null
          white_time_remaining?: number | null
        }
        Update: {
          black_player_id?: string | null
          black_player_name?: string | null
          black_time_remaining?: number | null
          created_at?: string
          current_fen?: string | null
          ended_at?: string | null
          id?: string
          invite_code?: string | null
          is_rated?: boolean
          move_history?: Json | null
          pgn?: string | null
          result?: string | null
          result_reason?: string | null
          started_at?: string | null
          status?: string
          time_control?: string
          updated_at?: string
          white_player_id?: string | null
          white_player_name?: string | null
          white_time_remaining?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "games_black_player_id_fkey"
            columns: ["black_player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "games_white_player_id_fkey"
            columns: ["white_player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      matchmaking_queue: {
        Row: {
          elo_range: number
          elo_rating: number
          id: string
          joined_at: string
          player_id: string
          time_control: string
        }
        Insert: {
          elo_range?: number
          elo_rating: number
          id?: string
          joined_at?: string
          player_id: string
          time_control: string
        }
        Update: {
          elo_range?: number
          elo_rating?: number
          id?: string
          joined_at?: string
          player_id?: string
          time_control?: string
        }
        Relationships: [
          {
            foreignKeyName: "matchmaking_queue_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      notifications: {
        Row: {
          created_at: string
          data: Json | null
          id: string
          is_read: boolean
          message: string
          title: string
          type: string
          user_id: string
        }
        Insert: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean
          message: string
          title: string
          type: string
          user_id: string
        }
        Update: {
          created_at?: string
          data?: Json | null
          id?: string
          is_read?: boolean
          message?: string
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          bio: string | null
          country: string | null
          created_at: string
          display_name: string | null
          elo_rating: number
          games_drawn: number
          games_lost: number
          games_played: number
          games_won: number
          id: string
          is_online: boolean
          last_seen: string | null
          updated_at: string
          user_id: string
          username: string
          xp_points: number
        }
        Insert: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          elo_rating?: number
          games_drawn?: number
          games_lost?: number
          games_played?: number
          games_won?: number
          id?: string
          is_online?: boolean
          last_seen?: string | null
          updated_at?: string
          user_id: string
          username: string
          xp_points?: number
        }
        Update: {
          avatar_url?: string | null
          bio?: string | null
          country?: string | null
          created_at?: string
          display_name?: string | null
          elo_rating?: number
          games_drawn?: number
          games_lost?: number
          games_played?: number
          games_won?: number
          id?: string
          is_online?: boolean
          last_seen?: string | null
          updated_at?: string
          user_id?: string
          username?: string
          xp_points?: number
        }
        Relationships: []
      }
      reports: {
        Row: {
          created_at: string
          description: string | null
          game_id: string | null
          id: string
          reason: string
          reported_user_id: string
          reporter_id: string | null
          status: string
        }
        Insert: {
          created_at?: string
          description?: string | null
          game_id?: string | null
          id?: string
          reason: string
          reported_user_id: string
          reporter_id?: string | null
          status?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          game_id?: string | null
          id?: string
          reason?: string
          reported_user_id?: string
          reporter_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "reports_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reported_user_id_fkey"
            columns: ["reported_user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "reports_reporter_id_fkey"
            columns: ["reporter_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_matches: {
        Row: {
          black_player_id: string | null
          created_at: string
          game_id: string | null
          id: string
          result: string | null
          round: number
          tournament_id: string
          white_player_id: string | null
        }
        Insert: {
          black_player_id?: string | null
          created_at?: string
          game_id?: string | null
          id?: string
          result?: string | null
          round: number
          tournament_id: string
          white_player_id?: string | null
        }
        Update: {
          black_player_id?: string | null
          created_at?: string
          game_id?: string | null
          id?: string
          result?: string | null
          round?: number
          tournament_id?: string
          white_player_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "tournament_matches_black_player_id_fkey"
            columns: ["black_player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_game_id_fkey"
            columns: ["game_id"]
            isOneToOne: false
            referencedRelation: "games"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_matches_white_player_id_fkey"
            columns: ["white_player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      tournament_participants: {
        Row: {
          games_played: number
          id: string
          joined_at: string
          placement: number | null
          player_id: string
          score: number
          tournament_id: string
        }
        Insert: {
          games_played?: number
          id?: string
          joined_at?: string
          placement?: number | null
          player_id: string
          score?: number
          tournament_id: string
        }
        Update: {
          games_played?: number
          id?: string
          joined_at?: string
          placement?: number | null
          player_id?: string
          score?: number
          tournament_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "tournament_participants_player_id_fkey"
            columns: ["player_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "tournament_participants_tournament_id_fkey"
            columns: ["tournament_id"]
            isOneToOne: false
            referencedRelation: "tournaments"
            referencedColumns: ["id"]
          },
        ]
      }
      tournaments: {
        Row: {
          created_at: string
          current_round: number
          description: string | null
          ends_at: string | null
          id: string
          max_players: number
          name: string
          rounds: number
          starts_at: string
          status: string
          time_control: string
          type: string
        }
        Insert: {
          created_at?: string
          current_round?: number
          description?: string | null
          ends_at?: string | null
          id?: string
          max_players?: number
          name: string
          rounds?: number
          starts_at: string
          status?: string
          time_control?: string
          type?: string
        }
        Update: {
          created_at?: string
          current_round?: number
          description?: string | null
          ends_at?: string | null
          id?: string
          max_players?: number
          name?: string
          rounds?: number
          starts_at?: string
          status?: string
          time_control?: string
          type?: string
        }
        Relationships: []
      }
      training_lessons: {
        Row: {
          category: string
          content: Json
          created_at: string
          description: string | null
          difficulty: string
          id: string
          title: string
          xp_reward: number
        }
        Insert: {
          category: string
          content: Json
          created_at?: string
          description?: string | null
          difficulty: string
          id?: string
          title: string
          xp_reward?: number
        }
        Update: {
          category?: string
          content?: Json
          created_at?: string
          description?: string | null
          difficulty?: string
          id?: string
          title?: string
          xp_reward?: number
        }
        Relationships: []
      }
      user_lesson_progress: {
        Row: {
          completed: boolean
          completed_at: string | null
          id: string
          lesson_id: string
          score: number | null
          user_id: string
        }
        Insert: {
          completed?: boolean
          completed_at?: string | null
          id?: string
          lesson_id: string
          score?: number | null
          user_id: string
        }
        Update: {
          completed?: boolean
          completed_at?: string | null
          id?: string
          lesson_id?: string
          score?: number | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_lesson_progress_lesson_id_fkey"
            columns: ["lesson_id"]
            isOneToOne: false
            referencedRelation: "training_lessons"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "user_lesson_progress_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      user_preferences: {
        Row: {
          auto_queen: boolean
          board_theme: string
          created_at: string
          id: string
          move_animation: boolean
          piece_set: string
          show_legal_moves: boolean
          sound_enabled: boolean
          theme: string
          updated_at: string
          user_id: string
        }
        Insert: {
          auto_queen?: boolean
          board_theme?: string
          created_at?: string
          id?: string
          move_animation?: boolean
          piece_set?: string
          show_legal_moves?: boolean
          sound_enabled?: boolean
          theme?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          auto_queen?: boolean
          board_theme?: string
          created_at?: string
          id?: string
          move_animation?: boolean
          piece_set?: string
          show_legal_moves?: boolean
          sound_enabled?: boolean
          theme?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_preferences_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: true
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      [_ in never]: never
    }
    Enums: {
      [_ in never]: never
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  TableName extends DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never = never,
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
  EnumName extends DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never = never,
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
  CompositeTypeName extends PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {},
  },
} as const
