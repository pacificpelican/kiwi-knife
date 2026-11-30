<p align="center">
  <img src="public/kiwi-logo.svg" alt="Kiwi Knife logo: a kiwi bird" width="240">
</p>

**kiwi-knife**

*product name:*
**Quarter**

*🥝🔪*

*an accounting application*

*by [Dan McKeown & pacificIO](https://pacificio.com) copyright 2019 Licensed under ISC Liceense*

----

## Overview

Kiwi Knife (product name **Quarter**) is a small-business accounting and client-tracking app that runs as an Electron desktop app or in a browser. It is the July 2019 bridge between two sibling projects:

- [**apple-picker**](https://github.com/pacificpelican/apple-picker), a Next.js + Koa web app with a server-side LokiJS database, which supplied the accounting forms, charts and record types.
- [**quarter**](https://github.com/pacificpelican/quarter), an Electron + Create React App shell with browser-side data persistence, which supplied the app shell and the storage approach (Kiwi Knife started from Quarter 0.5.0).

Kiwi Knife re-homed apple-picker's accounting features inside Quarter's server-less shell. Quarter then took that code (as version 0.9.7) and kept developing it; see [History](#history) and [Relationship to apple-picker and Quarter](#relationship-to-apple-picker-and-quarter).

This is pre-release software and is not intended for production financial data. Nothing here has had an accounting audit; verify totals and records before relying on them.

----

## Features

The front page ([Tabs.js](src/Tabs.js)) has a pair of tabs for each of 12 record types: one to enter data and one to view it.

| Area | Record types |
| --- | --- |
| Money | Expenses, Revenue, Accounts payable (A/P), Accounts receivable (A/R), Invoices, Taxes |
| Work tracking | Timesheet (with a timer and an option to create an A/R entry), Miles |
| Relationships | Clients, Prospects, Pitches, Interactions |

Other features:

- **Linked records**: drop-down fields pick related records, for example a client when entering time, or an A/R when creating an invoice.
- **Invoice printout** for an individual invoice, looked up by its `invoiceLocator`.
- **Desk and Object browser** (`/Desk`, `/Objectbrowser`) for browsing any collection in the local database as a recursive, spreadsheet-like view.
- **Edit and delete** (`/Edit`, `/Delete`): click a value in Desk to edit it in place, or delete a record. Both operate directly on the local database.
- **Spiral and Spiral viewer** (`/Spiral`, `/Spiralviewer`): a simple notes store and the view of what it saved.
- **Settings** (`/Settings`): set the organization name that form components use, plus a small About section.

----

## Architecture

```
public/electron.js   Electron main process: opens a 1280x860 window on
                     http://localhost:3000 (dev) or build/index.html (packaged)
src/index.js         React entry point
src/App.js           @reach/router routes: /, Objectbrowser, Desk, Spiral,
                     Spiralviewer, Edit, Delete, Settings
src/Tabs.js          front page: @reach/tabs with a form and a chart per type
src/<type>form.js    form wrapper for a record type (Expenseform, Clientsform ...)
src/<type>r.js       lower-case component with the form logic (expenser, clienter ...)
src/<type>chart.js   table view of a record type, built from <type>chartrow.js
src/Spreadsheet*.js  recursive renderers used by Desk, Edit, Delete and Objectbrowser
src/*DataWildcard.js, rundblookup*.js, saveobjecttodatabase*.js
                     the data layer (below)
```

**Stack**: React 16 with Create React App (`react-scripts` 3.0.0), Electron 2 and electron-builder, [`@reach/router`](https://reach.tech/router) and `@reach/tabs` for navigation, Material UI / Evergreen / Grommet / smooth-ui for styling, and LokiJS for data. `next` is listed as a dependency, but the app is not a Next.js app: some components inherited from apple-picker still `import Link from "next/link"`.

**Data layer**: there is no server or API. Components read and write a [LokiJS](https://techfort.github.io/LokiJS/) database in the browser through small shared helpers, all in `src/`:

| Helper | Purpose |
| --- | --- |
| `saveobjecttodatabaseshallow` | insert a record into a named collection, adding a random `locator` and `created_at_time` |
| `rundblookup` and `checkDB` calls in chart components | read all records in a collection |
| `rundblookupobjectApplicative` | find a single record by `invoiceLocator`, used by the invoice printout |
| `postDataWildcard` | update a property of a record found by `locator`, searching up to three levels deep |
| `deleteDataWildcard` | remove a record by `locator` |

Accounting records are stored in the `seisdb` database, in collections such as `expenses`, `revenues`, `clients`, `invoices` and `timesheet`. The `db` name is passed to LokiJS with `env: 'BROWSER'`, so the data lives in the browser's (Electron's) local storage, not in the `db/` files. The organization name is kept separately in local storage under the `org` key. Back up and treat these as separate stores.

----

## History

- **April 2019**: Quarter began as "an Electron implementation of the Objectbrowser" (itself descended from the [Seis](https://github.com/pacificpelican/seis) and mlBench tooling) on Create React App. It first called an API on port 3011, and on May 6 2019 moved to direct, in-browser JSON database reads and writes (Quarter 0.5.0).
- **July 16 2019**: Kiwi Knife's first commit, "based on Quarter 0.5.0". Over the next week it added each apple-picker record type: expenses and revenue (July 16-17), clients, prospects, pitches and interactions (July 17-18), timesheet, A/P and taxes (July 18), miles, A/R and invoices (July 19).
- **July 19-22**: foreign-key drop-downs fed from live data, a reworked front page with a Tabs component, Desk-to-Edit routing with click-to-edit, delete from Desk, and the Settings page with an organization name. The last commit here is July 22 2019 (package version 0.9.7).
- **July 22 2019 onward**: Quarter imported this feature set ("major update: import apple-picker accounting feature set via kiwi-knife project v0.9.7") and continued without further Kiwi Knife development. That work added a splash page, the Scorecard totals and data-export view, a notepad replacing Spiral, a dial-home message in Settings, and revised Edit and Delete components, through 0.11.3 on August 11 2019. See Quarter's [changelog](https://github.com/pacificpelican/quarter/blob/main/changelog.md).

This repository is a frozen snapshot of that bridge step. New work happens in [quarter](https://github.com/pacificpelican/quarter).

----

## Relationship to apple-picker and Quarter

| | [apple-picker](https://github.com/pacificpelican/apple-picker) | Kiwi Knife (this repo) | [quarter](https://github.com/pacificpelican/quarter) |
| --- | --- | --- | --- |
| Era | 2018 to July 2019 | July 16-22 2019 | April to August 2019 |
| Runtime | Next.js 5 + Koa web server | Electron + Create React App | Electron + Create React App |
| Data | Server-side LokiJS JSON file via `/api/1` routes | LokiJS in browser storage | LokiJS in browser storage |
| Routing | Next.js pages | `@reach/router` + `@reach/tabs` | Adds React Router and a splash page |
| Distinct features | Plotly charts, `withChart` components, totals page | Local Desk editing and delete | Scorecard, data export, notepad, dial-home |

**Shared code.** All three projects use the same names and structure for the accounting components: a `<Type>form` wrapper, a lower-case logic component (`expenser`, `clienter`, `invoicer`, `timer`, `miler` and so on), `<Type>chart` and `<Type>chartrow` views, plus `textframe`, `Headernav`, `Footernav`, `convert-date` and the Spreadsheet, Desk, Edit, Delete and Objectbrowser components. LokiJS, `object-array-converter`, `react-modal` and `react-x-editable` are common dependencies, records share the `locator` identifier scheme, and many components still carry apple-picker comments and "apple-picker" header text. The Desk and Objectbrowser components trace back to the earlier [Seis](https://github.com/pacificpelican/seis) and mlBench projects, which the footer still credits (apple-picker's history notes importing the View component and Delete via Seis).

**What was adapted.** In apple-picker the helpers call Koa routes; here the same operations (save, list, look up one record, update, delete) run directly against LokiJS in the browser, which removes the server but also means the database is per-browser. Invoice lookup by `invoiceLocator` was done here, and Quarter kept it.

**Round trip.** Kiwi Knife started from Quarter's shell and storage approach, pulled in apple-picker's accounting features, and then Quarter pulled the result back in. The three repositories do not share Git history; the relationship is by copying code rather than by merge.

----

## Known limitations

- Pre-release: not for production data, and there are no automated accounting tests (only the stock Create React App `App.test.js`).
- Data is stored in browser/Electron local storage only; there is no sync or export in this snapshot (export arrived in Quarter's Scorecard).
- Some apple-picker leftovers remain: `Orgform` still requests `api/1/getorgs/limit/5`, which has no server in this app; the `*chart2` components import a `withChart` module that was not ported (the main tabs use the original chart components); and several form components still read the older `value[0]` record shape. Quarter fixed some of these.
- The Electron Help menu is template code that links to an unrelated project.
- Dependencies are from 2019 and have not been updated.

----

## QuickStart

- install packages: `yarn` or `npm install`
- start a create-react-app development server: `yarn dev`

----

## Available Scripts

- build for deployment (as an app; this is an electron-builder project): `yarn build`
- start an Electron development server: `yarn start`
- pack the project data up as a tar file (may not be crucial): `yarn pack`
- build the project for the OS currently running: `yarn dist`

----

[![danmckeownlogo](public/dm.png)](http://danmckeown.info)

----

<aside id="quarter-app-logo-concept">
<svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
  <circle cx="50" cy="50" r="50"/>
</svg>
<svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
  <circle cx="5" cy="50" r="50"/>
</svg>
<svg id="wedge" height="40" width="40" xmlns="http://www.w3.org/2000/svg">
  <circle cx="1" cy="65" r="50"/>
</svg>
</aside>

----

The scaffold for project (`Quarter`) was built using info from an [article on dev.to](https://dev.to/nickparsons/takeaways-on-building-a-react-based-app-with-electron-1df2)

---

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

