"use client";

import { createContext, useContext, useMemo, useState } from "react";
import { PRICING, DEFAULT_MODEL, getModel, type ModelId } from "@/lib/site";

type Ctx = {
  model: ModelId;
  setModel: (v: ModelId) => void;
  cladding: string;
  setCladding: (v: string) => void;
  facade: string;
  setFacade: (v: string) => void;
  bar: string;
  setBar: (v: string) => void;
  bedroom: string;
  setBedroom: (v: string) => void;
  interior: string;
  setInterior: (v: string) => void;
  terrasseM2: number;
  setTerrasseM2: (v: number) => void;
  options: string[];
  toggleOption: (id: string) => void;
  distanceKm: number | null;
  setDistanceKm: (v: number | null) => void;
  // calculs
  optionsTotal: number;
  houseTotal: number;
  basePrice: number;
  delivery: number | null;
  grandTotal: number;
};

const ConfigContext = createContext<Ctx | null>(null);

export function ConfigProvider({ children }: { children: React.ReactNode }) {
  const [model, setModel] = useState<ModelId>(DEFAULT_MODEL);
  const [cladding, setCladding] = useState("anthracite");
  const [facade, setFacade] = useState("fonce");
  const [bar, setBar] = useState("avec");
  const [bedroom, setBedroom] = useState("naturel");
  const [interior, setInterior] = useState("bois");
  const [terrasseM2, setTerrasseM2] = useState(0);
  const [options, setOptions] = useState<string[]>([]);
  const [distanceKm, setDistanceKm] = useState<number | null>(null);

  const toggleOption = (id: string) =>
    setOptions((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id],
    );

  const value = useMemo<Ctx>(() => {
    const basePrice = getModel(model).price;
    const optionsTotal =
      terrasseM2 * PRICING.terrassePerM2 +
      PRICING.options
        .filter((o) => options.includes(o.id))
        .reduce((s, o) => s + o.price, 0);
    const houseTotal = basePrice + optionsTotal;
    const delivery =
      distanceKm != null && distanceKm >= 0
        ? Math.round(PRICING.delivery.grutage + distanceKm * PRICING.delivery.perKm)
        : null;
    const grandTotal = houseTotal + (delivery ?? 0);
    return {
      model, setModel,
      cladding, setCladding, facade, setFacade, bar, setBar,
      bedroom, setBedroom, interior, setInterior,
      terrasseM2, setTerrasseM2, options, toggleOption,
      distanceKm, setDistanceKm,
      optionsTotal, houseTotal, basePrice, delivery, grandTotal,
    };
  }, [model, cladding, facade, bar, bedroom, interior, terrasseM2, options, distanceKm]);

  return <ConfigContext.Provider value={value}>{children}</ConfigContext.Provider>;
}

export function useConfig() {
  const ctx = useContext(ConfigContext);
  if (!ctx) throw new Error("useConfig must be used within ConfigProvider");
  return ctx;
}

export const eur = (n: number) => n.toLocaleString("fr-FR") + " €";
