# VoltCharge — EV Charging Station Finder & Booking

VoltCharge is an educational UI prototype. The hosted database integration has been intentionally removed. The site is a disconnected visual preview, not a live booking service.

- The frontend displays the original visual design without retrieving station or booking records.
- Live search, availability and booking are disabled; the preview does not collect personal information.
- The backend has no remote data dependency or database credentials. Existing station and booking API paths return HTTP 503 with `DATA_SOURCE_DISCONNECTED`.

## Run locally

Open `frontend/index.html` in a browser or serve the frontend directory using a static server. No credentials are required.

For the optional disconnected API:

```sh
cd backend
npm ci
npm test
npm start
```

The API defaults to port 3000. GET / reports the disconnected mode. No data is stored or transmitted to a database.

Never commit local environment files or installed dependencies. Removing files from the current branch does not invalidate credentials that were committed historically; revoke leaked credentials with the relevant project owner.
