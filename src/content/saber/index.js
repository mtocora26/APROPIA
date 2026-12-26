import { buildCatalog } from '../../core/saber/catalog.js'
import { CONTEXTS as CC_C, QUESTIONS as CC_Q } from './banks/cc.js'
import { QUESTIONS as CE_Q } from './banks/ce.js'
import { QUESTIONS as CE2_Q } from './banks/ce-extra.js'
import { CONTEXTS as DS_C, QUESTIONS as DS_Q } from './banks/ds.js'
import { CONTEXTS as FP_C, QUESTIONS as FP_Q } from './banks/fp.js'
import { CONTEXTS as GEN_C, QUESTIONS as GEN_Q } from './banks/gen.js'
import { CONTEXTS as GENLC_C, QUESTIONS as GENLC_Q } from './banks/gen-lc.js'
import { CONTEXTS as IN_C, QUESTIONS as IN_Q } from './banks/in.js'
import { CONTEXTS as LC_C, QUESTIONS as LC_Q } from './banks/lc.js'
import { CONTEXTS as LC26_C, QUESTIONS as LC26_Q } from './banks/lc26.js'
import { CONTEXTS as PC_C, QUESTIONS as PC_Q } from './banks/pc.js'
import { CONTEXTS as RC_C, QUESTIONS as RC_Q } from './banks/rc.js'
import { CONTEXTS as S11_C, QUESTIONS as S11_Q } from './banks/s11.js'
import { CONTEXTS as S11LC_C, QUESTIONS as S11LC_Q } from './banks/s11lc.js'
import { CONTEXTS as S2_C, QUESTIONS as S2_Q } from './banks/s2.js'
import { CONTEXTS as TYT_C, QUESTIONS as TYT_Q } from './banks/tyt.js'
import { CONTEXTS as TYTLC_C, QUESTIONS as TYTLC_Q } from './banks/tytlc.js'
import { EXPLANATIONS } from './explanations.js'
import { MODULES } from './modules.js'
import { TEMPLATES } from './templates/index.js'
import { TOPICS } from './topics.js'
import { TOPICS_LC } from './topicsLc.js'
import { TRAINING_META } from './trainingMeta.js'
import { TRAINING_META_LC } from './trainingMetaLc.js'

const bank = (QUESTIONS, CONTEXTS) => ({ QUESTIONS, CONTEXTS })

/** Ya están en el cuadernillo de Lectura Crítica de 2018 (Q17, Q19, Q24 y Q23). */
const REPEATED_LC = ['TYTLC-Q19', 'TYTLC-Q20', 'LC26-Q10', 'LC26-Q11']

/** Temas de ensayo de Comunicación Escrita: los oficiales primero. No se califican solos; ver `writing.js`. */
export const ESSAYS = [...CE_Q, ...CE2_Q, ...GEN_Q.filter((q) => q.kind === 'essay')]
  .filter((q) => !q.id.startsWith('S2-'))
  .sort((a, b) => Number(Boolean(a.generated)) - Number(Boolean(b.generated)))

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
    LC26: bank(LC26_Q, LC26_C),
    TYTLC: bank(TYTLC_Q, TYTLC_C),
    S11LC: bank(S11LC_Q, S11LC_C),
    GEN: bank([...GEN_Q, ...GENLC_Q], [...GEN_C, ...GENLC_C]),
  },
  explanations: EXPLANATIONS,
  trainingMeta: { ...TRAINING_META, ...TRAINING_META_LC },
  topics: { ...TOPICS, LC: TOPICS_LC },
  templates: TEMPLATES,
  duplicates: REPEATED_LC,
})
