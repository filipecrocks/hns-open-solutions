# Initial verification

2026-12-14 UTC. This record covers only the independent fictional offline example.

```sh
node --max-old-space-size=64 --test example/catalog.test.mjs
node --max-old-space-size=64 example/search.mjs pt "biblioteca terça" 2027-01-01
node --max-old-space-size=64 example/search.mjs en "library Tuesday" 2027-01-01
node --max-old-space-size=64 example/search.mjs es "biblioteca martes" 2027-01-01
```

Observed: six tests passed, zero failed/skipped,74.7827ms reported by the test runner. Each CLI invocation returned exactly one `library` result with its fictional `example.org` reference. Static review examined the closed catalog schema, bounds, language/date filters, reference output, license and privacy boundary.

These checks use no network, accounts, external dependencies, AI APIs or database. They perform no project compilation. They do not validate a real municipality's information, production security, search quality on real corpora, scaling, the broader HNS application or managed cloud service. No service availability or municipal endorsement is implied.
