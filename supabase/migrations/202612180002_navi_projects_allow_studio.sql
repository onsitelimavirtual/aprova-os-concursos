-- Permit the NAVI Studio workspace in the shared NAVI project registry.
-- Existing rows are preserved; no data is rewritten or deleted.
alter table public.navi_projects
  drop constraint if exists navi_projects_lab_check;

alter table public.navi_projects
  add constraint navi_projects_lab_check
  check (lab in ('web', 'apps', 'cyber', 'studio'));
