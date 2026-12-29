# Bonsai

A tree journal for bonsai keepers: your trees, photos, journal entries and care reminders.

V1 runs entirely on the phone, with no server and no account. A Cloudflare backend (accounts, sync, and a community feed) comes later.

## Layout

| Path                      | What                                                                 |
| ------------------------- | -------------------------------------------------------------------- |
| `client/`                 | React Native + Expo Router, TypeScript                               |
| `client/src/app/`         | Routes only; each file points to a screen in `features/`             |
| `client/src/features/`    | One folder per feature: trees, capture, journal, reminders, settings |
| `client/src/components/`  | Reusable components                                                  |
| `client/src/nav/`         | The custom floating bottom nav                                       |
| `client/src/lib/theme.ts` | Colors (light and dark), spacing and sizes                           |
| `shared/`                 | zod schemas, used for forms now and the API later                    |

## Local dev

Prereqs: Node 22+, Expo Go on your phone.

```sh
npm install
npm run dev:app          # scan the QR code with your phone, or press w for the browser
```

## Checks

```sh
npm run typecheck
npm run lint
```

## Why we moved off AWS

The first version of the backend was built on AWS with Terraform. That work is preserved under the git tag `aws-archive`. The full write-up comes with V1 (Feb 2027).
