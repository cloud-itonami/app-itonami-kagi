# kagi native architecture

Owner direction 2026-10-23: kagi must not depend on JVM; old keys and vault
compatibility / migration are not required. Preserve existing user key data.

- Canonical implementation: `kotoba/kagi/*.kotoba`, compiled by Amu selfhost
  to a loaderless native image. No JVM, Node, NBB, KBB, hosted compiler or
  C compiler/loader fallback in build, packaging or execution.
- `bin/kagi` dispatches only the installed native artifact. Unavailable
  commands fail closed. Never silently read `~/.kagi`, import old keys or
  delegate to old CLJK entrypoints.
- Agent author keys, node operational keys, recovery governance, delegated
  sessions and data encryption / financial authority are distinct. App
  containers, browser UI and LLMs never receive persistent private seeds.
- Pin genesis independently of untrusted bundles. Verify management
  signatures, author possession, parent / epoch and purpose / scope /
  audience. Clock, writer fence and replay journal are trusted native host
  inputs, not app-supplied booleans.
- Old `src/` CLJK and helper scripts are migration inventory, not a supported
  final runtime. Do not restore them to fill an unqualified native feature.
- Root JVM / nbb / npm manifests and the hosted phase script are retired to
  `docs/history/*.txt`. They must not be restored as build/runtime fallback.
- Honor the workspace canonical client-runtime and per-operation browser
  consent contract. Native bot delegation does not mint browser consent.

## CDCI retirement

Removed `.github/workflows/ci.yml`: JDK 24, Clojure, Node, phase JS/Wasm
matrix, security adoption, JVM suite, WebAuthn PRF and JVM lint.
No replacement CI is claimed. The signer gate is a local native component
gate; native x86_64 controller / CDCI qualification remains open. Retired
tests do not become covered merely because native source exists.

## Dev-only OSDK ontology (`osdk/`)

Owner decision 2026-12-08 (JUN-1649), Jun's reply: "Dev-only ontology (a)".

- `osdk/` is a dev-only OSDK ontology (`@osdk/maker`, pnpm, `.mts`) of the
  native signer's public model: KagiKeySet, KagiEpoch, KagiManagementSlot,
  KagiDelegatePolicy, KagiSigningRequest and KagiRevocation. Its actions are
  admit-keyset-event, revoke-keyset, register-delegate-policy and
  check-signing-request.
- `osdk/rules.mts` mirrors `kotoba/kagi/agent_signer.kotoba` in TypeScript.
  `osdk/rules.test.mts` replays the native gate's cases on the same public
  vectors. It verifies only: it does no signing and holds no seeds, and the
  funds role is out of scope. Where the mirror and the native code differ,
  the native code is right; report the difference instead of changing the
  native side to match.
- `osdk/recovery-drill.test.mts` plays loss, compromise and hostile recovery
  against the mirror with throwaway in-memory keys. It is not a ceremony.
  `osdk/pqc-interop.test.mts` reproduces the pinned NIST ACVP vectors and the
  published `kagi/kem/v1` fixtures with OpenSSL. It is not an outside review.
  These three tests need only Node 24.7 or newer: `pnpm run test:rules` in
  `osdk/`, no install. They are hand-written: a run of the ontology generator
  must not remove them.
- It is outside the native build, packaging and execution path. `bin/kagi`,
  `kotoba/`, `test/native/` and the native locks must not reference it, and
  `osdk/recovery-drill.test.mts` checks this. Nothing falls back from native
  to it.
- A CI job for it, if one is added, is hosted tooling. Name it as such, and
  don't make it a required check.
- It does not relax the native-only rule above for the signer, custody, or
  any runtime.
