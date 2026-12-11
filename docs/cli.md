# CLI

```bat
__ctrl__\rust-svelte-ctrl.bat <command>
```

| Command | Effect |
|---------|--------|
| `setup-local` | Install this kit's runtime dependencies |
| `dev run all` | Infra, API, worker, Vite |
| `dev stop all` | Stop host apps and compose |
| `test all` | Backend and frontend tests |
| `app create <name>` | Module stub (backend and frontend) |
| `api types` | Regenerate `frontend/src/lib/api/schema.ts` and `docs/frontend/api-endpoints.md` from the routes (no database needed) |
| `api spec [--out PATH]` | Only write the OpenAPI document |
| `prod start` / `prod stop` | Production compose |
| `logs` | Host and production logs |
| `flatten` / `restore-flat` | Single-root git history |
| `ping`, `clone`, `env`, `start`, `stop`, `status`, `update` | SSH operations from `servers.json` |


Linux and macOS use `rust-svelte-ctrl.sh`. Details: [`__ctrl__/README.md`](../__ctrl__/README.md).

## Seed

Demo data through the public APIs (idempotent, no raw SQL):

```bat
rust-svelte-ctrl.bat seed all --api http://api.localhost
rust-svelte-ctrl.bat seed users
rust-svelte-ctrl.bat seed all --purge
```

Packs: `users`, `notes`. Auth is `FIRST_SUPERUSER` from `.env`; non-local APIs need `--allow-remote`. See [`utils/seed/README.md`](../__ctrl__/utils/seed/README.md).
