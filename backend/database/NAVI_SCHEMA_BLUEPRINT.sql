-- NAVI platform foundation — PostgreSQL / Supabase reference schema
-- Apply only to a dedicated NAVI Supabase project after review.
-- No service-role key or secrets belong in this repository.

create extension if not exists pgcrypto;
create schema if not exists private;
revoke all on schema private from public, anon, authenticated;

create type public.navi_member_role as enum ('owner','admin','analyst','contributor','viewer');
create type public.navi_assessment_status as enum ('draft','in_review','approved','archived');
create type public.navi_evidence_status as enum ('submitted','reviewed','rejected','expired');
create type public.navi_action_status as enum ('planned','in_progress','blocked','done','cancelled');

create table public.navi_organizations (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) between 2 and 160),
  slug text not null unique check (slug ~ '^[a-z0-9][a-z0-9-]{1,62}$'),
  owner_id uuid not null references auth.users(id) on delete restrict,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table public.navi_memberships (
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.navi_member_role not null default 'viewer',
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  primary key (organization_id,user_id)
);

create table public.navi_projects (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  name text not null check (length(trim(name)) between 2 and 180),
  description text not null default '',
  status text not null default 'active' check (status in ('active','paused','archived')),
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (organization_id,id)
);

create table public.navi_frameworks (
  id uuid primary key default gen_random_uuid(),
  code text not null,
  version text not null,
  title text not null,
  domain text not null check (domain in ('asg','software','bi','devsecops','secops','quality')),
  source_url text,
  published_at date,
  active boolean not null default true,
  created_at timestamptz not null default now(),
  unique(code,version)
);

create table public.navi_criteria (
  id uuid primary key default gen_random_uuid(),
  framework_id uuid not null references public.navi_frameworks(id) on delete cascade,
  code text not null,
  title text not null,
  guidance text not null default '',
  weight numeric(8,3) not null default 1 check(weight > 0),
  required_evidence boolean not null default true,
  sort_order integer not null default 0,
  unique(framework_id,code)
);

create table public.navi_assessments (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  project_id uuid,
  framework_id uuid not null references public.navi_frameworks(id) on delete restrict,
  status public.navi_assessment_status not null default 'draft',
  title text not null,
  scope text not null default '',
  methodology_version text not null default '1.0',
  created_by uuid not null references auth.users(id),
  reviewed_by uuid references auth.users(id),
  approved_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (organization_id,project_id) references public.navi_projects(organization_id,id) on delete set null (project_id),
  unique (organization_id,id)
);

create table public.navi_evidence (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  project_id uuid,
  title text not null check(length(trim(title)) between 2 and 240),
  description text not null default '',
  source_uri text,
  storage_object_path text,
  content_sha256 text check(content_sha256 is null or content_sha256 ~ '^[a-f0-9]{64}$'),
  evidence_type text not null default 'document',
  status public.navi_evidence_status not null default 'submitted',
  observed_at timestamptz,
  submitted_by uuid not null references auth.users(id),
  reviewed_by uuid references auth.users(id),
  reviewed_at timestamptz,
  expires_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (organization_id,project_id) references public.navi_projects(organization_id,id) on delete set null (project_id),
  unique (organization_id,id),
  check (source_uri is null or length(source_uri) <= 2048),
  check (storage_object_path is null or length(storage_object_path) <= 512)
);

create table public.navi_assessment_results (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  assessment_id uuid not null references public.navi_assessments(id) on delete cascade,
  criterion_id uuid not null references public.navi_criteria(id) on delete restrict,
  state text not null default 'not_assessed' check(state in ('not_assessed','partial','evidenced','not_applicable')),
  score numeric(8,3) not null default 0 check(score between 0 and 1),
  rationale text not null default '',
  assessed_by uuid not null references auth.users(id),
  assessed_at timestamptz not null default now(),
  unique(assessment_id,criterion_id),
  unique(organization_id,id),
  foreign key (organization_id,assessment_id) references public.navi_assessments(organization_id,id) on delete cascade
);

create table public.navi_evidence_links (
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  evidence_id uuid not null references public.navi_evidence(id) on delete cascade,
  assessment_result_id uuid not null references public.navi_assessment_results(id) on delete cascade,
  relationship_note text not null default '',
  created_by uuid not null references auth.users(id),
  created_at timestamptz not null default now(),
  primary key(evidence_id,assessment_result_id),
  foreign key (organization_id,evidence_id) references public.navi_evidence(organization_id,id) on delete cascade,
  foreign key (organization_id,assessment_result_id) references public.navi_assessment_results(organization_id,id) on delete cascade
);

create table public.navi_kpis (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  project_id uuid,
  code text not null,
  name text not null,
  definition text not null default '',
  formula text not null,
  unit text not null default '',
  target numeric,
  owner_id uuid references auth.users(id),
  source_description text not null default '',
  refresh_cadence text not null default 'manual',
  active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique(organization_id,code),
  foreign key (organization_id,project_id) references public.navi_projects(organization_id,id) on delete set null (project_id)
);

create table public.navi_kpi_observations (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  kpi_id uuid not null references public.navi_kpis(id) on delete cascade,
  period_start date not null,
  period_end date not null,
  value numeric not null,
  source_reference text not null default '',
  quality_state text not null default 'unverified' check(quality_state in ('unverified','validated','rejected')),
  recorded_by uuid not null references auth.users(id),
  recorded_at timestamptz not null default now(),
  check(period_end >= period_start)
);

create table public.navi_improvement_actions (
  id uuid primary key default gen_random_uuid(),
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  project_id uuid,
  assessment_id uuid references public.navi_assessments(id) on delete set null,
  title text not null,
  description text not null default '',
  owner_id uuid references auth.users(id),
  due_date date,
  status public.navi_action_status not null default 'planned',
  priority text not null default 'medium' check(priority in ('low','medium','high','critical')),
  created_by uuid not null references auth.users(id),
  completed_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  foreign key (organization_id,project_id) references public.navi_projects(organization_id,id) on delete set null (project_id)
);

create table public.navi_audit_events (
  id bigint generated always as identity primary key,
  organization_id uuid not null references public.navi_organizations(id) on delete cascade,
  actor_id uuid references auth.users(id) on delete set null,
  action text not null,
  entity_table text not null,
  entity_id text not null,
  before_data jsonb,
  after_data jsonb,
  request_id text,
  occurred_at timestamptz not null default now()
);

create index navi_memberships_user_idx on public.navi_memberships(user_id);
create index navi_projects_org_idx on public.navi_projects(organization_id,created_at desc);
create index navi_assessments_org_idx on public.navi_assessments(organization_id,created_at desc);
create index navi_evidence_org_idx on public.navi_evidence(organization_id,created_at desc);
create index navi_results_assessment_idx on public.navi_assessment_results(assessment_id);
create index navi_kpi_obs_period_idx on public.navi_kpi_observations(kpi_id,period_end desc);
create index navi_actions_org_status_idx on public.navi_improvement_actions(organization_id,status,due_date);
create index navi_audit_org_time_idx on public.navi_audit_events(organization_id,occurred_at desc);

-- Internal membership predicates. SECURITY DEFINER is restricted to this non-exposed schema,
-- uses an empty search_path, and reads only membership rows; no user-editable metadata is trusted.
create or replace function private.navi_is_member(org_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.navi_memberships m where m.organization_id = org_id and m.user_id = (select auth.uid())) $$;

create or replace function private.navi_has_role(org_id uuid, allowed public.navi_member_role[])
returns boolean language sql stable security definer set search_path = ''
as $$ select exists(select 1 from public.navi_memberships m where m.organization_id = org_id and m.user_id = (select auth.uid()) and m.role = any(allowed)) $$;

revoke all on function private.navi_is_member(uuid) from public;
revoke all on function private.navi_has_role(uuid,public.navi_member_role[]) from public;
grant usage on schema private to authenticated;
grant execute on function private.navi_is_member(uuid) to authenticated;
grant execute on function private.navi_has_role(uuid,public.navi_member_role[]) to authenticated;

-- Create the owner's membership atomically when an organization is created.
create or replace function private.navi_add_owner_membership()
returns trigger language plpgsql security definer set search_path = ''
as $$ begin
  insert into public.navi_memberships(organization_id,user_id,role) values(new.id,new.owner_id,'owner');
  return new;
end $$;
revoke all on function private.navi_add_owner_membership() from public;
create trigger navi_org_owner_membership after insert on public.navi_organizations
for each row execute function private.navi_add_owner_membership();

-- Audit trigger: captures row snapshots for controlled business tables.
create or replace function private.navi_audit_row()
returns trigger language plpgsql security definer set search_path = ''
as $$
declare row_data jsonb; org uuid; entity text;
begin
  if tg_op = 'DELETE' then row_data := to_jsonb(old); else row_data := to_jsonb(new); end if;
  org := (row_data->>'organization_id')::uuid;
  entity := coalesce(row_data->>'id', row_data->>'code', 'unknown');
  insert into public.navi_audit_events(organization_id,actor_id,action,entity_table,entity_id,before_data,after_data)
  values(org,(select auth.uid()),tg_op,tg_table_name,entity,
    case when tg_op in ('UPDATE','DELETE') then to_jsonb(old) else null end,
    case when tg_op in ('INSERT','UPDATE') then to_jsonb(new) else null end);
  if tg_op = 'DELETE' then return old; else return new; end if;
end $$;
revoke all on function private.navi_audit_row() from public;

-- Membership self-service: a user can see own membership; admins can manage membership.
alter table public.navi_organizations enable row level security;
alter table public.navi_memberships enable row level security;
alter table public.navi_projects enable row level security;
alter table public.navi_frameworks enable row level security;
alter table public.navi_criteria enable row level security;
alter table public.navi_assessments enable row level security;
alter table public.navi_evidence enable row level security;
alter table public.navi_assessment_results enable row level security;
alter table public.navi_evidence_links enable row level security;
alter table public.navi_kpis enable row level security;
alter table public.navi_kpi_observations enable row level security;
alter table public.navi_improvement_actions enable row level security;
alter table public.navi_audit_events enable row level security;

create policy navi_org_select on public.navi_organizations for select to authenticated using(private.navi_is_member(id));
create policy navi_org_insert on public.navi_organizations for insert to authenticated with check(owner_id = (select auth.uid()));
create policy navi_org_update on public.navi_organizations for update to authenticated using(private.navi_has_role(id,array['owner','admin']::public.navi_member_role[])) with check(private.navi_has_role(id,array['owner','admin']::public.navi_member_role[]));

create policy navi_members_select on public.navi_memberships for select to authenticated using(user_id=(select auth.uid()) or private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));
create policy navi_members_insert on public.navi_memberships for insert to authenticated with check(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));
create policy navi_members_update on public.navi_memberships for update to authenticated using(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));
create policy navi_members_delete on public.navi_memberships for delete to authenticated using(private.navi_has_role(organization_id,array['owner']::public.navi_member_role[]));

create policy navi_frameworks_read on public.navi_frameworks for select to authenticated using(active);
create policy navi_criteria_read on public.navi_criteria for select to authenticated using(exists(select 1 from public.navi_frameworks f where f.id=framework_id and f.active));

-- Common tenant policy for organization-scoped tables.
create policy navi_projects_select on public.navi_projects for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_projects_insert on public.navi_projects for insert to authenticated with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and created_by=(select auth.uid()));
create policy navi_projects_update on public.navi_projects for update to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_is_member(organization_id));
create policy navi_projects_delete on public.navi_projects for delete to authenticated using(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));

create policy navi_assessments_select on public.navi_assessments for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_assessments_insert on public.navi_assessments for insert to authenticated with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and created_by=(select auth.uid()));
create policy navi_assessments_update on public.navi_assessments for update to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_is_member(organization_id));
create policy navi_assessments_delete on public.navi_assessments for delete to authenticated using(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));

create policy navi_evidence_select on public.navi_evidence for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_evidence_insert on public.navi_evidence for insert to authenticated with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and submitted_by=(select auth.uid()));
create policy navi_evidence_update on public.navi_evidence for update to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst']::public.navi_member_role[])) with check(private.navi_is_member(organization_id));
create policy navi_evidence_delete on public.navi_evidence for delete to authenticated using(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));

create policy navi_results_select on public.navi_assessment_results for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_results_write on public.navi_assessment_results for all to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and assessed_by=(select auth.uid()));

create policy navi_evidence_links_select on public.navi_evidence_links for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_evidence_links_write on public.navi_evidence_links for all to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and created_by=(select auth.uid()));

create policy navi_kpis_select on public.navi_kpis for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_kpis_write on public.navi_kpis for all to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin','analyst']::public.navi_member_role[]));
create policy navi_kpi_obs_select on public.navi_kpi_observations for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_kpi_obs_write on public.navi_kpi_observations for all to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]) and recorded_by=(select auth.uid()));

create policy navi_actions_select on public.navi_improvement_actions for select to authenticated using(private.navi_is_member(organization_id));
create policy navi_actions_write on public.navi_improvement_actions for all to authenticated using(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[])) with check(private.navi_has_role(organization_id,array['owner','admin','analyst','contributor']::public.navi_member_role[]));

create policy navi_audit_select on public.navi_audit_events for select to authenticated using(private.navi_has_role(organization_id,array['owner','admin']::public.navi_member_role[]));
-- No client insert/update/delete policies on audit_events: only controlled triggers may append.

create trigger navi_audit_projects after insert or update or delete on public.navi_projects for each row execute function private.navi_audit_row();
create trigger navi_audit_assessments after insert or update or delete on public.navi_assessments for each row execute function private.navi_audit_row();
create trigger navi_audit_evidence after insert or update or delete on public.navi_evidence for each row execute function private.navi_audit_row();
create trigger navi_audit_kpis after insert or update or delete on public.navi_kpis for each row execute function private.navi_audit_row();
create trigger navi_audit_actions after insert or update or delete on public.navi_improvement_actions for each row execute function private.navi_audit_row();

grant select on public.navi_frameworks,public.navi_criteria to authenticated;
grant select,insert,update,delete on public.navi_organizations,public.navi_memberships,public.navi_projects,public.navi_assessments,public.navi_evidence,public.navi_assessment_results,public.navi_evidence_links,public.navi_kpis,public.navi_kpi_observations,public.navi_improvement_actions to authenticated;
grant select on public.navi_audit_events to authenticated;
grant usage,select on sequence public.navi_audit_events_id_seq to authenticated;

-- NOTE: Storage bucket policies are intentionally separate. Evidence files must be private,
-- path-prefixed by organization UUID, and governed by membership checks before uploads/downloads.
