# TeamFlow 2027 — Cloudflare + Supabase Website.#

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

## Project-scoped worker payments

- The separate Worker Payment Ledger card has been removed from the Projects page.
- Each project's View modal now shows that project's assigned worker allocations, total assigned, total paid, total due, and an Update Paid action.
- Payment data remains in `project_worker_payments`; this UI change does not delete payment history and needs no Supabase migration.

- Updating a worker's paid amount now uses an in-app modal (not a browser prompt), showing assigned, previously paid and remaining due amounts.

## Dated worker payment installments

Run `sql/worker-payment-installments-upgrade.sql` once in Supabase SQL Editor. Worker payment entry now records each new installment as a dated transaction and adds the installment to the existing cumulative `paid_amount`; it no longer replaces the previous amount. The remaining due is `assigned_amount - cumulative paid_amount`. Payment date is mandatory, and an atomic RPC prevents overpayment and concurrent-update races.

Previously recorded paid amounts are preserved as an undated legacy balance in the Payment History because their original payment dates were not available. New installments appear individually with their actual dates. No existing paid amount or project allocation is deleted.

- The combined project-level Payment History block is removed. Each worker row has a View action that opens only that worker's installment history in a separate modal; Add Payment remains beside it.

## Website-wide date format and calendar

- All date fields use `DD/MM/YYYY` for manual entry and display, with a calendar picker button.
- Date values are converted to ISO `YYYY-MM-DD` before being submitted to Supabase. Existing ISO dates continue to load correctly.
- This applies to generic forms (Tasks, Assignments, Work Logs, Payments, etc.), project member payment dates and worker installment payment dates. The Advanced Project form already uses the same `DD/MM/YYYY` plus calendar behavior.
- Date columns and View modals display dates as `DD/MM/YYYY`; timestamps retain their time in `DD/MM/YYYY HH:MM` format.

- Worker installment entry includes a required Payment Gateway (Bkash, Upay, Nagad, Rocket, Bank, Hand Cash), an optional Transaction ID for digital/bank gateways, and an optional Note. Payment History shows the gateway and reference ID for each installment.
- Existing deployments must run `sql/worker-payment-gateway-upgrade.sql` once in Supabase SQL Editor before using the updated payment form.

## Advanced Project form layout update

- Project Status has its own prominent priority section near the top of the Add/Edit Project form.
- Price, Commission & Promotion fields are grouped into Project Price & Bonus and Commission & Promotion subgroups.
- Object Payment fields have a dedicated section.
- Total Payment (BDT), % Provide, and My Income (BDT) are grouped in a separate highlighted Project Financial Summary section.
- Existing calculations, database field names, Year dropdown, worker allocation behavior, payment gateway/installment fields, and date/calendar handling are preserved. No Supabase migration is needed for this layout-only change.

## Object Payment subgroup layout
- Type I, II, III, IV and V each have a separate subgroup.
- Each subgroup places object count and per-object rate side-by-side, with the total payment field centered below.
- Total Number of Objects remains below the five type subgroups.

- Object Payment Total Payment fields are centered horizontally beneath the two top fields in each Type subgroup, including centered labels and input values.

- Individual Object Payment renders separate Type I–V count/rate/total groups for every selected worker. Each worker's Assigned Amount is calculated from the sum of their five type totals; the combined allocations must stay within the project worker payment pool.
- Existing deployments must run `sql/worker-object-payment-breakdown-upgrade.sql` once before using Individual Object Payment. The migration adds a JSONB detail column and preserves existing assigned/paid amounts and installment history.

- Object Payment's calculated Total Number of Objects field is displayed at the top of the section, centered above all Type I–V subgroups.

- Fixed Payment For Fixed Price Project and Bonus Payment are placed at the bottom of the Object Payment section in one two-column row; they are removed from Worker Payment Setup.

- Project-level Total Number of Objects is manually entered at the top of Object Payment; it is no longer auto-calculated from Type I–V counts. Per-type payment totals and worker-level object payment calculations remain automatic.

- The Worker Payment Setup section and its Worker Payment % / Worker Percentage Payment fields have been removed. Total Payment (BDT) is now calculated from Type I–V Object Payment totals plus Fixed Payment and Bonus Payment only.

- Edit Advanced Project now allows changing the Year dropdown. On save, changing the year assigns the next serial in that year and updates linked project references in assignments, tasks, work logs, payments and worker-payment allocations. Existing project assignments and worker allocations are loaded by matching both Project ID and Project Code.

- After a Project is deleted successfully, the Projects module is reloaded through `advancedProjects()` so its KPI summary cards (Total Projects, Total Project Value, Worker Payment Pool and My Income) remain visible and refresh with the updated values.

- The Projects register includes a calculated Payment Weather column: Unpaid (no installments paid), Partial Paid (at least one BDT paid but one or more workers still have due), and Paid (every assigned worker allocation is fully paid). The list sorts Partial Paid first, then Unpaid, then Paid; within each payment category the existing project-status order and recent-first order remain. The register refreshes payment weather immediately after an installment is saved.

## Project Details modal redesign

- Replaced the raw database-column dump with concise sections: Project Overview, Price/Commission/Promotion, Payment Entitlement, Object Payment, Project Financial Summary, Assigned Workers, and Project Worker Payments.
- Hidden technical/internal fields such as the database UUID, client ID, and created timestamp, plus retired Worker Payment Percent fields and zero-value unused object types.
- Assigned Worker Names and Assigned Worker IDs are displayed in separate side-by-side cards with numbered entries; the layout is responsive on mobile.
- Existing payment installment, payment history, and project action handlers remain unchanged. No Supabase migration is needed.

- Project Details includes a Member-wise Object Payment section. Each assigned member shows separate Type I–V object counts and type totals, total object count, Object Payment Total, and assigned/paid/due amounts. Existing rows without saved object breakdowns are identified instead of showing invented counts.

- Member-wise Object Payment displays only Type I–V rows where object count, rate, or total payment is greater than zero. Zero-only types are hidden; worker totals sum the entered types only.

- Add New and Edit Advanced Project modals open at scroll position zero. Removed auto-focus from the bottom submit button and focus the modal title without scrolling, so the Year and Project Status sections are immediately visible.

- Assigned Workers now use a searchable multi-select dropdown. Multiple members can be selected; selected members are promoted to the top of the options list and displayed as removable chips. Search matches both member name and member ID; the existing `worker_ids` checkbox controls remain in place for the current allocation logic.

- The searchable Assigned Workers dropdown now keeps the search and selected-member chips visible while the worker options list has its own vertical scrollbar (230px desktop, 190px mobile) for scrolling through longer team lists.

- Worker options are wrapped in their own fixed-height scroll container (220px desktop / 180px mobile). The search field and selected-member chips remain outside that scroll area; the options wrapper uses an always-enabled visible vertical scrollbar and touch/wheel scrolling.

- Added `members` to the Admin Workspace sidebar navigation. The existing Team Members page is now reachable from the left menu and displays Member ID, Name, Role, Phone, Email, Status, View Overview, View, Edit and Delete actions. Member accounts continue to see only Overview and Task Board.

## Repeatable Temporary Members in Project Assignment

- Selecting the existing `Temporary Member` entry opens a separate name and Bangladesh mobile-number form. Select the same placeholder again to add another temporary person; each has its own removable entry.
- Temporary selections appear as `Temporary Member (Name)/Mobile` in the selected list. Existing saved temporary people are also searchable by name, mobile number, or generated Member ID.
- On project save, each temporary person is inserted as a separate `public.members` row using the existing `member_id`, `full_name`, `phone`, `role`, `status`, and `notes` columns. A unique `TMP<year><random>` member ID is generated, then the person's project assignment and worker-payment allocation use that ID.
- Individual Object Payment continues to work separately for each temporary person. Temporary names and mobile numbers are validated before save. No database migration is required; the existing Admin members insert policy applies.

- Fixed Temporary Member editor visibility: after choosing the Temporary Member placeholder, the searchable dropdown closes and the newly created Name and Mobile Number fields are shown directly below the picker. Focus moves to the new Name field, and the dropdown can be reopened to add additional temporary members.\n
- Each Temporary Member editor now has its own Submit button. Submit validates the name and Bangladesh mobile number, collapses the input fields, and displays a compact confirmed summary with Edit/Remove controls. Project submission is blocked until every added Temporary Member has been submitted; editing reopens the fields and requires resubmission.

- Temporary Member names and phone numbers are displayed together in the format `Temporary Member (Name-MobileNumber)` in the picker, selected chips, submitted confirmation, per-worker payment cards, and project details.

## Worker Payment Installment Cancellation

- Payment History now shows a Cancel action for each recorded installment. Selecting Cancel opens a confirmation popup with the installment details and an optional cancellation note.
- Confirming calls the admin-only `cancel_project_worker_installment` RPC. The transaction row is retained with `is_cancelled`, timestamp, user and optional reason; the allocation's `paid_amount` is recalculated and the due amount increases accordingly. The Project Register Payment Weather refreshes immediately.
- Existing deployments must run `sql/worker-payment-cancellation-upgrade.sql` once in Supabase SQL Editor before using cancellation. This migration preserves legacy aggregate paid amounts that have no individual transaction history.
- Legacy aggregate entries marked as previously recorded without a transaction row cannot be cancelled individually because they have no transaction identity; actual dated installment records can be cancelled.

## Preserve Worker Object Payment Inputs

- Before Individual Object Payment cards are rebuilt after selecting or deselecting a worker, the current Type I–V object counts, rates, totals, calculated allocation, and legacy-allocation state are cached by worker ID.
- Rebuilt cards restore those values. Adding another Temporary Member no longer clears the object-payment inputs already entered for previously selected workers. The cache also survives switching the distribution mode away from and back to Individual Object Payment within the same open form.

## Stronger preservation of Individual Object Payment values

- Individual worker Type I–V count, rate and calculated total field values are now cached by worker ID on every input event, not only when the worker selector changes.
- The form restores those exact raw field values before rebuilding a worker card. Worker total objects, calculated assigned amount, and legacy allocation state are cached alongside them.
- This specifically protects existing worker values when another Temporary Member is added or removed, and when the selected worker list is refreshed.

## Temporary Member label and ID correction

- Temporary worker labels now strip an already stored `Temporary Member (...)` prefix before formatting, preventing duplicated labels. The permanent display is exactly `Temporary Member (Name-MobileNumber)`; the placeholder entry itself remains `Temporary Member`.
- Newly created temporary workers now receive a unique `TMAT<YY><random>` member ID, e.g. `TMAT26A1B2C3D4`. The old placeholder ID `TMAT20AAYYAL` is never reused for real people, because `members.member_id` is the primary key and each temporary person needs a distinct assignment/payment identity. Existing IDs are not changed so existing references remain intact.

## Compact Project Register cells with individual horizontal scrolling

- Advanced Project & Financial Register now uses fixed column widths and a compact fixed-layout table.
- Every data cell, including Project Name, Code, Status, Payment Weather, financial amounts, Assigned Workers, Worker IDs and Action, wraps its content in an independent horizontal scroller. Long values can be dragged right-to-left within that cell without expanding the column or forcing the row/table to grow.
- The table's existing outer horizontal scrollbar remains available to move between columns. No Supabase migration is required.

## Project Register S/N, Action and Temporary Member display

- The S/N and Action cells no longer use inner horizontal scrollbars. Action buttons remain in a normal, non-scrolling row. Other Project Register cells retain their individual horizontal scrollbars.
- Fixed the Temporary Member prefix parser so a saved name such as `Temporary Member (Rajin Saleh)` is normalized before display. The visible label becomes exactly `Temporary Member (Rajin Saleh-017367232323)` rather than duplicating the phrase.
- `TMAT20AAYYAL` is the existing placeholder member's primary-key ID. It cannot be assigned to more than one real temporary member because `members.member_id` is the table primary key and is referenced by assignments and worker-payment allocations. Individual temporary people therefore retain distinct generated `TMAT...` IDs so their work and payments remain separate; the placeholder ID itself remains unchanged.

## Edit Project: remove unchecked assigned workers

- On Edit, the saved worker list synchronizes to the members currently checked in the multi-select. Unchecked workers are removed from this project's active assignments and unpaid worker-payment allocations.
- Assignment rows are detached (`project_id = null`, `status = 'Unassigned'`) rather than hard-deleted, preserving their task, work-log and delivery-submission references/history. Temporary Member master records remain available in Team Members for future assignment.
- A worker cannot be removed while their allocation has a non-zero paid amount or any installment transaction history (including cancelled installments). The form shows a clear message rather than deleting financial audit history.

## Temporary Members always lowest priority

- In the Advanced Project searchable worker picker, all regular members appear first and all Temporary Members appear at the very bottom, whether selected or not. Selected-member chips remain separate above the options list.
- In the Team Members page, regular members are listed first using Active, Inactive and On Leave ordering; all Temporary Members, including the generic placeholder, are grouped last.


## Extended Team Member Profile

- Add/Edit Team Member includes an Image upload and the fields Educational Qualification, WhatsApp Number, Upay Number, NID / Birth Certificate Number and FB ID Link.
- Educational Qualification (`education`), FB ID Link (`facebook_link`) and Image path (`photo_link`) use existing members columns. WhatsApp (`whatsapp_number`), Upay (`upay_number`) and NID/Birth Certificate (`nid_birth_certificate_number`) are added by `sql/member-profile-fields-upgrade.sql`.
- Member photos upload to a private Supabase Storage bucket named `member-photos`. Image formats: JPG/JPEG, PNG, WEBP and GIF; maximum 5 MB. The database stores the private object path, not a public URL. Admin View and Edit screens resolve a time-limited signed URL to display the image.
- Run the SQL migration once in Supabase SQL Editor before deploying/using these fields. Existing members and existing profile data are preserved.

- For a brand-new Supabase database, `sql/schema.sql` now includes the WhatsApp, Upay and NID/Birth Certificate columns. For an existing database, run `sql/member-profile-fields-upgrade.sql` once; it adds those columns and creates the private `member-photos` Storage bucket with Admin upload and own-member read access.

## Team Member Profile View and automatic image sizing

- Member View now uses an ordered profile layout: profile identity/photo first, then Personal Information, Contact Information, Identification, Work Information and Additional Information. Empty fields are omitted to keep the view concise.
- Technical fields such as internal UUID, Auth User ID and Created At are hidden from the profile view. Member ID remains visible.
- All member profile values supported by the database are editable in Add/Edit, including Work Timeframe, Document Link, Join Date and Notes in addition to the added contact/identity fields.
- New uploaded photos are automatically placed inside a 512 × 512 JPEG canvas with aspect ratio preserved (no cropping), JPEG quality 84%, and a maximum converted upload size of 2 MB. Original image may be up to 10 MB. The profile view displays stored images in a consistent 160 × 160 box; smaller screens use a compact 92 × 92 box.
- This is a front-end/profile layout change. No additional Supabase migration is required beyond the already supplied `member-profile-fields-upgrade.sql`.

## Assignment delivery countdown and revision workflow

1. Run `sql/assignment-delivery-countdown-upgrade.sql` in Supabase SQL Editor after `sql/delivery-system.sql` and before deploying this update.
2. In Assignments, set a Delivery deadline (date and time) when creating or editing an assignment.
3. The Countdown column updates every second. If time expires before a submission, the page displays `Late Delivery` and stops the countdown.
4. Admin can use `Adjust time` to set an earlier or later deadline. The countdown uses the newly saved deadline.
5. Admin can use `In Revision` to start a separate revision countdown. Each revision cycle is counted in `revision_count`; the revision deadline can be changed with `Adjust time` while the assignment is in revision.
6. When a member submits work, the assignment is marked `Delivered` and its countdown stops. Admin can move it to `In Revision` after reviewing the submission.
7. Existing date-only `due_date` values are migrated as end-of-day deadlines. Set an exact date/time in Edit Assignment for precise timing.

The countdown is browser-side display logic based on timestamps stored in Supabase. Supabase RLS continues to restrict assignment writes to administrators under the existing policies.

## Assignments grouped by Project

- Multiple assignment records with the same `project_id` render as one project row. Project name and project count appear once.
- Each member has a separate stacked line for assigned date, deadline, live countdown, delivery/revision/late status, delivery date, submission link and Admin actions. Each member retains their own timer and controls.
- Search filters matching assignment records and groups those matches by project, so a project is not repeated. Unlinked assignments remain individually visible.
- When an individual countdown expires, both its countdown and corresponding member status update to Late Delivery or Revision Late. Adjust Time edits the current phase's deadline; starting a new revision increments the revision counter and sets a new countdown.

## Assignment Project Row Alignment

- All per-member cells now use the same fixed 64 px line height so member names, assigned dates, deadlines, countdowns, statuses, delivery dates, submissions and actions line up horizontally.
- Long member names are kept on one line with ellipsis and the complete name is available on hover as a tooltip. Long date/status content cannot overflow into the next column.
- Admin actions use a compact 2-column by 2-row button grid within each member's fixed-height line, preventing the Action column from changing the row alignment.

## Project-level Assignments and unique Project Codes

- The Assignments register has one row per project. It shows Project Name, Project ID (`project_id`), Project Code, comma-separated Assigned Members (including Temporary Members), comma-separated Member IDs, one Assigned Date, one Shared Deadline, one Countdown, one combined Delivery Status, one Delivery Date summary, Submission links and project-level actions.
- Add Assignment accepts one project and multiple members in a single submission. A project already assigned is removed from the Add dropdown. The save handler checks again before inserting, and the database partial unique index permits only one group-owner row per project.
- Each selected member still receives an individual assignment row internally so existing tasks, deliveries, work logs and payment records stay linked. Exactly one row is the project group owner.
- Adjust Time updates the shared deadline for all member rows on the project. In Revision applies one shared revision deadline to all member rows and increments the revision counter for that project group.
- Project Code is required at save time (the generated Project ID is used as a fallback if left blank) and is unique case-insensitively after trimming spaces. The UI checks before saving and a database unique index prevents duplicates under concurrent requests.
- Run `sql/project-level-assignments-upgrade.sql` once after the delivery-system and assignment-countdown migrations. It backfills a single owner row for every existing assigned project and harmonizes existing member deadlines to the earliest existing valid deadline for that project. If duplicate Project Codes exist, the migration stops and lists the duplicate groups; correct those codes in Projects and run it again.

## Project-Level Assignment View and Edit

- Assignments has project-level `View` and `Edit` actions alongside `Adjust Time` and `In Revision`.
- View opens one Project Assignment Details modal with Project ID, Project Code, shared deadline/status, and all assigned members with their Member IDs, individual delivery status and submission links.
- Edit opens one project-level editor. It updates the shared Assigned Date, shared Deadline and Assignment Status for the project; adds members selected in the multi-select list; and removes unchecked members only after verifying they have no delivery submissions, work logs, tasks or payment records. Delivered/Approved assignments are never removable through this editor.
- If an old assignment row is removed, the remaining project rows retain or re-establish exactly one `is_project_assignment_owner=true` marker so the unique project-group index remains valid.
- No additional SQL migration is required beyond `sql/project-level-assignments-upgrade.sql` already supplied.

## Delete Project Assignment Group

- The Assignments Action column now includes `Delete`.
- Clicking Delete opens an in-app confirmation popup with the Project Name, Project ID, Project Code and number of assigned members. Cancel/close leaves all data unchanged.
- Confirm removes all assignment rows for that project only. The Project row in Projects is not deleted.
- Before deletion, the app checks Delivery Submissions, Tasks, Work Logs and project/member Payments. If related records exist, deletion is blocked with a clear explanation to protect historical records. Resolve or reassign the related records before retrying.

## Assignments table simplification

- The Project ID column is intentionally hidden in the Assignments table; Project ID remains available in the View and Edit dialogs.
- The project-level Action column now shows only `View`, `Edit` and `Delete`.
- Shared delivery deadline changes are made through `Edit`; the separate `Adjust Time` action has been removed.
- The `In Revision` action has been removed from the table.

## Assignment Form Field Cleanup

- Removed `Due date`, `Agreed payment (BDT)`, `Delivery date`, `Submission link` and `Delivery notes` from the Add Project Team Member form.
- Kept `Delivery deadline (date & time)`, `Assignment status`, `Individual delivery` and `Assignment notes`.
- Existing database columns and historical values were not deleted. `delivered_at` is still automatically stamped when the selected Individual Delivery state is Delivered; delivery submission links continue to be handled by the Deliveries module.

## Multiple Related Links on Assignments

- Add Project Team Member now includes a `Related Links` area with `+ Add Link`; add as many URLs as needed and remove individual rows before saving.
- Each URL is saved in `assignments.related_links` as a JSONB string array. All selected members for the same project receive the same array.
- Project Assignment Edit supports adding, removing and updating the full link list for all members of that project. Project Assignment View displays the saved links as clickable links.
- For an existing database, run `sql/assignment-related-links-upgrade.sql` after `sql/project-level-assignments-upgrade.sql`. New installations get the column from `sql/schema.sql`.

- The Assignment form field and Project Assignment View/Edit now share one multi-link editor, so links entered on Add New remain visible on the Project-level View and can be managed later through Edit.

## Legacy / Unlinked Assignment Row Actions

- Assignment rows without a `project_id` no longer display a dash in the Action column. Admins see View, Edit and Delete for these legacy/unlinked rows too.
- The row label is `Project not linked` until it is attached to a Project. View displays the unlinked assignment fields and member identity.
- Edit opens the standard Assignment form with a Project selector. Saving requires selecting a project that does not already have an assignment group; the row is then marked as that project's assignment-group owner.
- Delete opens the same confirmation-style warning and protects any linked Delivery Submission, Task, Work Log or unassigned-member Payment history. Only the assignment row is deleted; the member profile and Projects remain untouched.

## Per-member delivery actions from Assignments

- The Assignments register adds a `Delivery Option (Owner/Admin)` column. Each assigned member, including Temporary Members, receives their own `Deliver` / `Submit again` action in the project row. The button submits against that member's exact `assignment_id` and `member_id`; submissions therefore remain individual even though the project is displayed only once.
- Admin/Owner can submit on behalf of a selected assigned member from Assignments. The delivery modal shows the selected project and assignment context; after submission the assignment screen refreshes.
- Member accounts now have a `Deliveries` sidebar link and may open `deliveries.html`. That page lists only assignments for their linked `profile.member_id`, with their own `Submit delivery` action. They cannot submit for another member; Supabase RLS continues to enforce this.
- Every successful submit is inserted into `delivery_submissions`, so it appears in the Deliveries module. The existing delivery trigger updates only the corresponding assignment's delivery status.
- Run `sql/assignment-member-delivery-actions-upgrade.sql` once after `sql/delivery-system.sql`. It grants Admin/Owner file-upload permission for a selected member assignment in the private `team-deliveries` bucket. External HTTPS links can be submitted without a file.

## Compact Member Delivery UI

- Replaced the tall per-member delivery cards in the Assignments table with a compact project-level `Manage Deliveries` control and member/delivered/pending counts.
- Clicking Manage Deliveries opens a responsive modal listing each assigned member in a single compact row, showing member name, Member ID, delivery status and a separate Deliver/Resubmit button.
- Each button still invokes the existing member-specific `memberSubmit()` workflow. Submissions continue to be saved against that member's assignment ID and member ID, and are displayed in the Deliveries module.
- Member account delivery submission remains available from the Deliveries page; only Owner/Admin's table presentation has changed.

## Deliveries page: one row per project

- Removed the Admin `My assigned work` table from the top of the Deliveries page. The project-level KPI cards remain.
- The `Member delivery submissions` register groups all delivery submissions by `project_id`, so each project appears only once regardless of how many assigned members or submission versions exist.
- The grouped row summarizes member names, number of submissions, latest submission date and counts for Approved, Pending Review, Revision Requested and Rejected states.
- `Manage Deliveries` opens a project-specific modal listing every member submission separately. Admins can still download submitted files, open links, view a submission, approve it, request revision, reject it or delete it from that modal.
- No database migration is required. This changes only the Deliveries page presentation and retains existing delivery submission records.

## Delivery Approval, Revision and Rejection Review UX

- When an assignment delivery is Approved, the assignment delivery state is synchronized to `Approved`; the Member Delivery Manager now displays `Completed` and removes the Resubmit button for that member.
- A submitted (but not approved) delivery remains `Delivered` and can still be resubmitted if needed.
- Revision and Reject now open an in-app review modal instead of the browser prompt. Feedback is explicitly optional; leaving it blank and confirming is allowed. Cancel closes the modal without changing the submission.
- Revision Requested moves the assignment to the revision stage with Pending delivery status; Reject updates the assignment delivery and assignment status to Rejected.
- No new database migration is needed; existing `delivery_submissions.review_notes`, `assignments.delivery_status`, `delivery_stage` and `status` fields are used.

## Delivery Submission View Modal

- Opening a submission's `View` from Project Delivery Details now opens the Submission Details modal above the project modal, not behind it (top-layer z-index 12400).
- Delivery Submission Details uses a focused layout with project/member/assignment summary, submitted files or external link, member notes, review status, reviewed date and admin feedback. Internal UUIDs and unrelated raw fields are not shown in this view.
- Uploaded files can be opened through a short-lived signed URL using the `Download` button. The group modal remains underneath and can be returned to after closing Submission Details.

## Project Code in Project Delivery Details

- The Project Delivery Details summary displays Project Code in place of Project ID.
- The code is taken from the matching `projects.project_code` row; if the assignment is unlinked or no code exists, the modal displays an em dash.
- Submission count, member count, Project delivery review actions and submission detail View remain unchanged.

## Keep Project Delivery Details Open After Review

- Clicking Approve, Revision or Reject in the Project Delivery Details modal now saves the decision and updates that member's row in place.
- The project modal stays open so the administrator can review remaining member submissions without reopening the project.
- The background Deliveries page refreshes after the decision while the open project modal remains visible.
- Approved submissions display as `Completed` within the project member-delivery list and no longer show review action buttons.

## Centered Assignment Delivery Options

- In the Assignments register, the Owner/Admin Delivery Options cell is centered horizontally and vertically.
- Member count, delivered/pending summary and Manage Deliveries button are centered together as one compact block.
- The column heading is shortened to `Delivery Options` so it does not collide with Assigned Date on narrower screens.

## Delivery Submission Delete Keeps Project Details Open

- Deleting a member submission from Project Delivery Details now opens a dedicated in-app confirmation dialog instead of the browser's native confirm prompt.
- Cancel closes only the confirmation dialog and leaves the submission untouched.
- Confirm deletes only the selected delivery submission, resets that assignment's delivery state to Pending, updates the open project modal's member-submission rows and summary counts in place, and refreshes the background Deliveries page.
- The parent Project Delivery Details modal is not closed by this delete operation.
- If the assignment status update fails after the submission was deleted, the modal still reflects the deleted submission and an explicit warning is shown.

## Delivery Options Top Alignment

- The Assignments table's Delivery Options cell content is top-aligned within each project row.
- Member count, delivered/pending summary and Manage Deliveries remain horizontally centered, but now begin at the top of the cell rather than vertically centered.
- Other table columns are unchanged.

## Temporary Member Details in Manage Member Deliveries

- The Manage Member Deliveries popup now shows the saved mobile number under each Temporary Member's name and Member ID.
- Temporary Member rows include an `Edit Details` action. It opens a custom in-app dialog for Member Name and Mobile Number.
- Save updates the same `members` row (`full_name` as `Temporary Member (Name)` and `phone`) using the existing Member ID. The phone is normalized and validated as an 11-digit Bangladesh mobile number.
- Existing assignment rows, Member IDs, delivery submissions, payment records and delivery history are unchanged. The manager list and background Assignments table refresh after saving.
- Regular team members do not receive the Temporary Member details editor.

## Auto-load Project Team Members into Assignments

- When an Admin opens Add New in Assignments and selects a Project, the form reads assigned member IDs from `project_worker_payments` and existing `assignments` rows for that project.
- The corresponding Team Member options are checked automatically; each option already displays the member's name and Member ID. The selected summary shows the selected names and IDs.
- Members already assigned from Projects remain selected in this form. To remove or change those members, update the team allocation from Projects.
- Additional members may still be selected manually.
- On Save, existing assignment rows for the selected project members are updated rather than duplicated. Only selected members without an existing assignment row receive a new row; one row is marked as the project-level assignment group owner.
- Related Links, shared deadline, delivery status, and previously added delivery/member-management functionality are retained.

## Projects Assigned Workers Display Fix

- The Projects register's Assigned Workers and Worker IDs columns now merge distinct member IDs from both `assignments` and `project_worker_payments`.
- This covers Projects where worker/payment allocations were saved but the corresponding assignment member rows are missing or not returned by the assignment query.
- Duplicate member IDs are removed before rendering; names are resolved from the Members table, with the Member ID used as a fallback.
- No database records are modified and no SQL migration is required.

## Remove Duplicate Completed Label in Manage Member Deliveries

- An approved member now displays `Completed` only once in the delivery status column.
- The duplicate `Completed` text previously shown in the action area is removed.
- Approved members do not receive Deliver or Resubmit actions. Temporary members retain their `Edit Details` action.

## Assignment Project Row Consistent Alignment

- All cells in each grouped Project row are top-aligned with the same 12px top padding.
- The Project Name cell no longer uses vertical-middle alignment.
- The Delivery Options content no longer adds extra top padding inside its cell, so the member count and Manage Deliveries control line up with Project Code, Assigned Members, Member IDs, dates and countdown.

## Remove Submission Column from Assignments Register

- Removed the `Submission` column from the Admin Assignments project table because submission links and review history are managed in the Team Deliveries / Manage Deliveries views.
- The Action column remains and is now the final table column.
- No `delivery_submissions` records, legacy fields, files, links, or review history are deleted. Submission data remains accessible in the delivery management screens.
- No database migration is required.

## Task Board: Assignment and Delivery Project Register

- Task Board now lists projects that have at least one assignment, with all Admin-visible assignment groups for Admin accounts and only the logged-in member's own assigned projects for Member accounts.
- The list shows Project, Project Code, Project Status, assigned members, delivery progress and View.
- Sorting order: Ongoing projects first; Planned / On Hold projects next; Completed projects after active work; Cancelled projects last. Within each status group, newest project first.
- The existing Tasks register remains below the project register.

## Project Cancellation & Member Payment Reconciliation

- Admins can use `Cancel Project` from the Advanced Project & Financial Register. The cancellation dialog requires a reason and date and snapshots each assigned member's allocated amount and already-paid amount.
- The per-member Recovery / Adjustment Target defaults to that member's recorded `project_worker_payments.paid_amount`. Admin may reduce it or set it to zero before confirming cancellation; the target cannot exceed the paid snapshot.
- Confirming cancellation sets the Project, its Assignments and related Tasks to `Cancelled`, and blocks new Delivery submissions for the project. Existing Delivery submissions, files, payment allocations and historical payment transactions are retained.
- Cancelled projects show a `Cancellation` action. The reconciliation register supports `Cash Recovered`, `Future Payment Offset` and `Waived` entries, each with date and optional reference/note. Cash recovery requires a payment method.
- The outstanding balance is calculated from Recovery Target minus recorded cash recoveries, actual future-payment offsets and waivers. The Dashboard displays this amount separately as `Cancellation Recovery Due`; historical Paid totals are not silently reduced or deleted.
- A future-payment offset should be recorded only after the Admin has actually withheld that amount from a future payout. A cash recovery should be recorded only after the money has actually been received.
- A project with a cancellation audit cannot be deleted, protecting financial history.
- Existing databases must run `sql/project-cancellation-reconciliation-upgrade.sql` after `sql/advanced-project-management-upgrade.sql` and the assignment/delivery migrations. New installs also have the table definitions in `sql/schema.sql`.

## Deployment Order for Task Board & Cancellation Reconciliation

1. In Supabase SQL Editor, run `sql/project-cancellation-reconciliation-upgrade.sql` once. Keep the existing Advanced Project Management, Assignments and Delivery migrations already applied.
2. Replace the website files from this ZIP in GitHub and commit the changes.
3. Wait for the Cloudflare deployment to complete, then hard refresh the website.
4. In Projects, use the new `Cancel Project` action. Check the member-wise allocation, already-paid snapshot and editable recovery target before confirming.
5. Open `Cancellation` on a cancelled project to record actual cash recovery, an actually applied future-payment offset, or an approved waiver.
6. Check a Member account's Dashboard: only that member's cancellation reconciliation and outstanding recovery balance are visible.

Important: Do not run cancellation SQL after deploying the new JavaScript. The dashboard and cancellation controls query these tables. Original payment and delivery history is retained and is not edited by the cancellation workflow.

## Automatically Clear Completed Projects from Assignments & Deliveries

- When a project's Project Status is set to `Completed` (also recognizing `Complete` / `Done`), its assignment group is omitted from the active Assignments register.
- The same project's member assignments and submissions are omitted from active Deliveries for both Admin and Member accounts.
- The Task Board project register continues to retain completed projects in its lower-priority section, as previously requested.
- This is an active-list/archive behavior only: assignment rows, delivery submissions, uploaded files, review decisions, and payment records are not deleted or modified. Existing payment history and member dashboard totals remain unchanged.
- If an Admin changes the Project Status back to an active status, the existing assignments and deliveries become visible in the active lists again.
- The change is triggered by the Project Status field in Projects; delivery completion or payment completion alone does not automatically change that Project Status.
- No SQL migration is required.

## Task Board: Assigned Project Details Redesign

- The Task Board `Assigned Project Details` view now uses a structured, responsive modal instead of the ungrouped database-field grid.
- Sections: Project Overview; Client & Platform; Timeline; Price, Commission & Promotion; Payment Entitlement; Object Payment; Financial Summary; Assigned Team & Delivery; Related Links; Project Notes.
- Empty and zero-value fields are omitted to reduce clutter. Only Object Payment types with recorded count, rate or total are shown.
- The modal header and footer remain visible while scrolling. Layout adapts for desktop, tablet and mobile.
- Assigned member rows summarize delivery state, deadline, assigned/paid/due payment and entered Type I–V object breakdown when available.
- The Task Board project lookup selects the full project row under the existing Supabase RLS policies so the detail modal can show all available project fields. It does not expand which projects a Member can access.
- No database migration is required for this presentation update.

## Member-Only Assigned Project Details & Privacy

- Admin users retain the full Assigned Project Details modal, including project-wide financial information and the complete assigned team.
- Member users receive a separate `My Project Details` view. It shows only their own name/Member ID, their own assignment dates/deadline/status, their own object-payment breakdown, their own assigned/paid/due amounts, and work links/instructions relevant to their assignment.
- Member detail requests explicitly filter `assignments`, `project_worker_payments` and `members` by the signed-in profile's `member_id`. The modal does not fetch or render other members' names, IDs, allocations, object breakdowns or payment totals.
- Task Board project lookups for Member accounts use an allowlist of shared project-identification/work fields. Project pricing, commission, client finance, project income, team budget, manager payment and margin columns are not requested by the Member Task Board.
- Existing RLS policies are hardened by `sql/member-private-project-view-security.sql`: members can read only their own member profile, assignments and worker payment allocations, and only projects attached to their own assignments. Existing Admin policies remain in place.
- The member Task Board continues to show only projects linked to the signed-in member's Member ID, and Task records continue to be filtered to that member.
- Note: Project information that is intentionally shared with all assigned workers (project name/code, category, platform, status, dates, project link and related work links) remains visible to those assigned workers. This change does not revoke Admin access.
- For existing Supabase databases, run `sql/member-private-project-view-security.sql` after the existing schema and assignment/payment migrations. No SQL is needed for the modal layout alone, but this security migration should be applied before inviting additional Member logins.

## Corrected Completed Project Filtering

- Assignments and Deliveries now remove a project only when `projects.status` is `Completed`, `Complete` or `Done` and the assignment's `project_id` exactly matches that row's canonical `projects.project_id`.
- `project_code` and the internal UUID `projects.id` are no longer treated as aliases for `assignments.project_id`. This avoids false matches where one project's code/UUID happens to equal another active project's ID.
- Pending, Delivered, In Revision, Rejected, unfinished and newly assigned projects remain in Assignments and Deliveries unless the corresponding Project itself is explicitly marked Completed.
- Cancelled projects are not treated as Completed by this filter. Historical assignments and delivery submissions remain in the database.
- No database migration is required.


## Assignments and Deliveries: Hide Cancelled Projects

- Assignments and Deliveries active lists exclude projects whose Projects-module status is Completed, Complete, Done, Cancelled or Canceled.
- Filtering uses only the canonical `projects.project_id` compared with `assignments.project_id`; project code and internal UUID aliases are not used.
- Planned, Ongoing, On Hold, Pending Delivery, In Revision and other non-terminal statuses remain visible.
- Assignment rows, delivery submissions, files and history are not deleted. This is a visibility filter only.

## Repair Missing Assignment Rows from Project Team Allocations

- On Admin access to Assignments, Deliveries or the Task Board, the app checks active Projects' `project_worker_payments` allocations against existing `assignments` pairs (`project_id` + `member_id`).
- If a Project member has an allocation but no matching assignment row, one Pending assignment is created automatically. It copies the member's allocated amount into `agreed_payment`, uses the Project start date (or local current date) as the assigned date, and carries Project related links.
- Existing assignment rows are reused; no extra row is created for an existing Project/Member pair. Completed and Cancelled projects are not backfilled.
- Assignment and Delivery notices now explicitly state that both Completed and Cancelled projects are cleared from active lists. If the Assignment list remains empty, an on-screen sync check reports the active/cleared Project counts and new rows created, and points Admin to the Project team allocation settings.
- This is an Admin-only, idempotent repair using existing tables. No SQL migration is required. A successful first load will save the missing assignment rows, so Members can see their own new assignments after Admin syncs.

## Optional Per-Member Object Payment, Fixed Payment and Bonus

- In the Advanced Project Create/Edit modal, each member's `Object Payment` section is explicitly optional. Type I–V count and per-object rate fields may all be left blank/zero; the project can still be saved.
- Each member card now includes two additional optional fields at the bottom: `Fixed Payment For Fixed Price Project (BDT)` and `Bonus Payment (BDT)`.
- The member's Worker Assigned Total is calculated as the sum of Type I–V object totals + that member's fixed payment + that member's bonus payment.
- These per-member fixed/bonus values are stored in `project_worker_payments.object_payment_breakdown` as `fixed_payment_bdt` and `bonus_payment_bdt`, alongside the Type I–V breakdown. Existing rows, paid amounts and legacy fixed allocations are preserved unless the user enters a new breakdown.
- The combined worker allocations must still remain within the Project Worker Payment Pool, and an allocation cannot be reduced below the amount already paid.
- Project-level fixed payment and bonus fields remain available in the Project Object Payment section. The new member-level fields allocate portions of that pool to individual workers.
- Task Board/Admin Project Details and each Member's private Project Details now show that member-level fixed/bonus allocation.
- No database migration is required because both values are stored in the existing JSONB `object_payment_breakdown` column.

## Fixed Payment and Bonus Alignment

- The per-member Fixed Payment and Bonus Payment controls are displayed in a two-column row with equal widths.
- Both labels use the same reserved label height and both inputs use the same 42px height so the input boxes align horizontally.
- On narrow phone screens below 480px, the fields stack vertically for usability.

## Remove Per-Member Total Number of Objects Field

- Removed the per-member `Total Number of Objects` input from the Advanced Project worker card.
- `Worker Assigned Total` remains and is centered in the full-width footer.
- Type I–V counts continue to be used internally for object-payment calculations and are still shown in the Object Payment type cards.
- The Project-level Total Number of Objects field elsewhere in the project form is unchanged.

The per-member worker-card `Total Number of Objects` input and its UI-only save hook are removed. The Type I–V counts and totals remain in the saved breakdown, and the project-level overall Total Number of Objects summary is retained.

## Assignment Creation Requires Add New + Save

- Removed `ensureProjectAllocationAssignments` and every invocation from Assignments, Deliveries and Admin Task Board page loading.
- Opening any of these pages now performs read-only queries; it no longer inserts records into `public.assignments`.
- In Assignments → Add New, selecting a Project reads its existing `project_worker_payments` and saved `assignments` rows to preselect the Project's members and show their names/Member IDs. This is preview/prefill only.
- The `assignments` table is written only after the Admin submits and saves the Add New form (or edits an existing assignment).
- The Assignments empty state and notice now explain this workflow.
- Assignment rows created by an earlier auto-sync deployment are not automatically deleted, because some may already have linked submissions, tasks, work logs or payments. Review such historic rows before manually deleting them.
- No database migration is required.

- The Projects Create/Edit save flow now saves only Project data, Temporary Member profiles and `project_worker_payments`; it does not create `assignments` records.
- Legacy rows with the exact previous auto-sync note are hidden from active Assignments/Deliveries/Task Board lists only when they have no linked delivery submissions, tasks, work logs or payment history. They are not deleted. If linked history exists, they remain visible and protected.
- When an Add New assignment is saved, old untouched auto-sync placeholder rows for that Project may be adopted and updated instead of duplicated. Existing rows with real linked history cannot be overwritten through Add New.

## Delivery Deadline Expiry & Member Submission Lock

- Assignment group status is calculated from each member's deadline and most recent delivery submission. A member with a `Pending Review`, `Approved`, `Completed` or already delivered assignment is not marked Late for the original delivery deadline.
- If an assignment is not delivered by the current delivery/revision deadline, the Assignment group status becomes `Late` and its countdown remains visible in red at `00:00:00`.
- The member's Deliveries card keeps the `Submit delivery` / `Submit another version` button visible, but disables it when the deadline has expired. A note explains that the member must contact the owner/admin for an extension.
- If the page remains open while the deadline passes, the countdown updates to red `00:00:00`, the delivery status changes to `Late`, and the button is disabled without requiring a refresh.
- `memberSubmit()` re-reads the latest Assignment deadline and latest submission from Supabase before opening the submission form. A Member cannot bypass the expired-deadline lock by using an old page or invoking the button manually.
- Admins keep the existing Manage Deliveries and deadline-adjustment controls. Admin submissions on behalf of a member remain available.
- Extending the deadline makes the member submission available again after the Member refreshes the Deliveries page.
- No database migration is required; Late is calculated from the saved deadline and delivery/submission state.

## Task Board Admin Project Actions

- Admins now see four actions on each Project row in the Task Board: `View`, `Edit`, `Manage Deliveries` and `Delete`.
- `View` opens the existing Assigned Project Details modal.
- `Edit` navigates to Projects and automatically opens that Project's existing Advanced Edit form. The one-time `edit` query parameter is removed immediately so the form will not reopen after saving.
- `Manage Deliveries` opens the existing member-by-member delivery manager for that Project's saved Assignment rows.
- `Delete` uses the existing Admin-only project deletion routine, including the confirmation prompt and its payment/cancellation-history protection checks. After deletion, the Task Board is refreshed.
- These actions are rendered and bound only for Admin accounts. Member accounts continue to see only `View`.

## Task Board Manage Deliveries Button Text Fit

- Increased the Task Board Action column width to 230px.
- Action buttons now allow natural line wrapping, use a readable compact font size and have a consistent minimum height.
- `Manage Deliveries` can wrap within its own button instead of overflowing into adjacent cells.
- The responsive layout uses a slightly narrower Action column on small screens while keeping labels inside the buttons.

## Task Board: In Revision Action, Compact Layout and Cell Scroll

- Admin Task Board project rows now include `View`, `Edit`, `Manage Deliveries`, `In Revision` and `Delete`.
- The `In Revision` action is hidden for Completed and Cancelled projects. For an active project it opens a styled modal, requires a future shared revision deadline, then updates all saved assignments for that project to `delivery_stage='revision'`, sets the revision deadline, resets the assignment delivery state to Pending and increments the revision count.
- The revision action uses the project's existing saved assignment rows and the existing shared-deadline update routine. Previous submissions remain in the delivery history. The countdown logic ignores pre-revision Delivered/Approved submissions after a project is moved into Revision; a new Pending Review submission pauses the countdown.
- The lower generic `Search records / No records` panel is omitted from Task Board only. Other modules keep their own record tables and search.
- Long Project Names and Assigned Member names now use horizontal scrollbars inside their respective table cells, starting from the left edge. The Task Board register has fixed column widths so those long values do not stretch the full table.
- The Action column arranges buttons in a compact two-column grid, with Delete spanning the full action width.
- Member accounts continue to see only the View action. Admin-only editing, delivery management, revision and delete actions are not rendered for Members.
- No database migration is required; the existing assignment `delivery_stage`, `revision_deadline_at` and `revision_count` fields are used.

## In Revision Syntax Error Fix

- Fixed `Uncaught SyntaxError: Unexpected reserved word` reported at `app.js:2018`.
- The obsolete `markAssignmentRevision()` function contained `await` inside a non-async function. It has been removed.
- The Assignments page's `In Revision` action now uses the same styled `openTaskBoardRevisionModal()` component as the Task Board.
- Both entry points set one shared future revision deadline for all saved member Assignment rows for the selected Project, set `delivery_stage='revision'`, reset delivery status to Pending, and preserve previous delivery submissions.
- JavaScript syntax check passes with Node. No database migration required.

## In Revision for Completed and Cancelled Projects

- The Task Board Admin `In Revision` action is now available for all project statuses, including Completed and Cancelled.
- When Revision is confirmed for a Completed/Cancelled Project, the Project status is first changed to `Ongoing`; the project then becomes visible again in active Assignments and Deliveries.
- Every saved assignment for the project receives `delivery_stage='revision'`, the shared `revision_deadline_at`, `delivery_status='Pending'`, and `status='In Progress'`; the revision count increments as before.
- If the assignment deadline update fails after reopening the project, the code attempts to restore the previous Project status and shows an error in the revision dialog.
- Existing delivery submissions, payment records and cancellation/recovery audit history are retained. Cancellation recovery balances are not automatically waived or deleted.
- No database migration is required.

## Task Board: Derived In Revision Project Status

- For each Project row, the Task Board now checks its linked Assignment rows. If at least one member has `delivery_stage='revision'` and that Assignment is not `Approved` or `Rejected`, the displayed Project Status is `In Revision` instead of the underlying Project Status (for example, `Ongoing`).
- The Admin `In Revision` action is rendered disabled while the Project is already actively in revision. The click handler also guards against programmatic activation.
- The disabled button retains its label and shows a tooltip explaining that the Project is already in revision.
- Once every revision-stage member row is Approved or Rejected, the Task Board falls back to the saved Project Status and the In Revision action becomes available again.
- The underlying `projects.status` value is not overwritten merely to display `In Revision`; the state is derived from the active assignment revision stage. Existing Completed/Cancelled reopening behavior in the revision modal remains unchanged.
- No database migration is required.

## Automatic Project Member Sync to Assignments, Task Board and Deliveries

- In `Assignments → Add New`, selecting a Project reads its `project_worker_payments` allocations and any existing `assignments` rows. The matching member names and Member IDs are preselected and locked; the Admin does not need to select them again.
- For a Project with no Assignment group yet, Project Save still does not create one automatically. The first Assignment group is created through `Assignments → Add New → Save`, preserving the deliberate first-assignment workflow.
- When an already-assigned Project is edited in Projects and additional members are selected, the Project's payment allocations are saved first. The app then compares the new Project member list with existing Assignment member IDs and inserts only missing Assignment rows.
- Existing member Assignment rows are never overwritten by this incremental sync. Their assigned/due dates, delivery status, submission links, revision stage/deadline/count, notes and audit history remain intact.
- Each newly added member receives a new Assignment row with today's assigned date, the current shared delivery deadline/due date, the current revision deadline/stage if the group is in Revision, Pending delivery status, and their own Project worker payment allocation as agreed payment.
- The same `assignments` records are the source for Task Board and Deliveries, so the added members appear there automatically on the next load/refresh. No page-load auto-creation or duplicate group is introduced.
- `Assignments → Add New` also acts as a safe repair path: if the selected Project has an existing group but one or more selected Project members are still missing Assignment rows, only those missing rows are inserted; existing rows are left untouched.
- Projects marked Completed or Cancelled do not receive new active Assignment rows through this sync. If a Completed/Cancelled Project is moved back into Revision through the existing Revision workflow, its status becomes active and subsequent Project member additions can sync.
- No database migration is required. Uses the existing `project_worker_payments` and `assignments` tables.

## Deliveries: Ongoing Projects Only

- The Deliveries page now includes assignments only when the linked Project's saved status is `Ongoing`, `On Going`, `In Progress` or `In Revision`.
- `Planned`, `On Hold`, `Completed`, `Cancelled` and unknown/missing Project statuses are excluded from the active Deliveries view.
- The same active Assignment list feeds the Member Deliveries cards, Admin assignment counts, submitted/approved/awaiting-review KPIs, project submission summary table and Manage Deliveries modal. As a result, completed/cancelled (and other non-active) projects no longer appear in any active Deliveries section.
- Project matching uses the canonical `projects.project_id` first. Legacy `project_code`/row-id matching is allowed only where the Project has no canonical `project_id`, preventing unrelated projects from being matched accidentally.
- Delivery submissions, files, assignment records and payment history are not deleted or modified. They remain stored in Supabase; only the active Deliveries UI filters them out.
- When a Project is reopened into `Ongoing` via the existing In Revision workflow, its assignments become visible in Deliveries again.
- No database migration is required.

## Delivery Review Queue Lifecycle

- The Admin Deliveries table and Project Delivery Details modal now show only unreviewed submissions (`Pending Review` or legacy `Delivered`).
- After the Admin selects Approve, Revision, or Reject, the selected submission is removed from the active Deliveries queue and from the currently open Project Delivery Details modal.
- The `delivery_submissions` row is updated with its review outcome and feedback; it is not deleted. Prior files/links and review timestamps remain stored as history.
- Revision Requested resets the linked assignment to Pending / In Revision so the Member can submit a revised version. Rejected assignments remain available for another member submission while the Project is active; Approved assignments retain their approved state.
- When the Member submits a new delivery, a new `Pending Review` submission is inserted. It therefore appears again in the Admin Deliveries queue and the Project Delivery Details modal.
- Other members' pending submissions for the same Project remain in the active queue. The entire Project is not hidden merely because one member's submission was reviewed.
- No database migration is required.
