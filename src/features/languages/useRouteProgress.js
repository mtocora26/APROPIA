import { useState } from 'react'
import { appEvents } from '../../app/appEvents.js'
import { APP_EVENTS } from '../../core/events/eventBus.js'
import { isOwnProfile, recordActivity } from '../../core/gamification/activity.js'
import { localDateKey } from '../../core/gamification/playerStats.js'
import { completeActivity, entryOf, readRoutes, saveEntry, writeNote } from '../../core/languages/progress.js'
import { useStudents } from '../students/studentContext.js'

/** Progress of one language route for the active profile: read, mark an activity and keep a note. */
export function useRouteProgress(language) {
  const { activeStudent } = useStudents()
  const [students, setStudents] = useState(readRoutes)
  const [error, setError] = useState('')

  function save(change) {
    try {
      setStudents(saveEntry(activeStudent.id, language, change))
      setError('')
      return true
    } catch {
      setError('No se pudo guardar tu avance en este navegador.')
      return false
    }
  }

  return {
    entry: entryOf(students, activeStudent.id, language),
    error,
    complete(id, result) {
      if (!save((entry) => completeActivity(entry, id, localDateKey(new Date()), result))) return
      if (!isOwnProfile(activeStudent.id)) return
      recordActivity(result?.total || 1)
      appEvents.emit(APP_EVENTS.PROGRESS_SAVED)
    },
    note: (id, value) => save((entry) => writeNote(entry, id, value)),
  }
}
