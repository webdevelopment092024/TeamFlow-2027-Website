# TeamFlow 2027 — Cloudflare + Supabase Website

A multi-page business management starter built from the structure of `Making-General-Info-2027-Enterprise-Productivity-Plus.xlsx`.

## Included

- Separate full pages: Dashboard, Projects, Task Board, Assignments, Team Members, Work Log, Payments, Clients, Reports, Receipts, Import Data and Settings.
- Supabase email/password authentication.
- Admin/member roles and row-level security policies.
- Admin-controlled creation of projects, tasks, assignments, work logs, payments, members and clients.
- Members can read their own assignments, tasks, work logs and payments. Members cannot create or edit work logs or payment records.
- Payment types include task payment, monthly salary, bonus and manager payment.
- Automatic payment receipt number trigger.
- Legacy import file: 500 projects, 51 members and 165 assignments from the supplied workbook.

## 1. Create Supabase database

1. Create a project at https://supabase.com/.
2. Open **SQL Editor → New query**.
3. Paste and run `sql/schema.sql`.
4. Open **Project Settings → API** and copy the Project URL and `anon` / publishable public key.
5. Edit `js/config.js` and replace the two placeholder values. Do not put a `service_role` key in website code.

## 2. Create the first admin

1. In Supabase, open **Authentication → Users → Add user**.
2. Create your admin email/password.
3. Copy the user's UUID.
4. In SQL Editor, run this query after replacing the values:

```sql
insert into public.profiles (id, full_name, role)
values ('PASTE-AUTH-USER-UUID', 'Your Admin Name', 'admin');
```

5. Open the website and sign in with that email/password.

## 3. Import your workbook records

1. Sign in as admin.
2. Open **Import Data** in the left menu.
3. Click **Import legacy workbook data**.
4. The website imports the 500 project rows, 51 member rows and 165 assignment rows in batches. It uses their existing IDs, so the import can be safely retried.

The original workbook's historical Work Log and Payments sheets did not contain complete historical transactions, so these are not fabricated or imported. Enter verified new records through the website.

## 4. Link member logins

For each team member:

1. Create their account in **Supabase → Authentication → Users**.
2. Copy their Auth user UUID.
3. Find their existing `member_id` in the `members` table.
4. Run this SQL with the actual values:

```sql
insert into public.profiles (id, full_name, role, member_id)
values ('AUTH-USER-UUID', 'Member Full Name', 'member', 'EXISTING-MEMBER-ID');

update public.members
set auth_user_id = 'AUTH-USER-UUID'
where member_id = 'EXISTING-MEMBER-ID';
```

Members sign in using their own email/password. They can read only their own assigned tasks, assignments, work log entries and payments. They cannot edit work logs or payment records. Admins maintain those records.

## 5. Deploy to Cloudflare Pages

### Recommended: Git-based deployment

1. Upload this project folder to a private GitHub repository.
2. In Cloudflare Dashboard, open **Workers & Pages → Create → Pages → Connect to Git**.
3. Select the repository.
4. Framework preset: **None**.
5. Build command: leave blank.
6. Build output directory: `/` (project root).
7. Deploy. The app is a static site; Supabase provides authentication and the database.

You can also use Cloudflare Pages direct upload by uploading the contents of this folder.

## Run locally

Because this uses JavaScript modules, serve the folder with a local web server (not by double-clicking the HTML file). In VS Code, install Live Server, right-click `index.html`, then choose **Open with Live Server**.

## Important production checklist

- Enable Supabase email confirmation if desired.
- Configure Supabase Auth Site URL and allowed redirect URLs for your Cloudflare Pages domain.
- Use strong passwords and enable MFA for administrators.
- Review the SQL policies before inviting users.
- Do not expose a Supabase service-role key.
- Configure regular Supabase backups.
- Add server-side email notifications through a trusted server/Edge Function before relying on email alerts.

## Current build scope

This is a working first version / foundation, not a fully audited production ERP. It provides sign-in, database-backed list views, admin record creation, role-based read access and legacy data import. Advanced edit/delete workflows, charts, PDF receipt printing, scheduled email notifications, audit logs and detailed financial reconciliation are sensible next development steps.


## Project team delivery tracking (upgrade)

A project can have multiple team members. Add one assignment row per member under **Assignments**; choose the project and member from dropdowns rather than typing IDs. Each row tracks an individual delivery state (`Pending`, `Delivered`, `Approved`, `Rejected`), delivery date, submission link and notes. The Projects page calculates delivery as:

`(members marked Delivered or Approved ÷ total assigned members) × 100`

For an existing Supabase database, run `sql/delivery-upgrade.sql` once in **Supabase → SQL Editor → New query**. For a brand-new database, the updated `sql/schema.sql` already includes these columns. Then upload the updated website files to the connected GitHub repository and commit the changes so Cloudflare deploys the new version.

A project with no assigned members displays 0% and 0 / 0 delivered. Each team member should be assigned only once per project to keep the percentage accurate.


## 6. Member file + Google Drive / Dropbox delivery workflow

1. Run `sql/delivery-system.sql` once in Supabase SQL Editor. Run it after `schema.sql` and `sql/delivery-upgrade.sql`.
2. The migration creates `delivery_submissions`, RLS policies, a private `team-deliveries` Storage bucket (50 MB per file), and a trigger that syncs each assignment's delivery status.
3. Commit and deploy the updated website files. The new **Deliveries** page appears in the sidebar.
4. Members sign in and open **Deliveries**. They can upload a file, paste an HTTPS Google Drive/Dropbox/OneDrive share link, or provide both. A file or link is required.
5. Admins open **Deliveries** to download uploaded files using short-lived signed URLs, open external links, and Approve / Request revision / Reject submissions with feedback.
6. Members can submit a new version after feedback. Each submission is retained as history; the latest submission controls the assignment delivery state.

Storage is private. Members can upload only into their own assignment folder and read their own uploaded files. Admins can review all submissions. Do not make the bucket public or expose a service-role key in browser code. For external links, ensure the member has set the Drive/Dropbox sharing permission so the intended reviewers can open it.


## 7. Project-by-project delivery management

Admins can open **Projects** and use the **Manage Delivery** button on any project row. The Deliveries page then opens scoped to that project, showing only its assignments, member submissions, review actions, and delivery KPIs. Use **All project deliveries** to return to the full delivery register. Each project remains isolated by its `project_id`; no database migration is required for this UI enhancement.
