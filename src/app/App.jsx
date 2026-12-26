import { lazy, Suspense, useEffect } from 'react'
import { BrowserRouter, Navigate, Outlet, Route, Routes, useLocation, useMatch, useNavigate } from 'react-router-dom'
import { usePlayerStats } from '../hooks/usePlayerStats.js'
import { appEvents } from './appEvents.js'
import AppHeader, { SideNav } from './AppHeader.jsx'
import { rememberVisit } from './lastVisit.js'
import { LANGUAGES_PATH, LEARN_PATH, TODAY_PATH } from './navigation.js'
import {
  asksForDemoMode,
  DEMO_FORCED,
  DEMO_HOME,
  DEMO_OFF_PATH,
  DEMO_ON_PATH,
  isDemoMode,
  isDemoPath,
  locksOnVisit,
  markOrganizerDevice,
  setDemoMode,
} from './demoMode.js'
import { studentRepository } from './progressRepository.js'
import { AuthContext } from '../features/auth/authContext.js'
import { APLIKA_ARCADE_PATH, APLIKA_CLASSES_PATH, APLIKA_GAMES_HISTORY_PATH, APLIKA_GAMES_PATH, APLIKA_PATH, APLIKA_STUDENTS_PATH, LEGACY_REDIRECTS } from '../features/aplika/paths.js'
import LegacyRedirect from '../features/aplika/LegacyRedirect.jsx'
import { useAuth } from '../features/auth/authContext.js'
import SyncNotice from '../features/auth/SyncNotice.jsx'
import RequireAuth from '../features/auth/RequireAuth.jsx'
import StudentProvider from '../features/students/StudentProvider.jsx'
import { LANDING_PATH } from '../features/routes/paths.js'
import LandingPage from '../features/landing/LandingPage.jsx'
import FeriaPage from '../features/feria/FeriaPage.jsx'
const AplikaHome = lazy(() => import('../features/aplika/AplikaHome.jsx'))
const LoginPage = lazy(() => import('../features/auth/LoginPage.jsx'))
const CoursePage = lazy(() => import('../features/course/CoursePage.jsx'))
const LabPage = lazy(() => import('../features/sandbox/LabPage.jsx'))
const DemoExercisePage = lazy(() => import('../features/exercises/demo/DemoExercisePage.jsx'))
const LessonPage = lazy(() => import('../features/lessons/LessonPage.jsx'))
const FlashcardReviewPage = lazy(() => import('../features/flashcards/FlashcardReviewPage.jsx'))
const StudiedPage = lazy(() => import('../features/english/StudiedPage.jsx'))
const EnglishRoutePage = lazy(() => import('../features/english/RoutePage.jsx'))
const EnglishPlanPage = lazy(() => import('../features/languages/EnglishPlanPage.jsx'))
const FrenchPlanPage = lazy(() => import('../features/languages/FrenchPlanPage.jsx'))
const PronunciationPage = lazy(() => import('../features/english/PronunciationPage.jsx'))
const PracticePage = lazy(() => import('../features/practice/PracticePage.jsx'))
const VerbsPage = lazy(() => import('../features/verbs/VerbsPage.jsx'))
const QuizzesPage = lazy(() => import('../features/english/QuizzesPage.jsx'))
const FlashcardsPage = lazy(() => import('../features/flashcards/FlashcardsPage.jsx'))
const EndSessionPage = lazy(() => import('../features/tutoring/EndSessionPage.jsx'))
const RecapPage = lazy(() => import('../features/tutoring/RecapPage.jsx'))
const ClassesPage = lazy(() => import('../features/classes/ClassesPage.jsx'))
const ClassModePage = lazy(() => import('../features/lessons/ClassModePage.jsx'))
const StudentsPage = lazy(() => import('../features/students/StudentsPage.jsx'))
const HomePage = lazy(() => import('./HomePage.jsx'))
const TodayPage = lazy(() => import('./TodayPage.jsx'))
const LearnPage = lazy(() => import('./MenuPages.jsx').then((module) => ({ default: module.LearnPage })))
const LanguagesPage = lazy(() => import('./MenuPages.jsx').then((module) => ({ default: module.LanguagesPage })))
const NotesUploadPage = lazy(() => import('../features/routes/NotesUploadPage.jsx'))
const RoutePlanPage = lazy(() => import('../features/routes/RoutePlanPage.jsx'))
const ChallengeHomePage = lazy(() => import('../features/challenge/ChallengeHomePage.jsx'))
const ChallengePlayPage = lazy(() => import('../features/challenge/ChallengePlayPage.jsx'))
const SaberPage = lazy(() => import('../features/saber/SaberPage.jsx'))
const GamesPage = lazy(() => import('../features/games/GamesPage.jsx'))
const ArcadePage = lazy(() => import('../features/arcade/ArcadePage.jsx'))
const GameHistoryPage = lazy(() => import('../features/games/GameHistoryPage.jsx'))
const ChallengeBoardPage = lazy(() => import('../features/challenge/ChallengeBoardPage.jsx'))

import '../features/gamification/gamification.css'
import '../features/students/students.css'
import './App.css'

/** The first page: the login, or Hoy when there is a session. */
function Home() {
  const { user } = useAuth()
  return <Navigate to={user ? TODAY_PATH : '/login'} replace />
}

function AppShell() {
  const stats = usePlayerStats({ events: appEvents })

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<DemoGate />}>
        <Route path={DEMO_ON_PATH} element={<DemoSwitch on />} />
        <Route path={DEMO_OFF_PATH} element={<DemoSwitch on={false} />} />
        <Route path="/" element={<Home />} />
        <Route path={LANDING_PATH} element={<LandingPage />} />
        <Route path="/feria" element={<FeriaPage />} />
        <Route
          path="/reto/ranking"
          element={
            <Suspense fallback={<p role="status">Cargando…</p>}>
              <ChallengeBoardPage />
            </Suspense>
          }
        />
        <Route element={<AppLayout stats={stats} />}>
          <Route path={TODAY_PATH} element={<RequireAuth><TodayPage stats={stats} /></RequireAuth>} />
          <Route path={LEARN_PATH} element={<RequireAuth><LearnPage /></RequireAuth>} />
          <Route path={LANGUAGES_PATH} element={<RequireAuth><LanguagesPage /></RequireAuth>} />
          <Route path="/inicio" element={<HomePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/apuntes" element={<RequireAuth><NotesUploadPage /></RequireAuth>} />
          <Route path="/ruta/:courseId" element={<RequireAuth><RoutePlanPage /></RequireAuth>} />
          <Route path="/reto" element={<ChallengeHomePage />} />
          <Route path="/reto/jugar/:topicId" element={<ChallengePlayPage />} />
          <Route path="/clase/:courseId/:lessonId" element={<RequireAuth><ClassModePage /></RequireAuth>} />
          <Route path="/laboratorio" element={<RequireAuth><LabPage /></RequireAuth>} />
          <Route path="/recap" element={<RequireAuth><RecapPage /></RequireAuth>} />
          <Route path="/tutoria" element={<RequireAuth><EndSessionPage /></RequireAuth>} />
          <Route path="/ingles/plan/:topicId?/:activityId?" element={<RequireAuth><EnglishPlanPage /></RequireAuth>} />
          <Route path="/frances/plan/:topicId?/:activityId?" element={<RequireAuth><FrenchPlanPage /></RequireAuth>} />
          <Route path="/ingles/ruta/:week?" element={<RequireAuth><EnglishRoutePage /></RequireAuth>} />
          <Route path="/ingles/pronunciacion" element={<RequireAuth><PronunciationPage /></RequireAuth>} />
          <Route path="/ingles/estudiado" element={<RequireAuth><StudiedPage /></RequireAuth>} />
          <Route path={APLIKA_PATH} element={<RequireAuth><AplikaHome /></RequireAuth>} />
          <Route path={APLIKA_CLASSES_PATH} element={<RequireAuth><ClassesPage /></RequireAuth>} />
          <Route path={`${APLIKA_ARCADE_PATH}/:gameId?`} element={<RequireAuth><ArcadePage /></RequireAuth>} />
          <Route path={APLIKA_GAMES_HISTORY_PATH} element={<RequireAuth><GameHistoryPage /></RequireAuth>} />
          <Route path={`${APLIKA_GAMES_PATH}/:gameId?`} element={<RequireAuth><GamesPage /></RequireAuth>} />
          <Route path={APLIKA_STUDENTS_PATH} element={<RequireAuth><StudentsPage /></RequireAuth>} />
          {LEGACY_REDIRECTS.map(([from, to]) => (
            <Route key={from} path={from} element={<LegacyRedirect to={to} />} />
          ))}
          <Route path="/saber" element={<RequireAuth><SaberPage /></RequireAuth>} />
          <Route path="/saber/progreso" element={<RequireAuth><SaberPage view="progreso" /></RequireAuth>} />
          <Route path="/saber/ruta/:moduleId?/:topicId?" element={<RequireAuth><SaberPage view="ruta" /></RequireAuth>} />
          <Route path="/practica" element={<RequireAuth><PracticePage /></RequireAuth>} />
          <Route path="/verbos" element={<RequireAuth><VerbsPage /></RequireAuth>} />
          <Route path="/cuestionarios" element={<RequireAuth><QuizzesPage /></RequireAuth>} />
          <Route path="/flashcards" element={<RequireAuth><FlashcardsPage /></RequireAuth>} />
          <Route path="/flashcards/:deckId" element={<RequireAuth><FlashcardReviewPage /></RequireAuth>} />
          <Route path="/practica/demo" element={<RequireAuth><DemoExercisePage /></RequireAuth>} />
          <Route path="/curso/:courseId" element={<RequireAuth><CoursePage /></RequireAuth>} />
          <Route path="/curso/:courseId/leccion/:lessonId" element={<RequireAuth><LessonPage /></RequireAuth>} />
        </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

/**
 * In modo feria, anything outside the demo sends the visitor to the Reto.
 * Opening `/feria` (the printed QR) turns it on, except on the organizer's device.
 */
function DemoGate() {
  const { pathname, search } = useLocation()
  const asked = asksForDemoMode(search) || locksOnVisit(pathname)

  useEffect(() => {
    if (asked) setDemoMode(true)
  }, [asked])

  if ((asked || isDemoMode()) && !isDemoPath(pathname)) return <Navigate to={DEMO_HOME} replace />
  return <Outlet />
}

function DemoSwitch({ on }) {
  const navigate = useNavigate()

  useEffect(() => {
    if (DEMO_FORCED) return
    setDemoMode(on)
    // Whoever turns it off is the organizer: /feria stops locking this device.
    if (!on) markOrganizerDevice()
    navigate(on ? DEMO_HOME : '/inicio', { replace: true })
  }, [on, navigate])

  if (DEMO_FORCED) {
    return <p role="status">Esta versión de APROPIA siempre está en modo feria.</p>
  }
  return <p role="status">{on ? 'Activando el modo feria…' : 'Saliendo del modo feria. Este equipo queda como organizador…'}</p>
}

function AppLayout({ stats }) {
  const onLesson = useMatch('/curso/:courseId/leccion/:lessonId')
  const onDeck = useMatch('/flashcards/:deckId')
  const onChallenge = useMatch('/reto/jugar/:topicId')
  const immersive = Boolean(onLesson || onDeck || onChallenge)
  const { pathname } = useLocation()
  const { user } = useAuth()

  useEffect(() => rememberVisit(pathname), [pathname])

  return (
    <>
      <a className="skip-link" href="#contenido">
        Saltar al contenido
      </a>
      <AppHeader stats={stats} immersive={immersive} demo={isDemoMode()} />
      <SyncNotice />

      <div className="app-body">
        {!immersive && user && !isDemoMode() && <SideNav />}
        <div className="app-content">
          <main className="app-main" id="contenido" tabIndex={-1}>
            <Suspense fallback={<p role="status">Cargando…</p>}>
              <Outlet />
            </Suspense>
          </main>
        </div>
      </div>
    </>
  )
}

function App({ user = null }) {
  return (
    <AuthContext.Provider value={{ user }}>
      <StudentProvider studentRepository={studentRepository}>
        <AppShell />
      </StudentProvider>
    </AuthContext.Provider>
  )
}

export default App
