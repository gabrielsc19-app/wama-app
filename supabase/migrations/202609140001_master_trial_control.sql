-- WAMA: control maestro de reactivación y extensión de pruebas.
-- La aplicación registra el correo maestro dentro de metadata para mantener
-- compatibilidad con la tabla de auditoría existente.

alter table public.wama_platform_admin_logs
  add column if not exists administered_by text;

comment on column public.wama_platform_admin_logs.administered_by is
  'Correo maestro que ejecutó el cambio desde el panel interno WAMA.';

create index if not exists idx_wama_platform_admin_logs_administered_by
  on public.wama_platform_admin_logs(administered_by, created_at desc);

-- Completa el campo dedicado para registros nuevos o históricos que ya
-- tengan el correo guardado dentro de metadata.
update public.wama_platform_admin_logs
set administered_by = coalesce(
  administered_by,
  metadata ->> 'administered_by'
)
where administered_by is null;
