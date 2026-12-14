# JETA Communications CMS

This Strapi 5 application manages JETA Communications website content.

## Local development

Install dependencies and start the development server:

```sh
npm install
npm run develop
```

By default, local development uses SQLite at `.tmp/data.db`.

## Production database on cPanel

The project supports MySQL/MariaDB. Install dependencies with `npm ci`, then set these environment variables in the hosting platform. Do not commit real credentials:

```dotenv
DATABASE_CLIENT=mysql
DATABASE_HOST=<host supplied by cPanel>
DATABASE_PORT=3306
DATABASE_NAME=jetacoms_jeta-cms
DATABASE_USERNAME=jetacoms_admin
DATABASE_PASSWORD=<database user's password>
DATABASE_SSL=false
DATABASE_POOL_MIN=0
DATABASE_POOL_MAX=5
```

Use the MySQL host shown by cPanel and enable remote MySQL access for the Render service if the host requires an allowlist. The database user must have privileges on this database. A newly created empty database is initialized by Strapi when the app starts; existing content in Render's SQLite database will not be copied automatically. Export and import that content before switching production traffic if it needs to be retained.

Set the app's existing Strapi secrets (`APP_KEYS`, `API_TOKEN_SALT`, `ADMIN_JWT_SECRET`, `TRANSFER_TOKEN_SALT`, `JWT_SECRET`, and `ENCRYPTION_KEY`) as secure hosting environment variables too. Keep the same values across restarts and deployments.

## Public content API

Published entries can be fetched without an API token at `GET /api/teams`, `/api/galleries`, `/api/services`, `/api/trainings`, and `/api/hs`. For related media, request a populate parameter, for example `/api/teams?populate=Photo`. Draft entries and write operations remain protected.

## Uploaded media

The current upload provider is Strapi's local provider (`public/uploads`). A database stores media metadata, not image bytes. Keep `public/uploads` on persistent storage (for example a Render persistent disk mounted at that path) or configure a durable object storage provider before relying on uploaded images in production.

## Build and start

```sh
npm run build
npm run start
```
