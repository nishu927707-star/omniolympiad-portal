import logo from "@/assets/omniolympiad-logo.asset.json";

export function Logo({ className = "h-12" }: { className?: string }) {
  return (
    <img
      src={logo.url}
      alt="Omniolympiad — Lead, Excel, Pass It On"
      className={`${className} w-auto object-contain`}
      style={{ mixBlendMode: "multiply" }}
    />
  );
}
