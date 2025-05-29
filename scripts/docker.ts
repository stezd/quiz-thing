#!/usr/bin/env bun
// @ts-nocheck
import { $ } from 'bun'

await Promise.all([$`bun run docker:web`, $`bun run docker:api`])
