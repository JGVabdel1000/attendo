import { defineStore } from 'pinia';
import { supabase } from '../client/supabase';
export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
  }),
  actions: {
    async fetchUser() {
      const { data: { user } } = await supabase.auth.getUser();
      this.user = user;
    },
    async signOut() {
      await supabase.auth.signOut();
      this.user = null;
    },
  },
});