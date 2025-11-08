import { supabase } from '../client/supabase';

export async function getExaminationRoomId(sessionId, ueCode, eventLabel, roomLabel) {
  const { data, error } = await supabase
    .from('examination_room')
    .select(`
      id,
      room,
      event (
        label,
        session_compo (
          session,
          ue
        )
      )
    `)
    .eq('room', roomLabel)
    .eq('event.label', eventLabel)
    .eq('event.session_compo.session', sessionId)
    .eq('event.session_compo.ue', ueCode);

  if (error) throw error;
  if (!data || data.length === 0) return null;

  if (data.length > 1) {
    console.warn(`⚠️ Plusieurs examination_room trouvés pour session=${sessionId}, ue=${ueCode}, event=${eventLabel}, room=${roomLabel}`);
  }

  return data[0].id;
}

export async function fetchEtudiantsInscrits(ueCode) {
  const { data, error } = await supabase
    .from('pae')
    .select(`
      student:student_id (
        student_id,
        firstname,
        lastname
      ),
      group
    `)
    .eq('ue', ueCode); 

  if (error) throw error;

  return data.map(entry => ({
    matricule: entry.student.student_id,
    group: entry.group,
    nom: entry.student.lastname,
    prenom: entry.student.firstname
  }));
}

export async function fetchPresenceStatus(sessionId, ueCode, eventLabel, localLabel) {
  const roomId = await getExaminationRoomId(sessionId, ueCode, eventLabel, localLabel);
  if (!roomId) return [];

  const { data, error } = await supabase
    .from('examination')
    .select('student')
    .eq('examination_room', roomId);

  if (error) throw error;

  return data.map(entry => entry.student);
}

export async function togglePresence(sessionId, ueCode, eventLabel, localLabel, studentId, isPresent) {
  const roomId = await getExaminationRoomId(sessionId, ueCode, eventLabel, localLabel);
  if (!roomId) throw new Error("Aucune salle trouvée");

  if (isPresent) {
    const { error } = await supabase
      .from('examination')
      .insert([{
        student: studentId,
        examination_room: roomId
      }]);
    if (error) throw error;
  } else {
    const { error } = await supabase
      .from('examination')
      .delete()
      .match({
        student: studentId,
        examination_room: roomId
      });
    if (error) throw error;
  }
}

export async function fetchSupervisorForLocal(sessionId, ueCode, eventLabel, localLabel) {
  const { data, error } = await supabase
    .from('examination_room')
    .select(`
      id,
      supervisor,
      room,
      event (
        label,
        session_compo (
          session,
          ue
        )
      )
    `)
    .eq('room', localLabel)
    .eq('event.label', eventLabel)
    .eq('event.session_compo.session', sessionId)
    .eq('event.session_compo.ue', ueCode);

  if (error) throw error;
  if (!data || data.length === 0) return null;

  if (data.length > 1) {
    console.warn(`⚠️ Plusieurs examination_room trouvés pour ce local, on prend le premier`);
  }

  return data[0].supervisor ?? null;
}

export async function updateSupervisorForLocal(sessionId, ueCode, eventLabel, localLabel, newSupervisor) {
  const { data, error } = await supabase
    .from('examination_room')
    .select(`
      id,
      room,
      event (
        label,
        session_compo (
          session,
          ue
        )
      )
    `)
    .eq('room', localLabel)
    .eq('event.label', eventLabel)
    .eq('event.session_compo.session', sessionId)
    .eq('event.session_compo.ue', ueCode);

  if (error) throw error;
  if (!data || data.length === 0) throw new Error("Aucune salle trouvée pour cette configuration.");

  if (data.length > 1) {
    console.warn(`⚠️ Plusieurs salles trouvées, on met à jour la première`);
  }

  const { error: updateError } = await supabase
    .from('examination_room')
    .update({ supervisor: newSupervisor })
    .eq('id', data[0].id);

  if (updateError) throw updateError;
}
