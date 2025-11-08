import { supabase } from '../client/supabase';

/**
 * Récupère l'ID du session_compo pour une session et une UE données.
 */
async function fetchSessionCompoId(sessionId, ueCode) {
  const { data, error } = await supabase
    .from('session_compo')
    .select('id')
    .eq('session', sessionId)
    .eq('ue', ueCode)
    .single();
  if (error || !data) {
    console.error('Erreur fetch session_compo :', error?.message || 'Aucune entrée trouvée');
    return null;
  }
  return data.id;
}

/**
 * Récupère l'ID de l'event (épreuve) pour une session, une UE et un label d'épreuve.
 */
async function fetchEventId(sessionId, ueCode, eventLabel) {
  const sessionCompoId = await fetchSessionCompoId(sessionId, ueCode);
  if (!sessionCompoId) return null;

  const { data, error } = await supabase
    .from('event')
    .select('id')
    .eq('session_compo', sessionCompoId)
    .eq('label', eventLabel)
    .single();
  if (error || !data) {
    console.error('Erreur fetch event :', error?.message || 'Aucun event trouvé');
    return null;
  }
  return data.id;
}

/**
 * Récupère les locaux disponibles (non encore assignés) pour une épreuve.
 */
export const fetchAvailableLocaux = async (sessionId, ueCode, eventLabel) => {
  const eventId = await fetchEventId(sessionId, ueCode, eventLabel);
  if (!eventId) return [];

  // Récupérer les locaux déjà assignés
  const { data: assignedData, error: assignedError } = await supabase
    .from('examination_room')
    .select('room')
    .eq('event', eventId);
  if (assignedError) {
    console.error('Erreur fetch locaux assignés :', assignedError.message);
    return [];
  }
  const assignedRooms = assignedData.map(r => r.room);

  // Récupérer tous les locaux
  const { data: allRooms, error: roomsError } = await supabase
    .from('room')
    .select('label, capacity');
  if (roomsError) {
    console.error('Erreur fetch tous les locaux :', roomsError.message);
    return [];
  }

  // Filtrer les locaux non encore assignés
  return allRooms.filter(room => !assignedRooms.includes(room.label));
};

/**
 * Récupère les locaux déjà assignés à une épreuve.
 */
export const fetchAssignedLocaux = async (sessionId, ueCode, eventLabel) => {
  const eventId = await fetchEventId(sessionId, ueCode, eventLabel);
  if (!eventId) return [];

  const { data, error } = await supabase
    .from('examination_room')
    .select('id, room:room(label), surveillant:supervisor')
    .eq('event', eventId);
  if (error) {
    console.error('Erreur fetch examination_room :', error.message);
    return [];
  }

  return data.map(entry => ({
    id: entry.id,
    label: entry.room?.label || entry.room,
    surveillant: entry.surveillant || 'Non attribué'
  }));
};

/**
 * Ajoute un local à une épreuve.
 */
export const addLocalToEpreuve = async (sessionId, ueCode, eventLabel, roomLabel) => {
  const eventId = await fetchEventId(sessionId, ueCode, eventLabel);
  if (!eventId) return;

  const { error } = await supabase
    .from('examination_room')
    .insert([{ event: eventId, room: roomLabel, supervisor: null }]);
  if (error) {
    console.error('Erreur ajout local à l\'épreuve :', error.message);
  }
};
