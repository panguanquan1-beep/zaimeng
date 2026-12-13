create table if not exists kv (
  key text primary key,
  doc jsonb not null
);
