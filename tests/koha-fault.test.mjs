import test from 'node:test'
import assert from 'node:assert/strict'
import { hasFault, splitKnown } from '../tools/render.mjs'

const fault = { bug: 44595, from: '26.11', missing: ['account is restricted'] }
const line = 'expected "account is restricted" in the output'

test('a fault counts from its first release until the fix', () => {
  assert.equal(hasFault(fault, '26.05.02.000'), false)
  assert.equal(hasFault(fault, '26.11.00.000'), true)
  assert.equal(hasFault(fault, '27.05.01.000'), true)
  assert.equal(hasFault({ ...fault, fixed_in: '26.11.02' }, '26.11.01.000'), true)
  assert.equal(hasFault({ ...fault, fixed_in: '26.11.02' }, '26.11.02.000'), false)
  assert.equal(hasFault(undefined, '26.11.00.000'), false)
})

test('only the line the fault explains is excused, and only on a Koha that has it', () => {
  assert.deepEqual(splitKnown([line, 'another problem'], fault, '26.11.00.000'), { problems: ['another problem'], known: [line] })
  assert.deepEqual(splitKnown([line], fault, '26.05.02.000'), { problems: [line], known: [] })
})
