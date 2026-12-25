# Changelog

All notable changes to `mcp-reunion` are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/), and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [Unreleased]

## [1.5.2] - 2026-12-25

### Fixed
- Searches containing an apostrophe (for example "L'Étang-Salé") no longer fail.

## [1.5.1] - 2026-12-25

### Fixed
- `reunion_list_weather_stations` no longer calls an endpoint removed by the provider.

## [1.5.0] - 2026-12-24

### Added
- Nine tools: `reunion_find_relevant_tools`, `reunion_nearby_schools`, `reunion_nearby_car_jaune_stops`, `reunion_nearby_museums`, `reunion_public_services_profile`, `reunion_tourism_dashboard`, `reunion_get_car_jaune_planning_context`, `reunion_list_unesco_perimeters`, and `reunion_list_unesco_value_contributions`. With one removal, the server now has 107 tools.
- MCP reference resources, structured tool results, and opt-in local telemetry that sends nothing to a remote service.
- Glama integration: Dockerfile, `glama.json`, score badge in README — server is claimable and buildable on glama.ai.
- Enriched descriptions across all 96 tools in 21 modules: data sources, return-shape hints, cross-references to related tools, and `.describe()` on every parameter with concrete examples (boosts Glama tool-quality score).
- `CHANGELOG.md` and Dependabot config for npm and GitHub Actions.

### Changed
- The server and its requests now report the package version.
- `npm test` runs offline; tests that call the data portal moved to `npm run test:live`.

### Fixed
- Retired culture datasets are read from data.gouv.fr, and the BAN address mapping follows the current schema.
- Known vulnerabilities in transitive dependencies.

### Removed
- `reunion_list_land_potential`: the portal withdrew the `potentiel-foncier` dataset and has no equivalent.

## [1.4.0] - 2026-04-27

### Added
- Published to npm as `mcp-reunion@1.4.0` (`npx -y mcp-reunion`).
- `mcpName: io.github.Hug0x0/mcp-reunion` for the official MCP registry.

## [1.3.0] - 2026-04-25

### Added
- 2024 anticipated legislative elections (rounds 1 & 2) and 2024 European elections via `tabular-api.data.gouv.fr`, in a new `national-elections` module.

## [1.2.0] - 2026-04-25

### Added
- 2022 presidential round 1, 2022 legislative round 2, BOAMP procurement notices, water-management points.
- `reunion_compare_communes` (2-5 communes side-by-side) and `reunion_iris_profile` composite tools.
- `reunion_find_commune` fuzzy resolver (case- and accent-insensitive, abbreviation expansion).
- README sync: 96 tools across 21 modules.

## [1.1.0] - 2026-04-23

### Added
- 43 new tools across 7 new/extended modules: administration, economy, education, territory, transport, culture, environment, geography, health, social, tourism, facilities, hospitality.
- Cache layer for referential datasets (INSEE millésimés, QPV, etc.).
- `reunion_commune_profile` composite tool joining 8 datasets in parallel.
- Catalog escape-hatch (`reunion_search_catalog`, `reunion_inspect_dataset`, `reunion_query_dataset`) to query any of the ~270 datasets at data.regionreunion.com.
- Unit tests for helpers, cache behavior, and tool ODSQL generation.
- Weekly live smoke test against the upstream API.

## [1.0.0] - 2026-04-20

### Added
- Initial public release. MCP server for La Réunion open data exposed over `stdio`.

[Unreleased]: https://github.com/Hug0x0/mcp-reunion/compare/v1.4.0...HEAD
[1.4.0]: https://github.com/Hug0x0/mcp-reunion/compare/v1.3.0...v1.4.0
[1.3.0]: https://github.com/Hug0x0/mcp-reunion/compare/v1.2.0...v1.3.0
[1.2.0]: https://github.com/Hug0x0/mcp-reunion/compare/v1.1.0...v1.2.0
[1.1.0]: https://github.com/Hug0x0/mcp-reunion/compare/v1.0.0...v1.1.0
[1.0.0]: https://github.com/Hug0x0/mcp-reunion/releases/tag/v1.0.0
