-- SALVAJE · Base de datos del ranking, los logros y el panel del jefe
-- Pégalo entero en Supabase > SQL Editor > New query y pulsa "Run". Solo hace falta una vez.

create table if not exists public.partidas (
  id bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  juego text not null check (juego in ('ensayo','fighter')),
  apodo text not null check (char_length(apodo) between 1 and 16),
  personaje text not null check (personaje in ('nico','adri','david','jorge','richard','miguel')),
  rival text check (rival is null or rival in ('nico','adri','david','jorge','richard','miguel')),
  gana boolean not null default true,
  tiempo integer not null default 0 check (tiempo between 0 and 7200),
  puntos integer not null default 0 check (puntos between 0 and 100000),
  excusas integer not null default 0 check (excusas between 0 and 500)
);

create table if not exists public.logros (
  apodo text not null check (char_length(apodo) between 1 and 16),
  logro text not null check (logro ~ '^[a-z]{2,20}$'),
  created_at timestamptz not null default now(),
  primary key (apodo, logro)
);

create table if not exists public.jefes (
  email text primary key
);
alter table public.jefes enable row level security;
create or replace function public.es_jefe() returns boolean
  language sql stable security definer set search_path = ''
  as $$ select exists (select 1 from public.jefes j where j.email = (auth.jwt() ->> 'email')) $$;
revoke all on function public.es_jefe() from public, anon;
grant execute on function public.es_jefe() to authenticated;

create table if not exists public.config (
  id integer primary key check (id = 1),
  data jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);
insert into public.config (id) values (1) on conflict (id) do nothing;

alter table public.partidas enable row level security;
alter table public.logros enable row level security;
alter table public.config enable row level security;

drop policy if exists "leer partidas" on public.partidas;
drop policy if exists "guardar partidas" on public.partidas;
drop policy if exists "leer logros" on public.logros;
drop policy if exists "guardar logros" on public.logros;
drop policy if exists "leer config" on public.config;
drop policy if exists "jefe cambia config" on public.config;
create policy "leer partidas" on public.partidas for select using (true);
create policy "guardar partidas" on public.partidas for insert to anon, authenticated with check (true);
create policy "leer logros" on public.logros for select using (true);
create policy "guardar logros" on public.logros for insert to anon, authenticated with check (true);
create policy "leer config" on public.config for select using (true);
create policy "jefe cambia config" on public.config for update to authenticated
  using (public.es_jefe()) with check (public.es_jefe());

create or replace view public.ranking_personajes with (security_invoker = true) as
  select juego, personaje,
         count(*) filter (where gana) as ganadas,
         count(*) filter (where not gana) as perdidas,
         min(tiempo) filter (where gana and juego = 'ensayo') as mejor_tiempo,
         max(puntos) as mejor_puntos
  from (
    select juego, personaje, gana, tiempo, puntos from public.partidas
    union all
    select juego, rival, not gana, 0, 0 from public.partidas where rival is not null
  ) t
  group by juego, personaje;

create or replace view public.top_jugadores with (security_invoker = true) as
  select juego, apodo,
         count(*) filter (where gana) as ganadas,
         count(*) as partidas,
         min(tiempo) filter (where gana and juego = 'ensayo') as mejor_tiempo,
         max(puntos) as mejor_puntos
  from public.partidas group by juego, apodo;

create or replace view public.resumen with (security_invoker = true) as
  select count(*) as partidas, count(distinct apodo) as jugadores from public.partidas;

create or replace view public.logros_resumen with (security_invoker = true) as
  select logro, count(*) as total from public.logros group by logro;

grant select on public.ranking_personajes, public.top_jugadores, public.resumen, public.logros_resumen to anon, authenticated;
grant select, insert on public.partidas, public.logros to anon, authenticated;
grant select on public.config to anon, authenticated;
grant update on public.config to authenticated;
