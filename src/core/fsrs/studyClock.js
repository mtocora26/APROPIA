/**
 * Reloj de estudio. El repaso espaciado cuenta «días»; pero aquí se estudia en tutoría, 2 o 3 veces por
 * semana, y nadie entra entre sesiones. Si un día de repaso fuera un día real, casi nada estaría listo
 * en la sesión siguiente. Con este reloj un «día de estudio» dura STUDY_DAY_REAL_DAYS días reales: lo que
 * pide repasarse «mañana» queda listo en la sesión que viene, aunque pasen 2 días.
 *
 * Las fechas guardadas (`due`, `lastReview`) y las que se comparan con ellas salen del mismo reloj, así que
 * FSRS no cambia: solo se le pasa esta hora en vez de la real. Arranca en STUDY_CLOCK_START para que
 * lo ya guardado con hora real siga siendo coherente.
 */
export const STUDY_DAY_REAL_DAYS = 1.5

export const STUDY_CLOCK_START = new Date('2026-11-12T00:00:00.000Z')

/** La hora de estudio de un instante real (por defecto, ahora). */
export function studyNow(real = new Date()) {
  const at = real instanceof Date ? real : new Date(real)
  return new Date(STUDY_CLOCK_START.getTime() + (at - STUDY_CLOCK_START) / STUDY_DAY_REAL_DAYS)
}

/** Días de estudio → días reales aproximados, para mostrarle a una persona «vuelve en ~N d». */
export const realDays = (studyDays) => Math.round(studyDays * STUDY_DAY_REAL_DAYS)
