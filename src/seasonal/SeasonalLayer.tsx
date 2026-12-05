import { CHRISTMAS_ACTIVE } from "./christmas/config";
import { ChristmasLayer } from "./christmas/ChristmasLayer";
import "./christmas/christmas.css";

/** Monta a camada do tema ativo. Nada é renderizado quando o tema está desligado. */
export function SeasonalLayer() {
  if (!CHRISTMAS_ACTIVE) return null;
  return <ChristmasLayer />;
}
