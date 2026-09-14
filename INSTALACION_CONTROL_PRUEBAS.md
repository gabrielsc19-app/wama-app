# Instalación — Control maestro de pruebas WAMA

## Resultado

El panel `/admin/control` queda asociado temporalmente al correo maestro
`gabrielsc.19@gmail.com`. Utiliza la misma sesión iniciada en WAMA y no requiere
una contraseña interna adicional.

Permite:

- Reactivar pruebas vencidas o suspendidas.
- Extender por 7, 15 o 30 días.
- Seleccionar una fecha personalizada.
- Reactivar todas las licencias no canceladas de la empresa.
- Registrar en auditoría el correo maestro que realizó el cambio.

## 1. Ejecutar SQL en Supabase

Abrir **Supabase → SQL Editor → New query**, copiar todo el contenido de:

`supabase/migrations/202609140001_master_trial_control.sql`

y presionar **Run**.

Este paso debe realizarse antes de publicar los archivos nuevos.

## 2. Reemplazar archivos

Copiar conservando exactamente estas rutas:

- `app/admin/control/page.tsx`
- `app/api/platform/tenants/route.ts`
- `src/lib/server/moduleAccess.ts`
- `supabase/migrations/202609140001_master_trial_control.sql`

## 3. Validar en el computador

Desde `C:\Users\gabri\wama-app` ejecutar:

```powershell
npm install
npm run build
```

## 4. Publicar

Si el build termina correctamente:

```powershell
git add .
git commit -m "feat: control maestro de pruebas WAMA"
git push
```

Vercel realizará el despliegue automáticamente.

## 5. Probar

1. Abrir `https://wamaapp.com/admin/control`.
2. Confirmar que aparece `gabrielsc.19@gmail.com`.
3. Confirmar que las empresas se cargan automáticamente, sin otra contraseña.
4. Elegir una empresa vencida.
5. Presionar **Gestionar prueba**.
6. Probar `+7 días` o una fecha personalizada.
7. Confirmar que la empresa y sus módulos vuelven a estado **Prueba**.
