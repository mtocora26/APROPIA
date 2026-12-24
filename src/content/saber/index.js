import { buildCatalog } from '../../core/saber/catalog.js'
import { CONTEXTS as CC_C, QUESTIONS as CC_Q } from './banks/cc.js'
import { CONTEXTS as DS_C, QUESTIONS as DS_Q } from './banks/ds.js'
import { CONTEXTS as FP_C, QUESTIONS as FP_Q } from './banks/fp.js'
import { CONTEXTS as GEN_C, QUESTIONS as GEN_Q } from './banks/gen.js'
import { CONTEXTS as IN_C, QUESTIONS as IN_Q } from './banks/in.js'
import { CONTEXTS as LC_C, QUESTIONS as LC_Q } from './banks/lc.js'
import { CONTEXTS as PC_C, QUESTIONS as PC_Q } from './banks/pc.js'
import { CONTEXTS as RC_C, QUESTIONS as RC_Q } from './banks/rc.js'
import { CONTEXTS as S11_C, QUESTIONS as S11_Q } from './banks/s11.js'
import { CONTEXTS as S2_C, QUESTIONS as S2_Q } from './banks/s2.js'
import { CONTEXTS as TYT_C, QUESTIONS as TYT_Q } from './banks/tyt.js'
import { EXPLANATIONS } from './explanations.js'
import { MODULES } from './modules.js'
import { PORCENTAJES } from './templates/porcentajes.js'
import { TOPICS } from './topics.js'
import { TRAINING_META } from './trainingMeta.js'

const bank = (QUESTIONS, CONTEXTS) => ({ QUESTIONS, CONTEXTS })

/** Catálogo Saber listo para usar (el ensayo CE no entra: no se califica solo). */
export const SABER = buildCatalog({
  modules: MODULES,
  banks: {
    RC: bank(RC_Q, RC_C),
    LC: bank(LC_Q, LC_C),
    CC: bank(CC_Q, CC_C),
    IN: bank(IN_Q, IN_C),
    FP: bank(FP_Q, FP_C),
    DS: bank(DS_Q, DS_C),
    PC: bank(PC_Q, PC_C),
    S2: bank(S2_Q, S2_C),
    TYT: bank(TYT_Q, TYT_C),
    S11: bank(S11_Q, S11_C),
    GEN: bank(GEN_Q, GEN_C),
  },
  explanations: EXPLANATIONS,
  trainingMeta: TRAINING_META,
  topics: TOPICS,
  templates: { RC: { porcentajes: PORCENTAJES } },
})
