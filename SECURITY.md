# Security

## Reporting a vulnerability

Please report it privately through GitHub: **Security → Report a vulnerability** on this repository. Don't open a public issue. You'll get a reply within a week.

## Scope

- **In scope:** the site at https://whatsidearethedumpsterson.com, this repository, and its GitHub Actions workflows.
- **Out of scope:** the WGOH/WUGO radio site the weekly side check reads. Report problems with that site to the station.

## What the site does with your data

**The page** stores no cookies, makes no requests to other sites, and runs no analytics scripts. It works out the side in your browser.

**The server** keeps one log line per request for 90 days, so the owner can count visits. Each line holds:
- the date and time;
- the request method and page, without any query string;
- the response status;
- your browser's user-agent string.

It doesn't record your IP address or the page you came from, and the site sets no cookies. A line's time and browser string together could still point to one device, which is one reason the logs are deleted after 90 days.
