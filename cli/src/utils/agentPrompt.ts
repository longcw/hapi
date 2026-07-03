/**
 * Controls whether HAPI injects its helper system prompt into launched agents
 * (Claude, Codex, OpenCode).
 *
 * The injected prompt is what makes two HAPI app features work:
 * - session titles: instructs the agent to call the hapi change_title tool
 * - inline images: instructs the agent to call the hapi display_image tool
 * For Claude it also appends the HAPI commit credit block (independently
 * disabled via `includeCoAuthoredBy: false` in Claude's own settings.json).
 *
 * Disabling the injection keeps the agent's system prompt pristine at the
 * cost of those conveniences: sessions keep their fallback titles and images
 * are not pushed to the app automatically.
 *
 * Priority: env HAPI_DISABLE_AGENT_PROMPT=1 > settings.json
 * `injectAgentPrompt: false` > default (inject).
 */

import { existsSync, readFileSync } from 'node:fs'
import { configuration } from '@/configuration'

export function resolveInjectAgentPrompt(
    disableEnv: string | undefined,
    settings: { injectAgentPrompt?: unknown } | null
): boolean {
    if (disableEnv === '1' || disableEnv === 'true') {
        return false
    }
    if (settings?.injectAgentPrompt === false) {
        return false
    }
    return true
}

let cached: boolean | null = null

export function shouldInjectAgentPrompt(): boolean {
    if (cached !== null) {
        return cached
    }

    let settings: { injectAgentPrompt?: unknown } | null = null
    try {
        if (existsSync(configuration.settingsFile)) {
            settings = JSON.parse(readFileSync(configuration.settingsFile, 'utf8'))
        }
    } catch {
        // Unreadable settings must not break agent startup — fall through to default
    }

    cached = resolveInjectAgentPrompt(process.env.HAPI_DISABLE_AGENT_PROMPT, settings)
    return cached
}
