# WTWR (What to Wear?) — Front End

A full-stack React application that fetches current weather data for a location and recommends clothing items suited to the weather. Users can sign up, log in, edit their profile, add and delete their own clothing items, and like or unlike items.

## Backend Repository

- [se_project_express](https://github.com/Elimer1/se_project_express)

## Functionality

- User registration (`POST /signup`) with automatic login
- User authentication (`POST /signin`) and persistent sessions via JWT in `localStorage`
- Protected `/profile` route using React Router
- Profile editing (`PATCH /users/me`) for name and avatar
- Viewing, adding (`POST /items`), and deleting (`DELETE /items/:id`) clothing items (delete available only for item owners)
- Liking and unliking clothing items (`PUT`/`DELETE /items/:id/likes`) for signed-in users
- Live weather fetching with Fahrenheit / Celsius temperature unit toggle
- Fallback first-letter avatar placeholder when no avatar URL is provided

## Technologies and Techniques

- React (functional components, Hooks, Context API, custom `useForm` hook)
- React Router DOM
- Vite
- CSS with BEM methodology
- REST API integration with `fetch` and JWT Bearer authorization
- Prettier and ESLint
