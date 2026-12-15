import { Language, MenuItem, Reservation } from '../types';
import { supabase } from './supabase';
import { MENU_ITEMS } from '../data/menu';

export interface ReservationNotificationStatus {
  emailConfigured: boolean;
  restaurantEmailSent: boolean;
  customerEmailSent: boolean;
}

export interface CreateReservationResult {
  reservation: Reservation;
  notifications: ReservationNotificationStatus;
}

export const ApiService = {
  // --- AUTHENTICATION ---

  async login(email: string, password: string): Promise<boolean> {
    const { error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });
    if (error) {
      console.error('Supabase auth failed:', error.message);
      return false;
    }
    return true;
  },

  async logout(): Promise<void> {
    await supabase.auth.signOut();
  },

  async checkAuth(): Promise<boolean> {
    const {
      data: { session },
    } = await supabase.auth.getSession();
    return !!session;
  },

  // --- MENU ITEMS ---

  async getMenuItems(): Promise<MenuItem[]> {
    return MENU_ITEMS;
  },

  async addMenuItem(item: MenuItem): Promise<MenuItem[]> {
    const { error } = await supabase
      .from('menu_items')
      .insert([{ ...item, created_at: new Date().toISOString() }]);
    if (error) {
      console.error('Error adding item:', error);
      const saved = localStorage.getItem('barrel37_menu_items');
      const updatedList = [item, ...(saved ? JSON.parse(saved) : MENU_ITEMS)];
      localStorage.setItem('barrel37_menu_items', JSON.stringify(updatedList));
      return updatedList;
    }
    return this.getMenuItems();
  },

  async deleteMenuItem(id: string): Promise<MenuItem[]> {
    const { error } = await supabase.from('menu_items').delete().eq('id', id);
    if (error) {
      console.error('Error deleting item:', error);
      const saved = localStorage.getItem('barrel37_menu_items');
      const currentList = saved ? JSON.parse(saved) : MENU_ITEMS;
      const updatedList = currentList.filter((i: MenuItem) => i.id !== id);
      localStorage.setItem('barrel37_menu_items', JSON.stringify(updatedList));
      return updatedList;
    }
    return this.getMenuItems();
  },

  async resetMenu(): Promise<MenuItem[]> {
    try {
      await supabase.from('menu_items').delete().neq('id', '0');
      await supabase.from('menu_items').insert(MENU_ITEMS);
    } catch {
      localStorage.removeItem('barrel37_menu_items');
    }
    return this.getMenuItems();
  },

  // --- RESERVATIONS ---

  async createReservation(
    reservation: Omit<Reservation, 'confirmationCode'>,
    language: Language = 'pl'
  ): Promise<CreateReservationResult> {
    const { data, error } = await supabase.functions.invoke<CreateReservationResult & { error?: string }>(
      'create-reservation',
      {
        body: {
          ...reservation,
          language,
        },
      }
    );

    if (error) {
      let message = error.message || 'Unable to submit reservation request.';
      const context = (error as { context?: Response }).context;
      if (context && typeof context.json === 'function') {
        try {
          const parsed = await context.json();
          if (parsed && typeof parsed.error === 'string') {
            message = parsed.error;
          }
        } catch {
          // Keep default error message
        }
      }
      throw new Error(message);
    }

    if (!data?.reservation?.confirmationCode) {
      throw new Error('Reservation service returned an incomplete response.');
    }

    return {
      reservation: data.reservation,
      notifications: data.notifications ?? {
        emailConfigured: false,
        restaurantEmailSent: false,
        customerEmailSent: false,
      },
    };
  },

  async getReservations(): Promise<Reservation[]> {
    const { data, error } = await supabase
      .from('reservations')
      .select('*')
      .order('created_at', { ascending: false });

    if (error || !data) {
      throw new Error(error?.message || 'Unable to load reservations from Supabase.');
    }

    return data as Reservation[];
  },

  async deleteReservation(id: string): Promise<void> {
    const { error } = await supabase.from('reservations').delete().eq('id', id);
    if (error) {
      throw new Error(error.message || 'Unable to delete reservation.');
    }
  },
};
