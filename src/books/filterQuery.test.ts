import assert from 'node:assert/strict'
import test from 'node:test'
import { filterQuery } from './filterQuery.ts'

test('holds only what differs from the defaults', () => {
  assert.equal(filterQuery(['nsfw'], new Set(['nsfw'])), '')
  assert.equal(filterQuery(['nsfw'], new Set(['history', 'data'])), '?show=nsfw&hide=data,history')
})
