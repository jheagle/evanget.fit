import assert from 'node:assert/strict'
import test from 'node:test'
import { tagsOff } from './tagsOff.ts'

test('starts from the defaults, then follows the address', () => {
  assert.deepEqual([...tagsOff(['nsfw'], new URLSearchParams(''))], ['nsfw'])
  assert.deepEqual([...tagsOff(['nsfw'], new URLSearchParams('?show=nsfw&hide=history'))], ['history'])
})
