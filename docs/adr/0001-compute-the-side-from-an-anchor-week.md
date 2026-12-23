# Compute the side from an anchor week

The county publishes no schedule for the Carter County dumpsters, and the side simply alternates every week. So the page stores one anchor week and its side, and the browser works out the current week's side by counting weeks since the anchor. We don't keep a per-week calendar, and nothing has to be redeployed each week.

The local radio stations (WGOH/WUGO, wgohwugo.com) post a one-line notice each week, naming which end has the dumpsters and on which dates. That notice confirmed the anchor: the week of Monday 2026-11-30 was WEST. A scheduled job reads it Monday to Wednesday mornings and opens an issue if it disagrees with the page, has dates from another week, announces a closure the page doesn't warn about, or can't be found.

## Considered options

- **A hand-entered calendar of every week.** It handles exceptions for free, but someone has to keep it filled in, and it goes stale without anyone noticing.
- **Taking the side from the radio notice each week.** The notice is typed by hand and has no stable format or feed. A scrape that broke or misread it would show the wrong side with nobody noticing. It serves better as a check: the page never depends on it, and a mismatch reaches a person.

## Consequences

If the county ever skips or repeats a week, every later week comes out wrong until the anchor is moved. The check catches this the same week and opens a PR that moves the anchor to that week; a person still reviews and merges it. The fix is to move the anchor week, not to add exceptions. Unit and feature tests pin their own anchor (`tests/anchor.ts`), so moving the live one changes no test; only the radio check reads it. Revisit this if exceptions turn out to be regular. GitHub pauses scheduled workflows in a public repo after 60 days without activity, so after a long quiet spell the check has to be re-enabled from the repo's Actions tab.
