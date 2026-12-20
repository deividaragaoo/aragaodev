import { ShoppingBag } from "lucide-react";
import { EqBars, Gauge, Layers as LayersViz, NodeGraph, Sparkline } from "@/components/scene/hud";

/** Composição ilustrativa por módulo (sem dados reais). */
export function Viz({ i }: { i: number }) {
  switch (i) {
    case 0:
      return (
        <div className="sv-browser">
          <div className="sv-bar"><i /><i /><i /></div>
          <div className="sv-hero" />
          <div className="sv-cols"><i /><i /><i /></div>
        </div>
      );
    case 1:
      return (
        <div className="sv-split"><NodeGraph /><LayersViz /></div>
      );
    case 2:
      return (
        <div className="sv-phones">
          <div className="sv-phone"><i /><i /><i /><b /></div>
          <div className="sv-phone sv-phone-b"><i /><b /><i /></div>
        </div>
      );
    case 3:
      return (
        <div className="sv-shop">
          <div className="sv-steps"><i data-on /><i data-on /><i /></div>
          <Sparkline />
          <div className="sv-bag"><ShoppingBag strokeWidth={1.4} /></div>
        </div>
      );
    case 4:
      return (
        <div className="sv-flow">
          {[0, 1, 2, 3].map((n) => <span key={n} className="sv-node" />)}
          <span className="sv-wire" />
          <span className="sv-dot" />
        </div>
      );
    case 5:
      return (
        <div className="sv-split"><LayersViz /><Gauge /></div>
      );
    default:
      return (
        <div className="sv-api">
          <span className="sv-box">{"{ }"}</span>
          <span className="sv-link"><i /><i /><i /></span>
          <span className="sv-box">{"</>"}</span>
          <EqBars n={8} className="sv-eq" />
        </div>
      );
  }
}

