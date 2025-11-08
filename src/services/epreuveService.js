import { supabase } from '../client/supabase';

export const fetchEpreuvesByUE = async (sessionId, ue) => {
  const { data: scData, error: scErr } = await supabase
    .from('session_compo')
    .select('id')
    .eq('session', sessionId)
    .eq('ue', ue)
    .single();
  if (scErr) {
    console.error('Erreur fetch session_compo:', scErr.message);
    return { epreuves: [], sessionName: '' };
  }

  const sessionCompoId = scData.id;

  const { data: epreuves, error: eErr } = await supabase
    .from('event')
    .select('id, label, completed')
    .eq('session_compo', sessionCompoId);
  if (eErr) {
    console.error('Erreur fetch épreuves (event) :', eErr.message);
  }

  const { data: session, error: sErr } = await supabase
    .from('session')
    .select('label')
    .eq('id', sessionId)
    .single();
  if (sErr) {
    console.error('Erreur fetch session :', sErr.message);
  }

  return {
    epreuves: epreuves || [],
    sessionName: session?.label || ''
  };
};

export const addEpreuveToUE = async (sessionId, ue, nomEpreuve) => {
  const { data: scData, error: scErr } = await supabase
    .from('session_compo')
    .select('id')
    .eq('session', sessionId)
    .eq('ue', ue)
    .single();
  if (scErr) {
    console.error('Erreur fetch session_compo pour insertion event :', scErr.message);
    return null;
  }

  const { data, error } = await supabase
    .from('event')
    .insert([{
      session_compo: scData.id,
      label: nomEpreuve,
      completed: false
    }]);
  if (error) {
    console.error("Erreur ajout épreuve (event) :", error.message);
    return null;
  }

  return data;
};
