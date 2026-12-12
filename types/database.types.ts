/** Database types for the web application based on normalized schema */

export type Json = 
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

export type Database = {
  public: {
    Tables: {
      website_pages: {
        Row: {
          id: string;
          slug: string;
          name: string;
          description: string | null;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          slug: string;
          name: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          slug?: string;
          name?: string;
          description?: string | null;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      sections: {
        Row: {
          id: string;
          page_id: string;
          section_type: string;
          title: string | null;
          content: string | null;
          display_order: number | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
          config: Json | null;
          anchor: string | null;
          service_category_id: string | null;
          service_card_type_id: string | null;
          display_all_service_categories: boolean | null;
          service_card_types_filter: Json | null;
          service_display_mode: string | null;
          section_type_id: string | null;
        };
        Insert: {
          id?: string;
          page_id: string;
          section_type: string;
          title?: string | null;
          content?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
          config?: Json | null;
          anchor?: string | null;
          service_category_id?: string | null;
          service_card_type_id?: string | null;
          display_all_service_categories?: boolean | null;
          service_card_types_filter?: Json | null;
          service_display_mode?: string | null;
          section_type_id?: string | null;
        };
        Update: {
          id?: string;
          page_id?: string;
          section_type?: string;
          title?: string | null;
          content?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
          config?: Json | null;
          anchor?: string | null;
          service_category_id?: string | null;
          service_card_type_id?: string | null;
          display_all_service_categories?: boolean | null;
          service_card_types_filter?: Json | null;
          service_display_mode?: string | null;
          section_type_id?: string | null;
        };
      };
      service_categories: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      service_card_types: {
        Row: {
          id: string;
          name: string;
          description: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          name: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          name?: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      service_category_card_types: {
        Row: {
          id: string;
          service_category_id: string;
          service_card_type_id: string;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          service_category_id: string;
          service_card_type_id: string;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          service_category_id?: string;
          service_card_type_id?: string;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      services: {
        Row: {
          id: string;
          name: string;
          slug: string;
          description: string | null;
          category_id: string | null;
          service_card_type_id: string;
          display_order: number;
          featured: boolean;
          is_active: boolean;
          icon: string | null;
          image_url: string | null;
          alt_text: string | null;
          href: string | null;
          price: number | null;
          tag: string | null;
          media_id: string | null;
          page_id: string | null;
          page_scope: string | null;
          duration_minutes: number | null;
          created_at: string;
          updated_at: string;
          created_by: string | null;
          updated_by: string | null;
        };
        Insert: {
          id?: string;
          name: string;
          slug: string;
          description?: string | null;
          category_id?: string | null;
          service_card_type_id: string;
          display_order?: number;
          featured?: boolean;
          is_active?: boolean;
          icon?: string | null;
          image_url?: string | null;
          alt_text?: string | null;
          href?: string | null;
          price?: number | null;
          tag?: string | null;
          media_id?: string | null;
          page_id?: string | null;
          page_scope?: string | null;
          duration_minutes?: number | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
          updated_by?: string | null;
        };
        Update: {
          id?: string;
          name?: string;
          slug?: string;
          description?: string | null;
          category_id?: string | null;
          service_card_type_id?: string;
          display_order?: number;
          featured?: boolean;
          is_active?: boolean;
          icon?: string | null;
          image_url?: string | null;
          alt_text?: string | null;
          href?: string | null;
          price?: number | null;
          tag?: string | null;
          media_id?: string | null;
          page_id?: string | null;
          page_scope?: string | null;
          duration_minutes?: number | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
          updated_by?: string | null;
        };
      };
      media_assets: {
        Row: {
          id: string;
          content_hash: string | null;
          public_url: string | null;
          file_name: string | null;
          file_size: number | null;
          mime_type: string | null;
          created_at: string;
          updated_at: string;
          created_by: string | null;
          updated_by: string | null;
          alt_text: string | null;
          media_type: string | null;
          category: string | null;
          page_id: string | null;
          is_active: boolean;
          display_id: number | null;
          width: number | null;
          height: number | null;
        };
        Insert: {
          id?: string;
          content_hash?: string | null;
          public_url?: string | null;
          file_name?: string | null;
          file_size?: number | null;
          mime_type?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
          updated_by?: string | null;
          alt_text?: string | null;
          media_type?: string | null;
          category?: string | null;
          page_id?: string | null;
          is_active?: boolean;
          display_id?: number | null;
          width?: number | null;
          height?: number | null;
        };
        Update: {
          id?: string;
          content_hash?: string | null;
          public_url?: string | null;
          file_name?: string | null;
          file_size?: number | null;
          mime_type?: string | null;
          created_at?: string;
          updated_at?: string;
          created_by?: string | null;
          updated_by?: string | null;
          alt_text?: string | null;
          media_type?: string | null;
          category?: string | null;
          page_id?: string | null;
          is_active?: boolean;
          display_id?: number | null;
          width?: number | null;
          height?: number | null;
        };
      };
      section_types: {
        Row: {
          key: string;
          name: string;
          description: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          key: string;
          name: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          key?: string;
          name?: string;
          description?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      testimonials: {
        Row: {
          id: string;
          customer_name: string;
          comment: string;
          rating: number;
          source: string;
          is_visible: boolean;
          is_featured: boolean;
          author_photo_url: string | null;
          external_id: string;
          external_url: string | null;
          reviewed_at: string | null;
          last_synced_at: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          customer_name: string;
          comment: string;
          rating: number;
          source?: string;
          is_visible?: boolean;
          is_featured?: boolean;
          author_photo_url?: string | null;
          external_id?: string;
          external_url?: string | null;
          reviewed_at?: string | null;
          last_synced_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          customer_name?: string;
          comment?: string;
          rating?: number;
          source?: string;
          is_visible?: boolean;
          is_featured?: boolean;
          author_photo_url?: string | null;
          external_id?: string;
          external_url?: string | null;
          reviewed_at?: string | null;
          last_synced_at?: string | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      cross_sell_items: {
        Row: {
          id: string;
          source_page_id: string;
          target_page_id: string;
          title: string;
          description: string | null;
          cta_text: string | null;
          target_url: string | null;
          display_order: number | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          source_page_id: string;
          target_page_id: string;
          title: string;
          description?: string | null;
          cta_text?: string | null;
          target_url?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          source_page_id?: string;
          target_page_id?: string;
          title?: string;
          description?: string | null;
          cta_text?: string | null;
          target_url?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
        };
      };
      faqs: {
        Row: {
          id: string;
          page_id: string;
          question: string;
          answer: string;
          is_active: boolean;
          display_order: number;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          page_id: string;
          question: string;
          answer: string;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          page_id?: string;
          question?: string;
          answer?: string;
          is_active?: boolean;
          display_order?: number;
          created_at?: string;
          updated_at?: string;
        };
      };
      menu_items: {
        Row: {
          id: string;
          page_id: string;
          name: string;
          description: string | null;
          price: number | null;
          display_order: number | null;
          is_active: boolean | null;
          is_featured: boolean | null;
          media_id: string | null;
          created_at: string | null;
          updated_at: string | null;
          category_id: string | null;
          created_by: string | null;
          updated_by: string | null;
        };
        Insert: {
          id?: string;
          page_id: string;
          name: string;
          description?: string | null;
          price?: number | null;
          display_order?: number | null;
          is_active?: boolean | null;
          is_featured?: boolean | null;
          media_id?: string | null;
          created_at?: string;
          updated_at?: string;
          category_id?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
        };
        Update: {
          id?: string;
          page_id?: string;
          name?: string;
          description?: string | null;
          price?: number | null;
          display_order?: number | null;
          is_active?: boolean | null;
          is_featured?: boolean | null;
          media_id?: string | null;
          created_at?: string;
          updated_at?: string;
          category_id?: string | null;
          created_by?: string | null;
          updated_by?: string | null;
        };
      };
      page_features: {
        Row: {
          id: string;
          page_key: string;
          title: string;
          description: string | null;
          icon: string | null;
          media_id: string | null;
          display_order: number;
          is_active: boolean;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id?: string;
          page_key: string;
          title: string;
          description?: string | null;
          icon?: string | null;
          media_id?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          page_key?: string;
          title?: string;
          description?: string | null;
          icon?: string | null;
          media_id?: string | null;
          display_order?: number;
          is_active?: boolean;
          created_at?: string;
          updated_at?: string;
        };
      };
      room_layouts: {
        Row: {
          id: string;
          page_id: string;
          layout_name: string;
          capacity_min: number | null;
          capacity_max: number | null;
          description: string | null;
          icon_class: string | null;
          display_order: number | null;
          is_active: boolean | null;
          created_at: string | null;
          updated_at: string | null;
        };
        Insert: {
          id?: string;
          page_id: string;
          layout_name: string;
          capacity_min?: number | null;
          capacity_max?: number | null;
          description?: string | null;
          icon_class?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
        };
        Update: {
          id?: string;
          page_id?: string;
          layout_name?: string;
          capacity_min?: number | null;
          capacity_max?: number | null;
          description?: string | null;
          icon_class?: string | null;
          display_order?: number | null;
          is_active?: boolean | null;
          created_at?: string;
          updated_at?: string;
        };
      };
    };
  };
};

export type TablesInsert<TableName extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][TableName]['Insert'];

export type TablesUpdate<TableName extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][TableName]['Update'];

export type Tables<TableName extends keyof Database['public']['Tables']> = 
  Database['public']['Tables'][TableName]['Row'];