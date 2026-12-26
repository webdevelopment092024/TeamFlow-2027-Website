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


## Admin delivery submission

Admins can now submit work for assignments linked to their own Team Member profile from the Deliveries page, in the **My assigned work** panel. The Admin account must have a `profile.member_id` that matches the `members.member_id` assigned to the work. Admin file uploads also require the SQL policy in `sql/admin-delivery-upload.sql`; run that script once in Supabase SQL Editor. Link-only submissions use the existing `delivery_submissions` admin policy.


## Automatic project completion status

On the Projects page, a project is automatically changed to **Completed** in the database when it has at least one assignment and every assignment has `delivery_status` equal to `Delivered` or `Approved`. Projects with no assignments are not automatically completed. This uses the existing `Completed` status option and requires no SQL migration.


## Assign one project to multiple team members

In Assignments → Add new, the Team member field now supports multi-selection. On Windows, hold Ctrl while clicking each member; on macOS, hold Command. On touch devices, use the native multi-select control to select multiple entries. The app creates one separate `assignments` row per selected member, sharing the project and assignment details while retaining a unique assignment ID per member. No database migration is required.


## Admin delete controls

Admin users now see a per-row **Delete** action in Projects, Assignments, Tasks, Team Members, Work Log, Payments and Clients. Admins also see Delete for individual delivery submissions. Each action asks for confirmation. Deleting an assignment first removes its delivery submissions; deleting a project removes its related assignments, delivery submissions, tasks and work logs, but refuses to proceed while project payment records exist to protect financial history. There is no bulk "delete everything" button; records are deleted individually to reduce accidental data loss. No database migration is required.


## Individual member overview

Admin users can open Team Members and click **View Overview** for any member. The overview shows assigned project count, assignment totals, delivered/approved and pending delivery counts, agreed payment totals, paid and outstanding recorded payments, task completion, work-log history, project-wise performance, assignment history, and payment history. Use the **All Members** link to return to the member list. No database migration is required.


## Edit records across modules

Admin users now have an **Edit** action beside Delete in Projects, Team Members, Tasks, Assignments, Work Log, Payments, and Clients. Edit opens the existing add form pre-filled with the selected record; saving updates that same database row. Assignment editing changes one selected member's assignment only; multi-member selection remains available when creating new assignments. No database migration is required.


## Separate limited-access team member login

The app supports two roles in `public.profiles`: `admin` and `member`. A `member` login is limited to:
- Dashboard with only rows allowed by Row Level Security (RLS)
- Projects assigned to that member
- Their own assignments and tasks
- Deliveries: submit their own work and view their own submission feedback
- Their own work logs and payment records (read-only)

Members cannot access Team Members, Clients, Reports, Receipts, Import Data or Settings. They do not see Add, Edit or Delete controls. Directly opening blocked pages redirects to the member dashboard. Admin navigation and controls remain unchanged.

### Create a separate member login

1. In Supabase Dashboard → Authentication → Users, create a user with that person's email and a temporary password (or send an invite).
2. Copy the new user's UUID from Authentication → Users.
3. In `public.members`, make sure the matching member row exists and copy its exact `member_id`.
4. In SQL Editor, replace the placeholders below and run:

```sql
-- Replace all placeholders before running.
INSERT INTO public.profiles (id, full_name, role, member_id)
VALUES (
  'AUTH_USER_UUID',
  'TEAM_MEMBER_NAME',
  'member',
  'EXACT_MEMBER_ID'
)
ON CONFLICT (id) DO UPDATE
SET full_name = EXCLUDED.full_name,
    role = 'member',
    member_id = EXCLUDED.member_id;

UPDATE public.members
SET auth_user_id = 'AUTH_USER_UUID',
    email = 'MEMBER_EMAIL'
WHERE member_id = 'EXACT_MEMBER_ID';
```

5. Ask the member to sign in using their own email and password. They will only see their own assigned work and permitted personal records.

Important: keep the profile role as `member`, never `admin`, for a limited-access account. Existing RLS policies in `sql/schema.sql` and `sql/delivery-system.sql` enforce row-level access in the database; hiding navigation is not the only protection. Run those SQL files if their policies have not yet been installed.


## Member navigation: Overview and Projects only

For accounts with `profiles.role = 'member'`, the sidebar now shows only **Overview** (the personal dashboard) and **Projects**. All other modules are hidden, and direct navigation to any other page redirects to the member Overview. Admin navigation is unchanged. The member Overview data remains subject to Supabase RLS policies.


## Owner-only Projects; Delivery is separate

- The Projects page is visible and accessible only to Admin/Owner accounts. Member accounts see only their personal Overview.
- Projects no longer display delivery progress, delivery percentages, delivery dates, or a Manage Delivery button.
- Project status is shown as stored on the project record and is not automatically changed by assignment delivery status.
- The Admin Projects table has an Assigned Members column. If there are no assignments for a project, it displays exactly: **No one has been assigned yet.**
- Delivery submission and review remain in the separate Deliveries module.


## Member Tasks Board: assigned projects only

- Member navigation now includes Overview and Tasks Board; the Projects management page remains Owner/Admin-only.
- On a member's Tasks Board, **My Assigned Projects** lists only projects whose `assignments.member_id` matches that signed-in member's `profiles.member_id`.
- If there are no assignments, the member sees: **No projects have been assigned to you yet.**
- The existing task query remains scoped to `tasks.owner_member_id = profiles.member_id`.
- Admin Tasks Board behavior is unchanged.

For this feature to load, Supabase RLS must allow a member to SELECT only their own `assignments` rows and the corresponding assigned `projects` rows. Do not grant members unrestricted SELECT access to all projects. Use a policy that checks `projects.project_id` against the signed-in profile's assignment project IDs.


## Member-owned projects upgrade
For the Tasks Board to show both assigned projects and projects owned by a member, run `sql/member-owned-projects-upgrade.sql` once in Supabase SQL Editor. In Projects, choose a Project owner when creating or editing a project. Members will see projects assigned to them and projects where they are the Project owner; duplicate projects are merged.

## Tasks Board: assigned projects only

The Tasks Board now lists only projects whose `assignments.member_id` matches the signed-in profile's `member_id`, for both Admin/Owner and Member accounts. It no longer includes projects merely because `projects.owner_member_id` matches. To apply the matching database read policy for members, run `sql/tasks-board-assigned-projects-only.sql` in Supabase SQL Editor. Keep the existing `admin manages projects` and `admin manages assignments` policies.


## Advanced Project & Payment Management (2027)

1. Run `sql/advanced-project-management-upgrade.sql` once in Supabase SQL Editor **before deploying the new JavaScript**.
2. Replace the website files with this ZIP and deploy through GitHub/Cloudflare Pages.
3. Open **Projects → Add new**. The advanced form stores project identity, source/platform links, USD price, commission, promotion deductions, FX rate, payment entitlements, five object categories, fixed payment, bonus payment, dates, payment timespan and project weather.
4. Select one or more workers. The app creates one assignment row per selected member and one worker-payment allocation per project/member.
5. Choose **Equal distribution** to divide the project's calculated worker-payment pool evenly, or **Individual amounts** to set each worker's allocation. The Worker Payment Ledger records assigned, paid and due amounts; use Update paid to record cumulative paid-to-date.

### Calculation rules implemented

- Commission is applied to both Project Price and Bonus: `net USD = gross USD × (1 − commission % / 100)`.
- Promotion deduction is applied to both commission-adjusted amounts: `promotion deduction = net USD × promotion % / 100`.
- Total Get In Project (BDT) = (net project USD − project promotion deduction + net bonus USD − bonus promotion deduction) × USD/BDT rate.
- Payment Should (BDT) = post-promotion project amount × FX rate × Payment %.
- Bonus Should (BDT) = post-promotion bonus amount × FX rate × Bonus %.
- Each object type total = object count × payment per object. Total objects = sum of the five object counts.
- Total Payment (BDT) = (Total Get In Project × Worker Payment %) + five object-type totals + Fixed Payment + Bonus Payment.
- % Provide = Total Payment ÷ Total Get In Project × 100 (zero if project income is zero).
- My Income (BDT) = Total Get In Project − Total Payment.

The commission, promotion, client payment/bonus entitlement and worker payment percentages are entered per project. Calculated fields are read-only in the form. All monetary calculations are stored in BDT to two decimal places, while USD inputs are stored in USD. Equal/individual worker allocations are stored in `project_worker_payments`; paid-to-date is cumulative and cannot exceed the worker's assigned amount. The selected worker assignments are also stored in the existing `assignments` table.

**Important:** These formulas are explicit implementation assumptions based on the selected commission/payment options. Confirm that they match your client contract and workbook accounting definitions before using the totals for actual payroll or invoicing. This upgrade does not create bank/bKash/Nagad transfers; it records allocation and paid-to-date amounts.


## Project Member Payments menu

This update adds an Admin-only **Project Member Payments** menu. The administrator selects a project first; the member dropdown is then restricted to members assigned to that project. Project Name and Project Code are filled from the selected project.

Run `sql/project-member-payments-upgrade.sql` in Supabase SQL Editor. Then deploy the complete website folder (including `project-payments.html`, updated `js/app.js`, and the SQL file). The payment form includes Type I–V counts/rates/totals, fixed payment, bonus, total payment, paid amount, fund clearance date, withdrawing date/weather, and payment date/weather. Total Payment is calculated as the sum of Type I–V totals + fixed payment + bonus payment; Due = Total Payment - Paid Amount.
