import { TO_BE } from './toBe.js'
import { PRESENT_SIMPLE } from './presentSimple.js'
import { PAST_SIMPLE } from './pastSimple.js'
import { PRESENT_PERFECT } from './presentPerfect.js'
import { PAST_PERFECT } from './pastPerfect.js'
import { PAST_SIMPLE_VS_PERFECT } from './pastSimpleVsPerfect.js'
import { PRESENT_PERFECT_VS_PAST_PERFECT } from './presentPerfectVsPastPerfect.js'
import { QUIZ_PAST_SIMPLE_VS_PERFECT } from './quizPastSimpleVsPerfect.js'
import { QUIZ_PRESENT_PERFECT_VS_PAST_PERFECT } from './quizPresentPerfectVsPastPerfect.js'
import { PRESENT_CONTINUOUS } from './presentContinuous.js'
import { PRESENT_PERFECT_CONTINUOUS } from './presentPerfectContinuous.js'
import { PAST_CONTINUOUS } from './pastContinuous.js'
import { curateForAttention } from './curate.js'

// Un módulo por tiempo verbal. Para agregar un tema: crear su archivo y listarlo aquí.
export const ENGLISH_TENSES = {
  id: 'english-tenses',
  title: 'English: tiempos verbales',
  language: 'en',
  level: 'B1',
  modules: [
    TO_BE,
    PRESENT_SIMPLE,
    PAST_SIMPLE,
    PRESENT_PERFECT,
    PAST_PERFECT,
    PAST_SIMPLE_VS_PERFECT,
    PRESENT_PERFECT_VS_PAST_PERFECT,
    QUIZ_PAST_SIMPLE_VS_PERFECT,
    QUIZ_PRESENT_PERFECT_VS_PAST_PERFECT,
    PRESENT_CONTINUOUS,
    PRESENT_PERFECT_CONTINUOUS,
    PAST_CONTINUOUS,
  ].map(curateForAttention),
}
