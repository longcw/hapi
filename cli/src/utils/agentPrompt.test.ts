import { describe, expect, it } from 'vitest'
import { resolveInjectAgentPrompt } from './agentPrompt'

describe('resolveInjectAgentPrompt', () => {
    it('injects by default', () => {
        expect(resolveInjectAgentPrompt(undefined, null)).toBe(true)
        expect(resolveInjectAgentPrompt(undefined, {})).toBe(true)
    })

    it('respects injectAgentPrompt: false in settings', () => {
        expect(resolveInjectAgentPrompt(undefined, { injectAgentPrompt: false })).toBe(false)
    })

    it('keeps injecting for explicit injectAgentPrompt: true', () => {
        expect(resolveInjectAgentPrompt(undefined, { injectAgentPrompt: true })).toBe(true)
    })

    it('env HAPI_DISABLE_AGENT_PROMPT=1 disables injection', () => {
        expect(resolveInjectAgentPrompt('1', null)).toBe(false)
        expect(resolveInjectAgentPrompt('true', null)).toBe(false)
    })

    it('env wins over settings', () => {
        expect(resolveInjectAgentPrompt('1', { injectAgentPrompt: true })).toBe(false)
    })

    it('ignores unrecognized env values', () => {
        expect(resolveInjectAgentPrompt('0', null)).toBe(true)
        expect(resolveInjectAgentPrompt('', null)).toBe(true)
    })

    it('ignores non-boolean settings values', () => {
        expect(resolveInjectAgentPrompt(undefined, { injectAgentPrompt: 'false' })).toBe(true)
    })
})
