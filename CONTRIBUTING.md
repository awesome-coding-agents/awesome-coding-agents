# Contributing

Thanks for helping keep this list accurate.

## Add or update an agent or tool

1. Edit `data/agents.json` (agents and the "Renamed, merged or discontinued" table) or `data/tools.json` (tools that work across agents).
2. Every fact needs an official source: the project's docs, website or README. Put the link in your pull request.
3. Keep descriptions neutral and short. No "best", "#1" or marketing language.
4. Run `node scripts/build.mjs` to regenerate `README.md`, and commit both files.

## What gets listed

- **Agents:** tools whose main job is writing and changing code on their own, from a terminal, an editor or the cloud.
- **Tools:** projects that work with more than one coding agent.
- Projects must be public and active. Entries with no updates for 12 months move to "Renamed, merged or discontinued".

## Fields in `data/agents.json`

| Field | Meaning |
|---|---|
| `name`, `url` | Name and official docs or homepage |
| `repo` | GitHub `owner/name`, if public. Stars and activity are filled in automatically |
| `license` | SPDX id, `Closed`, or `Not stated` |
| `models` | Which models or providers it can use, per the official docs |
| `mcp` | `true` if the official docs describe MCP support, otherwise `null` |
| `price` | Short summary from the official pricing page |
| `also` | Other places it runs (IDE, desktop, web, cloud) |
| `note` | One short sentence on what stands out |
