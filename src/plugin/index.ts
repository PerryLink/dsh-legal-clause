import path from'node:path';import type{Context}from'@deepseek-ai/cordis';import{createTools}from'./tools.js';import{openClause}from'./storage.js'
export{detectTechTransferArchetype,reviewTechTransferContract,TECH_TRANSFER_DISCLAIMER,TECH_TRANSFER_RULES}from'../core/cn-tech-transfer.js'
export type{SuppressedRuleEntry,TechTransferArchetype,TechTransferFinding,TechTransferReviewData,TechTransferReviewOptions,TechTransferRuleDef,TechTransferStance}from'../core/cn-tech-transfer.js'
export const name='dsh-legal-clause';export const inject=['tools','storageDomain']
export async function apply(ctx: Context): Promise<void> {
  const baseDir = process.env.DSH_CLAUSE_HOME ?? path.join(process.env.DSH_HOME ?? process.cwd(), 'storages', 'dsh-legal-clause')
  const fiber = (ctx as { fiber?: { isDisposed?: boolean; uid?: number | null; signal?: AbortSignal } }).fiber
  if (fiber?.isDisposed || fiber?.signal?.aborted || fiber?.uid === null) return
  const { contracts, playbooks } = await openClause(ctx)
  if (fiber?.isDisposed || fiber?.signal?.aborted || fiber?.uid === null) return
  const registerTools = () => {
    const disposers = createTools({ contracts, playbooks, baseDir }).map((t) => ctx.tools.register(t))
    return () => {
      for (let i = disposers.length - 1; i >= 0; i -= 1) {
        if (typeof disposers[i] === 'function') disposers[i]()
      }
    }
  }
  if (typeof ctx.effect === 'function') ctx.effect(registerTools, 'dsh-legal-clause: tools')
  else registerTools()
}
