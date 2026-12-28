import Image from "next/image";
import Link from "next/link";
import { ArrowRight, CircleCheck, ReceiptText } from "lucide-react";
import WamaShell from "../brand/WamaShell";

type ModuleKind = "sales" | "expense" | "operations";

const content = {
  sales: {
    eyebrow: "WAMA Sales Hub",
    title: "Convierte seguimiento en ventas.",
    lead: "Tu equipo trabaja oportunidades, tareas y propuestas desde un solo lugar. Cada negocio conserva su historia y su próximo paso.",
    image: "/wama-sales.webp",
    imageAlt: "Equipo comercial trabajando sobre oportunidades reales",
    imageLabel: "Toda la gestión comercial, en contexto",
    secondary: "Ver demo sin registro",
    promises: [
      [
        "Pipeline compartido",
        "Oportunidades, montos y responsables visibles para todo el equipo.",
      ],
      [
        "Próxima acción clara",
        "Cada negocio conserva tareas, comentarios y fechas importantes.",
      ],
      [
        "Decisiones con datos",
        "Pipeline, cierres y actividad comercial en una misma vista.",
      ],
    ],
    sectionEyebrow: "Del contacto al cierre",
    sectionTitle: "Una venta avanza sin perder su historia.",
    sectionLead:
      "El equipo ve qué ocurrió, quién es responsable y qué debe pasar después.",
    steps: [
      [
        "01",
        "Capturar",
        "Registra empresa, contacto, fuente y valor estimado.",
      ],
      [
        "02",
        "Dar seguimiento",
        "Programa llamadas, reuniones y tareas con responsable.",
      ],
      [
        "03",
        "Preparar propuesta",
        "Mantén documentos y conversaciones junto al negocio.",
      ],
      [
        "04",
        "Cerrar y medir",
        "Registra el resultado y analiza el desempeño comercial.",
      ],
    ],
    outcome: "Tu equipo siempre sabe qué hacer después.",
    outcomeStrong: "Menos oportunidades dormidas.",
    outcomeText:
      "Cada negocio mantiene contexto, responsable y próxima acción para que ninguna venta dependa de la memoria.",
  },
  expense: {
    eyebrow: "WAMA Rendición de gastos",
    title: "Rinde gastos sin perseguir papeles.",
    lead: "Una foto inicia el proceso. WAMA prepara los datos y mantiene la evidencia disponible durante la aprobación y el pago.",
    image: "/wama-expense.webp",
    imageAlt: "Equipo financiero revisando gastos y documentos",
    imageLabel: "La evidencia siempre acompaña al gasto",
    secondary: "Ver demo sin registro",
    promises: [
      [
        "Evidencia protegida",
        "La imagen original permanece disponible durante todo el flujo.",
      ],
      [
        "Aprobación ordenada",
        "Jefatura y Finanzas revisan sin correos ni planillas paralelas.",
      ],
      [
        "Pago trazable",
        "Observaciones, abonos y comprobantes quedan vinculados al gasto.",
      ],
    ],
    sectionEyebrow: "Del documento al pago",
    sectionTitle: "Cada rendición conserva toda la historia.",
    sectionLead:
      "Datos, responsables, observaciones y evidencia permanecen unidos de principio a fin.",
    steps: [
      [
        "01",
        "Capturar",
        "El colaborador fotografía la boleta, factura o comprobante.",
      ],
      [
        "02",
        "Confirmar",
        "WAMA prepara comercio, fecha, folio, categoría y total.",
      ],
      [
        "03",
        "Aprobar",
        "Jefatura revisa, observa o devuelve con la evidencia visible.",
      ],
      [
        "04",
        "Pagar",
        "Tesorería registra abonos, comprobantes y fondos por rendir.",
      ],
    ],
    outcome: "Finanzas controla sin frenar al equipo.",
    outcomeStrong: "Menos papeles, más trazabilidad.",
    outcomeText:
      "Cada rendición mantiene la evidencia y las decisiones necesarias para revisar, aprobar y pagar con confianza.",
  },
  operations: {
    eyebrow: "WAMA Operations Hub",
    title: "Convierte alertas en casos resueltos.",
    lead: "Registra una solicitud, asigna al responsable correcto y sigue cada caso hasta su cierre con evidencia.",
    image: "/wama-operations.webp",
    imageAlt: "Equipo operativo coordinando casos desde terreno",
    imageLabel: "Cada alerta llega a quien debe actuar",
    secondary: "Ver demo sin registro",
    promises: [
      [
        "Reporte desde cualquier lugar",
        "Adjunta documentos, fotos y antecedentes a cada solicitud.",
      ],
      [
        "Responsable visible",
        "Cada caso tiene área, prioridad, plazo y persona a cargo.",
      ],
      [
        "Cierre con evidencia",
        "La solución queda respaldada y disponible para revisión.",
      ],
    ],
    sectionEyebrow: "Del reporte al cierre",
    sectionTitle: "Cada caso avanza con un responsable claro.",
    sectionLead:
      "La operación deja de depender de mensajes sueltos y vuelve visible lo que está pendiente.",
    steps: [
      [
        "01",
        "Reportar",
        "Registra la alerta con categoría, detalle y evidencia fotográfica.",
      ],
      [
        "02",
        "Asignar",
        "Define responsable, equipo, prioridad y plazo de atención.",
      ],
      [
        "03",
        "Resolver",
        "El equipo actualiza el caso y adjunta avances desde terreno.",
      ],
      [
        "04",
        "Cerrar",
        "La solución se valida y permanece disponible en el historial.",
      ],
    ],
    outcome: "La operación completa, visible de principio a fin.",
    outcomeStrong: "Menos mensajes perdidos.",
    outcomeText:
      "Cada alerta conserva responsable, tiempo de respuesta, evidencia y cierre para gestionar con información real.",
  },
} as const;

export default function RefinedModuleLanding({ kind }: { kind: ModuleKind }) {
  const item = content[kind];
  const moduleName =
    kind === "sales"
      ? "Sales Hub"
      : kind === "expense"
        ? "Rendición de gastos"
        : "Operations Hub";
  return (
    <WamaShell>
      <main className="overflow-hidden bg-[#F3F5F6] text-[#0B0C0E]">
        <section className="relative bg-[#0B0C0E] text-white">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_82%_8%,rgba(0,229,214,.15),transparent_34%)]" />
          <div className="relative mx-auto grid min-h-[720px] max-w-7xl gap-12 px-6 py-16 lg:grid-cols-[.9fr_1.1fr] lg:items-center lg:py-24">
            <div className="max-w-xl">
              <p className="text-xs font-black uppercase tracking-[.25em] text-[#00E5D6]">
                {item.eyebrow}
              </p>
              <h1 className="mt-6 text-5xl font-black leading-[.94] tracking-[-.065em] sm:text-6xl lg:text-[4.5rem]">
                {item.title}
              </h1>
              <p className="mt-7 text-lg leading-8 text-[#C4C7CC]">
                {item.lead}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row">
                <Link
                  href={`/trial?module=${kind}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#00E5D6] px-7 py-4 text-sm font-black text-[#0B0C0E] transition hover:-translate-y-0.5 hover:bg-[#2AF0E4]"
                >
                  Probar gratis 15 días <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={`/#demo-${kind}`}
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-4 text-sm font-black text-white transition hover:border-[#00E5D6] hover:text-[#00E5D6]"
                >
                  {item.secondary}
                </a>
              </div>
              <p className="mt-6 text-sm font-bold text-[#AAB0B7]">
                USD 10 al mes · 5 usuarios incluidos
              </p>
            </div>

            <div className="relative min-h-[560px] overflow-hidden rounded-[2rem] border border-white/15 bg-[#111619] shadow-[0_32px_90px_rgba(0,0,0,.48)]">
              <Image
                src={item.image}
                alt={item.imageAlt}
                fill
                priority
                className="object-cover opacity-80"
                sizes="(max-width:1024px) 100vw,55vw"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B0C0E] via-[#0B0C0E]/10 to-transparent" />
              <span className="absolute left-5 top-5 rounded-full border border-[#00E5D6]/35 bg-[#071214]/90 px-4 py-2 text-[10px] font-black uppercase tracking-[.15em] text-[#00E5D6] backdrop-blur">
                {item.imageLabel}
              </span>
              <div className="absolute inset-x-5 bottom-5 overflow-hidden rounded-[1.4rem] border border-white/20 bg-[#0D1417]/95 shadow-2xl backdrop-blur-xl sm:inset-x-7 sm:bottom-7">
                <div className="flex items-center justify-between border-b border-white/10 px-4 py-3 text-[10px] sm:px-5">
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-[#00E5D6] shadow-[0_0_16px_#00E5D6]" />
                    <b className="uppercase tracking-[.14em] text-[#00E5D6]">
                      WAMA · Centro de gestión
                    </b>
                  </div>
                  <span className="font-bold text-[#AAB2B8]">EN LÍNEA</span>
                </div>
                <div className="p-4 sm:p-5">
                  <div className="mb-4 flex items-end justify-between">
                    <div>
                      <p className="text-[10px] font-bold uppercase tracking-[.15em] text-[#869098]">
                        Empresa Demo
                      </p>
                      <h2 className="mt-1 text-lg font-black text-white">
                        {kind === "sales"
                          ? "Pipeline comercial"
                          : kind === "expense"
                            ? "Revisar rendición"
                            : "Centro de operaciones"}
                      </h2>
                    </div>
                    <span className="text-[10px] font-bold text-[#AAB2B8]">
                      Datos ficticios
                    </span>
                  </div>
                  <ModuleDashboard kind={kind} />
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="border-b border-[#D7DDE0] bg-white">
          <div className="mx-auto grid max-w-7xl md:grid-cols-3">
            {item.promises.map(([title, text]) => (
              <article
                key={title}
                className="border-b border-[#D7DDE0] px-7 py-9 md:border-b-0 md:border-r md:last:border-r-0"
              >
                <CircleCheck className="h-6 w-6 text-[#008F87]" />
                <h3 className="mt-4 text-lg font-black">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#58626B]">{text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="bg-[#F3F5F6]">
          <div className="mx-auto max-w-7xl px-6 py-24 lg:py-32">
            <div className="grid gap-8 lg:grid-cols-[1fr_.8fr] lg:items-end">
              <div>
                <p className="text-xs font-black uppercase tracking-[.22em] text-[#008F87]">
                  {item.sectionEyebrow}
                </p>
                <h2 className="mt-5 max-w-4xl text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">
                  {item.sectionTitle}
                </h2>
              </div>
              <p className="max-w-xl text-lg leading-8 text-[#4B555D] lg:pb-2">
                {item.sectionLead}
              </p>
            </div>
            <div className="mt-12 overflow-hidden rounded-[1.7rem] border border-[#C9D1D5] bg-white shadow-[0_18px_50px_rgba(11,12,14,.06)]">
              <div className="grid md:grid-cols-2">
                {item.steps.map(([number, title, text], index) => (
                  <article
                    key={number}
                    className={`min-h-52 p-7 sm:p-9 ${index < 2 ? "border-b border-[#D7DDE0]" : ""} ${index % 2 === 0 ? "md:border-r md:border-[#D7DDE0]" : ""} ${index === 1 ? "md:border-b" : ""}`}
                  >
                    <p className="text-xs font-black uppercase tracking-[.19em] text-[#008F87]">
                      {number} · {title}
                    </p>
                    <h3 className="mt-5 text-2xl font-black text-[#101416]">
                      {title}
                    </h3>
                    <p className="mt-3 max-w-md text-base leading-7 text-[#4B555D]">
                      {text}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className="bg-[#0B0C0E] text-white">
          <div className="mx-auto grid max-w-7xl gap-12 px-6 py-24 lg:grid-cols-[1.15fr_.85fr] lg:items-center lg:py-28">
            <h2 className="text-4xl font-black leading-[1.02] tracking-[-.055em] sm:text-5xl lg:text-6xl">
              {item.outcome}
            </h2>
            <div className="border-l-2 border-[#00E5D6] pl-6">
              <p className="text-xl font-black text-[#00E5D6]">
                {item.outcomeStrong}
              </p>
              <p className="mt-4 text-base leading-7 text-[#C4C7CC]">
                {item.outcomeText}
              </p>
            </div>
          </div>
        </section>
        <section className="bg-[#F3F5F6] px-6 py-20 lg:py-24">
          <div className="mx-auto flex max-w-7xl flex-col gap-10 rounded-[2rem] bg-[#00E5D6] px-8 py-12 text-[#0B0C0E] sm:px-12 lg:flex-row lg:items-center lg:justify-between lg:px-16 lg:py-14">
            <div className="max-w-3xl">
              <h2 className="text-4xl font-black leading-[1] tracking-[-.055em] sm:text-5xl">
                Comienza con lo que necesitas.
              </h2>
              <p className="mt-5 max-w-2xl text-base font-medium leading-7 text-[#0B0C0E]">
                Elige tus módulos, configura tu empresa y prueba WAMA durante 15
                días. Si necesitas un flujo especial, envíanos una solicitud
                desde la misma plataforma.
              </p>
              <p className="mt-4 text-sm font-bold">
                {moduleName} · USD 10 al mes · 5 usuarios incluidos
              </p>
            </div>
            <Link
              href={`/trial?module=${kind}`}
              className="inline-flex min-w-64 shrink-0 items-center justify-center gap-2 rounded-2xl bg-[#0B0C0E] px-8 py-5 text-sm font-black !text-white shadow-lg transition hover:-translate-y-0.5 hover:bg-[#171A1D]"
            >
              Configurar mi empresa <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </section>
      </main>
    </WamaShell>
  );
}

function ModuleDashboard({ kind }: { kind: ModuleKind }) {
  if (kind === "sales")
    return (
      <>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Pipeline activo" value="UF 8.420" />
          <Stat label="Oportunidades" value="32" />
          <Stat label="Win rate" value="38%" />
        </div>
        <div className="mt-3 grid grid-cols-3 gap-2">
          {[
            ["Prospecto", "Grupo Norte", "UF 420"],
            ["Propuesta", "Servicios Andes", "UF 680"],
            ["Negociación", "Comercial Sur", "UF 1.200"],
          ].map(([stage, name, value]) => (
            <div key={stage} className="rounded-xl bg-white p-3 text-[#111619]">
              <p className="text-[8px] font-black uppercase tracking-wider text-[#008F87]">
                {stage}
              </p>
              <p className="mt-3 text-[11px] font-black">{name}</p>
              <p className="mt-1 text-[9px] text-[#58626B]">{value}</p>
            </div>
          ))}
        </div>
      </>
    );
  if (kind === "expense")
    return (
      <>
        <div className="grid grid-cols-3 gap-2">
          <Stat label="Por aprobar" value="$2.840.500" />
          <Stat label="Aprobado" value="$8.620.300" />
          <Stat label="Observado" value="$465.900" />
        </div>
        <div className="mt-3 grid grid-cols-[.75fr_1.25fr] gap-2">
          <div className="flex min-h-32 items-center justify-center rounded-xl border border-dashed border-white/30 bg-white/5 text-center">
            <div>
              <ReceiptText className="mx-auto h-7 w-7 text-[#00E5D6]" />
              <p className="mt-2 text-[10px] font-black">Boleta original</p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2">
            {[
              ["Comercio", "COPEC"],
              ["Fecha", "27/07/2026"],
              ["Categoría", "Combustible"],
              ["Total", "$48.250"],
            ].map(([label, value]) => (
              <div
                key={label}
                className="rounded-lg bg-white p-2 text-[#111619]"
              >
                <p className="text-[7px] font-black uppercase tracking-wider text-[#71808A]">
                  {label}
                </p>
                <p className="mt-1 text-[10px] font-black">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </>
    );
  return (
    <>
      <div className="grid grid-cols-3 gap-2">
        <Stat label="Casos abiertos" value="18" />
        <Stat label="SLA cumplido" value="94%" />
        <Stat label="Resueltos hoy" value="12" />
      </div>
      <div className="mt-3 space-y-2">
        {[
          [
            "Corrección de datos de cliente",
            "Atención al cliente",
            "Fuera de SLA",
          ],
          ["Solicitud de soporte", "Soporte", "En gestión"],
          ["Revisión de una entrega", "Operaciones", "Tomado"],
        ].map(([title, area, status], index) => (
          <div
            key={title}
            className="flex items-center justify-between rounded-xl bg-white px-3 py-2.5 text-[#111619]"
          >
            <div>
              <p className="text-[10px] font-black">{title}</p>
              <p className="mt-1 text-[8px] text-[#66717A]">
                {area} · evidencia adjunta
              </p>
            </div>
            <span
              className={`rounded-full px-2 py-1 text-[8px] font-black ${index === 0 ? "bg-[#FFE5E5] text-[#B42318]" : "bg-[#DDF8F4] text-[#087A73]"}`}
            >
              {status}
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Stat({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-xl border border-white/10 bg-white/[.07] p-3">
      <p className="text-[8px] font-bold uppercase tracking-wide text-[#8E989F]">
        {label}
      </p>
      <p className="mt-2 text-xs font-black text-white sm:text-sm">{value}</p>
    </div>
  );
}
