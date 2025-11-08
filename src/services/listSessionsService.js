import { supabase } from '../client/supabase';

export const fetchSessions = async () => {
  const { data, error } = await supabase.from('session').select('*');
  if (error) {
    console.error('Erreur lors de la récupération des sessions:', error.message);
    return [];
  }
  return data;
};

export const addSession = async (sessionName) => {
  const { data, error } = await supabase.from('session').insert([{ label: sessionName }]);
  if (error) {
    console.error('Erreur lors de l ajout de la session:', error.message);
    return null;
  }
  return data;
};