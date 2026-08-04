import { NextResponse } from "next/server";

export async function GET() {
  const content = `# Metal Products USA - Products

Metal Products USA engineers and manufactures specialized industrial storage tanks built to exacting UL specifications.

## 1. Above Ground Tanks (ASTs)
Our above ground tanks deliver industrial-strength storage for tough operational environments. 
- **Features:** Corrosion-resistant construction, easy accessibility for routine visual inspections, and robust structural integrity.
- **Applications:** Commercial fueling, chemical storage, and backup generator fuel supplies.

## 2. Underground Tanks (USTs)
Engineered for safe, space-saving subsurface installation.
- **Features:** Advanced structural engineering to withstand soil pressures and prevent environmental contamination. Built to strict regulatory and environmental compliance standards.
- **Applications:** Retail gas stations, municipal fueling depots, and industrial facilities requiring large-volume, hidden storage.

## 3. Oil & Water Separators
Critical environmental protection systems designed to treat wastewater.
- **Features:** Highly efficient multi-stage separation designs that capture oils, greases, and hydrocarbons before water is discharged into public sewers or the environment.
- **Applications:** Car washes, heavy equipment maintenance facilities, parking garages, and industrial manufacturing plants.

## 4. Oilfield Tanks & Resources
Heavy-duty storage solutions tailored for the oil and gas industry.
- **Features:** Extra-rugged construction to handle continuous use, harsh weather, and abrasive contents found in active oilfields.
- **Applications:** Frac water storage, crude oil holding, and remote drilling site support.

All tanks are manufactured at our Suwanee, GA facility using modernized production protocols to ensure rapid delivery and uncompromising quality.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
