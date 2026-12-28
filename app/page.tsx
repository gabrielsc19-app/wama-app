import BusinessHome from "../src/components/marketing/BusinessHome";
import WamaShell from "../src/components/brand/WamaShell";

export const metadata = {
  title: "Ventas, gastos y operaciones",
  description:
    "Explora tres demos de WAMA sin registro y calcula el precio para tu equipo.",
};

export default function HomePage() {
  return (
    <WamaShell>
      <BusinessHome />
    </WamaShell>
  );
}
