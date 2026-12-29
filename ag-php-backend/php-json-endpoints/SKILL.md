---
name: php-json-endpoints
description: Structures PHP JSON endpoints around validated input, explicit responses, and isolated domain logic; use ONLY when designing or reviewing PHP HTTP APIs.
---

# PHP JSON Endpoints

**Current project rules:** If the repository you are working in has an `.opencode/project-rules/` directory, consult that repository's `AGENTS.md` for the rules relevant to the task and apply them. If the directory is absent, use this portable workflow as written. Never look for project rules in another repository.

1. Specify the HTTP method, permission, input shape, response fields, and status codes. Connect the destination's authentication and record-level authorization before exposing protected data. Do not infer permission from possession of a record ID.
2. Decode and validate at the boundary. Distinguish missing input from zero, incorrect types, and business-rule failures. Treat malformed JSON as a bad request and report invalid fields without exposing internal errors.
3. Keep headers, status codes, and serialization in the endpoint. Give domain functions typed values and keep database work behind a repository or equivalent boundary. Preserve meaningful errors and report unexpected failures through the destination's logging policy.
4. Start with the [standalone endpoint](examples/README.md) when no equivalent exists. Verify the successful response, invalid input, and unsupported methods. For protected endpoints also test denial and ownership checks.

## Modular PHP profile

- Use `.htaccess` to route directory requests to `load.php` on Apache. Keep HTTP orchestration and response emission in `load.php`; keep explicit dependencies and shared bootstrap loading in `require.php`, using `__DIR__`-anchored paths. Follow the host's working routing conventions when adapting an existing app.
- Define a stable success/error envelope and emit it once. Map safe domain errors and authentication failures before the final `Throwable` handler. Roll back failed writes only if their transaction is active; commit before emitting success. Log unexpected errors server-side and avoid exposing internals or credentials in responses.
- Use an established JWT library and explicitly validate the expected algorithm, issuer, audience, lifetime, and subject. Issue only after verifying credentials. Separate token verification, active-account lookup and operation authorization. For new clients prefer `Authorization: Bearer` over tokens in query strings; preserve verified transports in existing applications.
- The [modular example](examples/modular/README.md) supplies reusable helpers and a protected route with a fictional account store. Adapt the account lookup and policy to the host; do not deploy the demo account store.
