import test from 'node:test'
import assert from 'node:assert/strict'
import { createTools } from '../lib/plugin/tools.js'
class T { map=new Map(); get(k){return this.map.get(k)}; entries(){return this.map.entries()}; get size(){return this.map.size}; async put(k,v){this.map.set(k,v)} }
test('custom playbook version drives coverage', async () => {
  const contracts = new T(), playbooks = new T()
  const tools = createTools({ contracts, playbooks, baseDir: '/tmp/legal-playbook' })
  const by = Object.fromEntries(tools.map((tool) => [tool.name, tool]))
  const tree = await by['legal_clause_tree'].execute({ contract_text: '1. CONFIDENTIALITY\nKeep it secret.\n2. GOVERNING LAW\nDelaware.', contract_id: 'c1' }, { callId: 'p' })
  await by['legal_playbook_register'].execute({ version: 'v2', keys: ['confidentiality', 'governing_law'] }, { callId: 'p' })
  const check = await by['legal_playbook_check'].execute({ contract_id: tree.contract_id, version: 'v2' }, { callId: 'p' })
  assert.equal(check.coverage, 1)
  assert.deepEqual(check.missing, [])
})

test('unknown custom playbook keys are rejected with the available keys', async () => {
  const contracts = new T(), playbooks = new T()
  const tools = createTools({ contracts, playbooks, baseDir: '/tmp/legal-playbook' })
  const by = Object.fromEntries(tools.map((tool) => [tool.name, tool]))
  await assert.rejects(
    () => by['legal_playbook_register'].execute({ version: 'v9', keys: ['force_majeure'] }, { callId: 'p' }),
    (error) => {
      assert.equal(error.code, 'E_PLAYBOOK_UNKNOWN_KEY')
      assert.match(error.message, /confidentiality/)
      return true
    },
  )
  assert.equal(playbooks.size, 0)
})

test('custom playbook present is the intersection and coverage never exceeds 1', async () => {
  const contracts = new T(), playbooks = new T()
  const tools = createTools({ contracts, playbooks, baseDir: '/tmp/legal-playbook' })
  const by = Object.fromEntries(tools.map((tool) => [tool.name, tool]))
  const tree = await by['legal_clause_tree'].execute({
    contract_text: '1. CONFIDENTIALITY\nSecret.\n2. PAYMENT\nNet 30.\n3. TERMINATION\nEither party.',
    contract_id: 'c3',
  }, { callId: 'p' })
  await by['legal_playbook_register'].execute({ version: 'v3', keys: ['confidentiality', 'data_protection'] }, { callId: 'p' })
  const check = await by['legal_playbook_check'].execute({ contract_id: tree.contract_id, version: 'v3' }, { callId: 'p' })
  assert.deepEqual(check.present, ['confidentiality'])
  assert.deepEqual(check.missing, ['data_protection'])
  assert.equal(check.coverage, 0.5)
  assert.ok(check.coverage <= 1)
})
