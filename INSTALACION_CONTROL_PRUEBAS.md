# Instalación — Control maestro de pruebas WAMA

## Resultado

El panel `/admin/control` queda asociado al correo maestro
`gabrielsc.19@gmail.com` y protegido por `WAMA_OWNER_CONTROL_SECRET`.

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

## 2. Configurar la clave en Vercel

Abrir **Vercel → proyecto WAMA → Settings → Environment Variables** y crear o
confirmar:

`WAMA_OWNER_CONTROL_SECRET`

Usar una clave larga y privada. Habilitarla para Production, Preview y
Development. No escribir esa clave dentro del código ni compartirla con
usuarios de empresas clientes.

## 3. Reemplazar archivos

Copiar conservando exactamente estas rutas:

- `app/admin/control/page.tsx`
- `app/api/platform/tenants/route.ts`
- `src/lib/server/moduleAccess.ts`
- `supabase/migrations/202609140001_master_trial_control.sql`

## 4. Validar en el computador

Desde `C:\Users\gabri\wama-app` ejecutar:

```powershell
npm install
npm run build
```

## 5. Publicar

Si el build termina correctamente:

```powershell
git add .
git commit -m "feat: control maestro de pruebas WAMA"
git push
```

Vercel realizará el despliegue automáticamente.

## 6. Probar

1. Abrir `https://wamaapp.com/admin/control`.
2. Confirmar que aparece `gabrielsc.19@gmail.com`.
3. Ingresar la clave configurada en Vercel.
4. Elegir una empresa vencida.
5. Presionar **Gestionar prueba**.
6. Probar `+7 días` o una fecha personalizada.
7. Confirmar que la empresa y sus módulos vuelven a estado **Prueba**.
