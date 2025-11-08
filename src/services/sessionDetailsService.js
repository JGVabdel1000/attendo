import { supabase } from '../client/supabase';

export const fetchSessionDetails = async (sessionId) => {
    const {data} = await supabase
        .from('session_compo')
        .select('ue')
        .eq('session', sessionId);

    const { data: sessionData} = await supabase
        .from('session')
        .select('label')
        .eq('id', sessionId)
        .single();



    return { sessionDetails: data || [], sessionName: sessionData.label || '' };
};


export const fetchAvailableUEs = async (sessionId) => {
    const { data: associatedUEs, error: associatedError } = await supabase
      .from('session_compo')
      .select('ue')
      .eq('session', sessionId);
  
    if (associatedError) {
      console.error('Erreur lors de la récupération des UE associées:', associatedError.message);
      return [];
    }
    const associatedUEIds = associatedUEs.map((ue) => ue.ue);
    const { data: availableUEs, error: availableError } = await supabase
      .from('ue')
      .select()
      .not('ue', 'in', `(${associatedUEIds.join(',')})`);

    if (availableError) {
      console.error('Erreur lors de la récupération des UE disponibles:', availableError.message);
      return [];
    }
  
    return availableUEs;
  };
  
  export const addUEToSession = async (sessionId, ueId) => {
    const { data, error } = await supabase
      .from('session_compo')
      .insert([{ session: sessionId, ue: ueId }]);
  
    if (error) {
      console.error('Erreur lors de l\'ajout de l\'UE à la session:', error.message);
      return null;
    }
  
    return data;
  };