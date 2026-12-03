# Compute the side from an anchor week

No published schedule for the Carter County dumpsters exists that we could find, and the side simply alternates every week. So the page stores one anchor week and its side, and the browser works out the current week's side by counting weeks since the anchor. We don't keep a per-week calendar, and nothing has to be redeployed each week.

## Considered options

- **A hand-entered calendar of every week.** It handles exceptions for free, but someone has to keep it filled in, and it goes stale without anyone noticing.
- **Fetching a schedule from the county or the hauler.** There is no feed to fetch.

## Consequences

If the county ever skips or repeats a week, every later week comes out wrong until the anchor is moved. The fix is to move the anchor week, not to add exceptions. Revisit this if exceptions turn out to be regular.
