"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import examples from "./salesExamples.json";
import "./business-home.css";

const modules = [
  { id: "operations", name: "Operaciones", prompt: "Una solicitud" },
  { id: "expense", name: "Rendición de gastos", prompt: "Un gasto" },
  { id: "sales", name: "Sales Hub", prompt: "Una venta" },
];

function PriceCalculator() {
  const [selected, setSelected] = useState(["operations"]);
  const toggle = (id: string) =>
    setSelected((current) =>
      current.includes(id)
        ? current.filter((item) => item !== id)
        : [...current, id],
    );
  return (
    <div className="pricing" id="precios">
      <div>
        <h4>Precios por módulo</h4>
        <h2>¿Cuánto pagaría tu equipo?</h2>
        <p>
          Elige uno o más módulos para calcular el valor mensual. Cada módulo
          incluye hasta 5 usuarios y 15 días de prueba.
        </p>
        <p className="hint">
          Al registrarte, empieza con un módulo. Podrás activar los demás
          después.
        </p>
      </div>
      <div>
        {modules.map((m) => (
          <label key={m.id}>
            <input
              type="checkbox"
              checked={selected.includes(m.id)}
              onChange={() => toggle(m.id)}
            />
            {m.name}
            <b>USD 10</b>
          </label>
        ))}
        <div className="row total">
          <strong>Total mensual</strong>
          <output aria-live="polite">USD {selected.length * 10}</output>
        </div>
        <Link
          className="btn"
          href={
            selected.length === 1 ? "/trial?module=" + selected[0] : "/trial"
          }
        >
          Probar gratis 15 días →
        </Link>
      </div>
    </div>
  );
}

function Walkthrough({ index }: { index: number }) {
  const [step, setStep] = useState(0);
  const [reason, setReason] = useState("");
  const data = examples[index];
  const stage = step === 5 ? 3 : step === 6 ? 4 : step;
  const finished = stage === 4;
  const view = data.views[step];

  function advance() {
    if (finished) {
      setReason("");
      setStep(0);
    } else setStep(step === 3 && reason ? 5 : step + 1);
  }

  return (
    <>
      <p className="lead">{data.intro}</p>
      <div className="stage">
        <div className="rail">
          <div className="caseid">
            {data.short} / {data.code}
          </div>
          <div className="roles" role="group" aria-label="Etapas del proceso">
            {data.roles.map((role, i) => (
              <button
                key={role}
                aria-pressed={stage === i}
                onClick={() => {
                  if (i < 3) setReason("");
                  setStep(i === 4 && reason ? 6 : i);
                }}
              >
                0{i + 1} &nbsp;{role}
              </button>
            ))}
          </div>
          <small>
            Avanza paso a paso o elige una etapa. En la cuarta puedes decidir
            cómo continuar.
          </small>
        </div>
        <div className="scene">
          <div aria-live="polite">
            <div className="row">
              <h4>
                {data.roles[stage]} · {view.when}
              </h4>
              <b className={finished ? "status done" : "status"}>{view.flag}</b>
            </div>
            <h3>{view.title}</h3>
            <p>{view.body}</p>
            <div className="stats">
              {view.stats.map(([label, value]) => (
                <div key={label}>
                  {label}
                  <b>{value}</b>
                </div>
              ))}
            </div>
            <div className="note">
              <strong>{view.noteTitle}</strong>
              {step === 5 ? reason : view.note}
            </div>
          </div>
          {step === 3 && (
            <div className="task">
              <label htmlFor="decision">Elige cómo continuar</label>
              <select
                id="decision"
                value={reason}
                onChange={(event) => setReason(event.target.value)}
              >
                {data.options.map((option, i) => (
                  <option key={option} value={i ? option : ""}>
                    {option}
                  </option>
                ))}
              </select>
            </div>
          )}
          <div className="row controls">
            <button
              id="prev"
              disabled={!step}
              onClick={() => setStep(step === 5 ? 3 : step - 1)}
            >
              ← Atrás
            </button>
            <button className="btn" onClick={advance}>
              {finished
                ? "Reiniciar recorrido ↺"
                : (step === 3 && reason ? data.action : view.action) + " →"}
            </button>
          </div>
        </div>
      </div>
      <div className="endlinks">
        <Link href={"/modulos/" + modules[index].id + "-hub"}>
          Conocer {modules[index].name} ↗
        </Link>
        <Link className="btn" href={"/trial?module=" + modules[index].id}>
          Probar gratis 15 días →
        </Link>
      </div>
    </>
  );
}

export default function BusinessHome() {
  const [index, setIndex] = useState(0);
  const [phase, setPhase] = useState(0);
  const [run, setRun] = useState(0);
  const current = examples[index];

  function choose(i: number) {
    setIndex(i);
    setPhase(0);
    setRun((n) => n + 1);
  }

  useEffect(() => {
    function openDemo() {
      const i = modules.findIndex(
        (m) => window.location.hash === "#demo-" + m.id,
      );
      if (i >= 0) choose(i);
    }
    openDemo();
    window.addEventListener("hashchange", openDemo);
    return () => window.removeEventListener("hashchange", openDemo);
  }, []);

  return (
    <main className="business-home">
      <div className="dark">
        <section className="hero">
          <div className="intro">
            <div className="tag">Ventas · Gastos · Operaciones</div>
            <h1>
              Toda tu empresa <span>bajo control.</span>
            </h1>
            <p>
              Gestiona solicitudes, aprueba gastos y sigue cada venta en un solo
              lugar. Tu equipo sabe qué hacer, quién está a cargo y qué queda
              pendiente.
            </p>
            <div className="actions">
              <a
                className="btn"
                href="#como-funciona"
                onClick={() => setRun((n) => n + 1)}
              >
                Explorar la demo ↓
              </a>
              <a className="btn ghost" href="#precios">
                Ver precios
              </a>
            </div>
            <small>
              15 días gratis · USD 10 al mes por módulo · Hasta 5 usuarios
            </small>
          </div>
          <div className="demo">
            <div className="demohead">
              <b>Demo rápida</b>
              <span>Datos ficticios</span>
            </div>
            <div className="tabs" role="group" aria-label="Elegir módulo">
              {examples.map((ex, i) => (
                <button
                  key={ex.code}
                  aria-pressed={i === index}
                  onClick={() => choose(i)}
                >
                  {ex.short}
                </button>
              ))}
            </div>
            <div aria-live="polite">
              <div className="row">
                <div className="label">{current.code}</div>
                <div className={phase === 2 ? "status done" : "status"}>
                  {current.quick[phase]}
                </div>
              </div>
              <h3>{current.name}</h3>
              <p className="meta">{current.sub}</p>
              <ol>
                {current.notes.map(([label, note], i) => (
                  <li
                    key={label}
                    data-n={i + 1}
                    className={i <= phase ? "ok" : ""}
                  >
                    <div>
                      <b>
                        {i <= phase
                          ? label
                          : i === 1
                            ? "Siguiente paso"
                            : "Resultado esperado"}
                      </b>
                      <span>{i <= phase ? note : current.expected[i - 1]}</span>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <button className="btn" onClick={() => setPhase((phase + 1) % 3)}>
              {phase === 2
                ? "Reiniciar ejemplo ↺"
                : current.actions[phase] + " →"}
            </button>
            <a
              className="lead-action"
              href="#como-funciona"
              onClick={() => setRun((n) => n + 1)}
            >
              Ver el proceso completo ↓
            </a>
          </div>
        </section>
      </div>
      <section className="tour" id="como-funciona">
        {modules.map((m) => (
          <span key={m.id} className="anchor" id={"demo-" + m.id} />
        ))}
        <h4>Demo interactiva · Datos ficticios</h4>
        <h2>¿Qué quieres gestionar?</h2>
        <div
          className="paths"
          role="group"
          aria-label="Elige el proceso que quieres recorrer"
        >
          {modules.map((m, i) => (
            <button
              key={m.id}
              aria-pressed={index === i}
              onClick={() => choose(i)}
            >
              {m.prompt}
            </button>
          ))}
        </div>
        <Walkthrough key={run} index={index} />
        <div className="suite" id="modulos">
          <h4>Un módulo para cada proceso</h4>
          <h2>Empieza por lo que tu equipo necesita hoy.</h2>
          <div className="features">
            <article>
              <h3>Operaciones</h3>
              <p>
                Asigna solicitudes, define plazos y revisa los casos pendientes.
                Cada responsable registra el trabajo y adjunta sus respaldos.
              </p>
              <details>
                <summary>¿Quién puede cerrar un caso?</summary>
                <p>
                  El equipo registra la solución y la persona autorizada valida
                  el cierre. Si hace falta reabrirlo, queda constancia del
                  motivo y se conserva el historial.
                </p>
              </details>
              <a href="#como-funciona" onClick={() => choose(0)}>
                Ver una solicitud ↑
              </a>
              <Link className="detailLink" href="/modulos/operations-hub">
                Conocer el módulo →
              </Link>
            </article>
            <article>
              <h3>Rendición de gastos</h3>
              <p>
                Reúne comprobantes, motivos y montos en cada rendición. La
                jefatura puede revisar los antecedentes antes de aprobar.
              </p>
              <details>
                <summary>¿Qué puede revisar finanzas?</summary>
                <p>
                  El detalle de cada gasto permite identificar quién solicitó el
                  reembolso, qué documento lo respalda y quién dio la
                  aprobación.
                </p>
              </details>
              <a href="#como-funciona" onClick={() => choose(1)}>
                Ver una rendición ↑
              </a>
              <Link className="detailLink" href="/modulos/expense-hub">
                Conocer el módulo →
              </Link>
            </article>
            <article>
              <h3>Sales Hub</h3>
              <p>
                Organiza clientes y oportunidades. Consulta la última
                conversación, el valor de la propuesta y el próximo paso de cada
                negocio.
              </p>
              <details>
                <summary>¿Qué puede revisar gerencia?</summary>
                <p>
                  La etapa de cada oportunidad permite separar las ventas
                  ganadas de las que siguen en negociación y revisar las
                  actividades pendientes de cada ejecutivo.
                </p>
              </details>
              <a href="#como-funciona" onClick={() => choose(2)}>
                Ver una venta ↑
              </a>
              <Link className="detailLink" href="/modulos/sales-hub">
                Conocer el módulo →
              </Link>
            </article>
          </div>
        </div>
        <PriceCalculator />
        <div className="scope" id="contacto">
          <h4>Soluciones a medida</h4>
          <h2>¿Tu empresa trabaja de otra forma?</h2>
          <p>
            Cuéntanos cómo se organiza tu equipo. Podemos evaluar estos procesos
            y cotizar las adaptaciones por separado.
          </p>
          <details>
            <summary>Portales para clientes y proveedores</summary>
            <p>
              Un cliente consulta el avance de sus solicitudes. Un proveedor
              entrega documentos y revisa las observaciones que debe resolver.
              Cada uno accede a la información que le corresponde.
            </p>
          </details>
          <details>
            <summary>Aprobaciones por monto, área o responsable</summary>
            <p>
              Una jefatura autoriza los gastos habituales. Cuando una solicitud
              supera el monto definido por la empresa, pasa a una segunda
              revisión con todos los respaldos.
            </p>
          </details>
          <details>
            <summary>Control de tareas y cumplimiento</summary>
            <p>
              Los equipos registran sus actividades, adjuntan evidencia y
              explican las desviaciones. Supervisión identifica qué tareas
              requieren una segunda revisión.
            </p>
          </details>
          <details>
            <summary>Facturación, cobros y pagos</summary>
            <p>
              Administración revisa facturas, compromisos de pago y saldos
              pendientes por cliente o proveedor. Cada responsable puede
              priorizar los vencimientos de su área.
            </p>
          </details>
          <details>
            <summary>Informes para gerencia</summary>
            <p>
              Un informe por período resume los tiempos de respuesta, el gasto
              aprobado y las ventas cerradas. El equipo puede revisar los casos
              que explican cada resultado.
            </p>
          </details>
          <a
            className="btn"
            href="mailto:contacto@wamaapp.com?subject=Demo%20WAMA%20para%20mi%20empresa"
          >
            Solicitar demo por correo ↗
          </a>{" "}
          <a className="mail" href="mailto:contacto@wamaapp.com">
            contacto@wamaapp.com
          </a>
        </div>
      </section>
      <footer>
        <span>© {new Date().getFullYear()} WAMA · Warn and Manage</span>
        <a href="mailto:contacto@wamaapp.com">contacto@wamaapp.com</a>
      </footer>
    </main>
  );
}
