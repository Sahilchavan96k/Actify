# Actify_Frontend

A React + Vite frontend demonstration with separate Admin and User workspaces. It is based on the visible UI references in the supplied Actify PDF and the implementation scope confirmed in the conversation.

## Scope

This is intentionally a **frontend-only** project:

- No login or registration screens.
- No authentication or role-security implementation.
- No backend API or server-side code.
- No database connection.
- All records are local fictional sample data held in JavaScript files and React state.

The Admin and User interfaces can be opened directly using the **Admin / User** switch near the top of the sidebar. This is only a view switcher for the demo; it is not a login or permission system.

## Included pages

### Admin workspace

- Dashboard overview
- Accounts list
- Account report
- Account upload
- Contacts
- Leads
- Deals
- Feedback

### User workspace

- User dashboard
- Profile (Personal, Education, Experience and Other tabs)
- Inbox
- My Jobs
- Test Results

## Account table functionality

- 10 records per page.
- Previous / next and numbered pagination.
- Search across name, email, company and city.
- Filter by account status.
- Sort by newest or account name.
- Create, edit and delete records in React state.
- Required-field, email-format and duplicate-email validation.
- Empty search state.

## Other frontend interactions

- CSV account upload with in-browser preview and import.
- Downloadable CSV template.
- Profile fields can be edited and saved in React state.
- An Unsplash sample portrait is shown by default; upload a JPG, PNG, or WebP photo
  (up to 2 MB) to replace it.
- Add or remove education and experience entries in the profile editor.
- Inbox message selection.
- Job application status filters.
- Assessment result detail pop-ups.
- Responsive sidebar navigation for smaller screens.
- Hash-based navigation, so the selected page can be refreshed or bookmarked.

## Project structure

```text
Actify_Frontend/
├── index.html
├── package.json
├── vite.config.js
├── README.md
└── src/
    ├── App.jsx
    ├── main.jsx
    ├── assets/
    │   └── dummy-profile.jpg
    ├── components/
    │   ├── DataTable.jsx
    │   ├── Icon.jsx
    │   ├── Modal.jsx
    │   ├── PageHeading.jsx
    │   ├── Pagination.jsx
    │   ├── Sidebar.jsx
    │   ├── StatCard.jsx
    │   ├── StatusBadge.jsx
    │   ├── Toast.jsx
    │   └── Topbar.jsx
    ├── data/
    │   ├── accounts.js
    │   ├── user.js
    │   └── workspace.js
    ├── pages/
    │   ├── AccountReport.jsx
    │   ├── AccountUploads.jsx
    │   ├── Accounts.jsx
    │   ├── AdminDashboard.jsx
    │   ├── DirectoryPage.jsx
    │   ├── Inbox.jsx
    │   ├── MyJobs.jsx
    │   ├── Profile.jsx
    │   ├── TestResults.jsx
    │   └── UserDashboard.jsx
    └── styles/
        ├── components.css
        ├── global.css
        ├── layout.css
        └── pages.css
```

## Run in VS Code

1. Install Node.js (LTS version recommended).
2. Extract the ZIP file.
3. Open the extracted `Actify_Frontend` folder in VS Code.
4. Open Terminal → New Terminal.
5. Run:

   ```bash
   npm install
   ```

6. Start the development server:

   ```bash
   npm run dev
   ```

7. Open the localhost address shown by Vite (usually `http://localhost:5173`).

To test a production build:

```bash
npm run build
```

## How to view the User Dashboard

1. Start the app using `npm run dev`.
2. Look at the left sidebar.
3. Under **VIEW WORKSPACE AS**, click **User**.
4. The User Dashboard opens. Use the sidebar links to view Profile, Inbox, My Jobs and Test Results.
5. Click **Admin** in the same switcher to return to the Admin workspace.

You can also open these hash routes directly after starting the app:

- Admin: `http://localhost:5173/#admin/admin-dashboard`
- Accounts: `http://localhost:5173/#admin/accounts`
- User Dashboard: `http://localhost:5173/#user/user-dashboard`
- User Profile: `http://localhost:5173/#user/profile`

## Where to change sample data and styles

- Admin account records: `src/data/accounts.js`
- Contacts, leads, deals and report data: `src/data/workspace.js`
- User profile, job applications, messages and test scores: `src/data/user.js`
- React pages and interactions: `src/pages/`
- Shared components: `src/components/`
- Global styling and layout: `src/styles/`

## Data behaviour and limitations

- Admin account changes, CSV imports, profile edits and uploaded photos are held in React state only. Refreshing the app restores the default sample portrait and original sample data.
- No information is sent to a server.
- The CSV reader expects a header row containing `name` and `email`. `company`, `city` and `status` are optional columns. This simple demo parser expects ordinary comma-separated values and does not handle quoted commas inside a field.
- All names and addresses are fictional examples. The `example.com` domain is used for sample email addresses.
- The Admin/User switch is for previewing both UI experiences. It does not protect pages or represent real user access control.
