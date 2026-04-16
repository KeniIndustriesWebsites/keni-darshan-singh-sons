export type ProductItem = {
  id: string;
  name: string;
  type: string;
  model: "Traded";
  summary: string;
  output: string;
  image: string;
};

export const products: ProductItem[] = [
  {
    id: "DS-101",
    name: "Electrical Junction Box Housing",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Precision aluminum housing with stable dimensions for routing, safety, and enclosure strength.",
    output: "0.2 to 1.0 kg per piece",
    image: "https://3.imimg.com/data3/CC/FM/MY-6855446/standard-range-enclosures-500x500.jpg",
  },
  {
    id: "DS-102",
    name: "LED Street Light Housing",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Thermally efficient body with fin geometry for improved heat dissipation and outdoor durability.",
    output: "0.8 to 3.5 kg per piece",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/8/QF/BD/FQ/5434929/40-70w-pdc-pressure-die-casting-frame-led-street-light-fixture.png",
  },
  {
    id: "DS-103",
    name: "Door Handle and Lock Body",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Zinc and aluminum die cast hardware components with clean finish and repeat fitment.",
    output: "0.1 to 0.6 kg per piece",
    image: "https://m.media-amazon.com/images/I/617mYLMRPgL._AC_UF1000,1000_QL80_.jpg",
  },
  {
    id: "DS-104",
    name: "Motor End Cover",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Lightweight cast end cover with controlled concentricity for motor and drive assemblies.",
    output: "0.4 to 1.8 kg per piece",
    image: "https://5.imimg.com/data5/SELLER/Default/2022/8/IH/KL/KJ/100277445/aluminium-motor-end-cover-die-casting.jpg",
  },
  {
    id: "DS-105",
    name: "Pump Body / Impeller Casing",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Pressure-tight component casting profile suitable for pump, fluid, and transfer system assemblies.",
    output: "0.7 to 4.0 kg per piece",
    image: "https://3.imimg.com/data3/IN/QV/MY-11987658/pumps-body-casings-and-impellers-500x500.jpeg",
  },
  {
    id: "DS-106",
    name: "Appliance Bracket and Mount",
    type: "Die Cast Components",
    model: "Traded",
    summary:
      "Compact structural bracket manufactured for high-volume supply with stable thread quality.",
    output: "0.05 to 0.4 kg per piece",
    image: "https://topsbest-precision.com/wp-content/uploads/2026/02/1-3.png",
  },
  {
    id: "DS-201",
    name: "Forged Flange Ring",
    type: "Forged Components",
    model: "Traded",
    summary:
      "Close-tolerance forged flange rings supplied for piping, pressure systems, and heavy-duty connections.",
    output: "From 0.5 kg up to 25 kg per piece",
    image: "",
  },
  {
    id: "DS-202",
    name: "Forged Gear Blank",
    type: "Forged Components",
    model: "Traded",
    summary:
      "Forged steel gear blanks supplied for precision machining in automotive and industrial transmissions.",
    output: "Small to large diameter blanks on requirement",
    image: "",
  },
];
