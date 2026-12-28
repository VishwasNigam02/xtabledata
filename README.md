# Add People to Table

A small React app that adds people to a table with their place, name and age.

**Live demo:** https://xtabledata-peach.vercel.app

## Features

- Add a person by clicking Add or pressing Enter. The form then clears itself, ready for the next person.
- All three fields are required. The browser points out a missing or invalid value.
- Clear empties the form without adding a row.
- Remove deletes a single row, even when two rows hold the same details.
- Works on phones, tablets and desktops, and with a keyboard or screen reader.

People are kept in memory, so refreshing the page empties the table.

## Built with

- React 18 (function component, `useState` and `useRef`)
- Create React App
- Plain CSS

## Run it locally

You need [Node.js](https://nodejs.org) 18 or later.

```bash
git clone https://github.com/VishwasNigam02/xtabledata.git
cd xtabledata
npm install
npm start
```

The app opens at http://localhost:3000. To create a production build, run `npm run build`.

## How it works

- `src/App.js` keeps the form values in one `person` object and the table rows in a `people` array.
- One change handler serves all three inputs, using each input's `name` to update the matching value.
- Every row gets its own id, which Remove uses to delete the right one.
- `src/App.css` holds the styles.
