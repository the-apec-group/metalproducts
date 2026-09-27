import { NextResponse } from "next/server";

export async function GET() {
  const content = `# Metal Products USA - Industrial Tank Specifications & Product Catalog

Metal Products USA (legal entity: Metal Products Company) is an American manufacturer of custom industrial storage tanks and environmental wastewater systems based in Suwanee, GA. Operating since 1941, the company is a licensed manufacturer under the Steel Tank Institute (STI/SPFA) and Underwriters Laboratories (UL).

---

## 1. Aboveground Storage Tanks (AST) - Technical Specifications

UL-listed atmospheric storage tanks engineered for flammable and combustible liquids, emergency generator power, aviation, and fleet fueling.

| Model / Specification | Capacity Range | UL Standard | Wall Construction | Fire / Thermal Protection | Primary Applications |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Fireguard®** (STI Licensed) | 250 to 50,000 Gallons | UL 2085 | Double-Wall Steel + Insulated Core | 2-Hour Thermal Protection (2,000°F); Impact & Ballistic Tested | Mission-critical data centers, hospital backup power, fleet fueling, commercial airports |
| **Flameshield®** (STI Licensed) | 250 to 50,000 Gallons | UL 142 | Double-Wall Steel (Tight-wrap or Diked) | 2-Hour Fire-Tested Steel | Fleet fueling, industrial fuel oil, generator sub-base tanks |
| **UL-142 Double-Wall** | 250 to 60,000+ Gallons | UL 142 | Double-Wall Carbon Steel | Atmospheric Standard | Commercial bulk storage, petroleum distribution, chemical storage |
| **UL-142 Single-Wall** | 150 to 50,000+ Gallons | UL 142 | Single-Wall Carbon Steel | Atmospheric Standard | Dedicated diked containment rooms, lube oil facilities |
| **Generator Day Tanks** | 50 to 2,000 Gallons | UL 142 | Single or Double-Wall | Atmospheric Standard | Emergency power generator fuel supply manifolds, pump lift stations |
| **Skid-Mounted AST** | 500 to 20,000 Gallons | UL 142 / UL 2085 | Heavy Channel Iron Skids | Standard or 2-Hour Protected | Agricultural fueling, construction jobsites, remote field operations |

- **Design Standards:** UL 142, UL 2085, NFPA 30, NFPA 30A, NFPA 37, EPA SPCC (40 CFR 112).
- **Compatible Hardware:** Morrison Bros. Co. emergency vents, clock gauges, and drop tubes; OPW containment sumps and overfill valves.
- **URL Reference:** https://www.metalproductsusa.com/above-ground-tanks

---

## 2. Underground Storage Tanks (UST) - Technical Specifications

Subsurface petroleum and chemical storage tanks engineered for maximum structural integrity, secondary containment, and lifelong external corrosion defense.

| Model / Technology | Capacity Range | UL Standard | Corrosion Defense Mechanism | Secondary Containment | Primary Applications |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **STI-P3®** (STI Licensed) | 550 to 50,000+ Gallons | UL 58 & UL 1746 Part 1 | Galvanic sacrificial zinc/magnesium anodes + dielectric urethane coating | Single or Double-Wall Steel | Retail gas stations, municipal fueling depots, fleet terminals |
| **ACT-100® Composite** | 550 to 50,000+ Gallons | UL 1746 Part 2 & UL 58 | 100-mil fiberglass-reinforced plastic (FRP) external laminate | Single or Double-Wall Steel | Highly corrosive soil, high stray-current environments |
| **ACT-100-U® Urethane** | 550 to 50,000+ Gallons | UL 1746 Part 2 & UL 58 | 100-mil thick high-dielectric polyurethane bonded to steel | Single or Double-Wall Steel | Retail fueling stations, alternative fuels (E85, biodiesel, DEF) |
| **Elutron® Jacketed** | 550 to 40,000 Gallons | UL 1746 Part 3 & UL 58 | Non-metallic FRP/Polyurethane outer jacket with standoff mesh | True 360-degree Double-Wall | High-water-table sites, sensitive drinking water protection zones |
| **Standard UL-58 Steel** | 550 to 50,000+ Gallons | UL 58 | Commercial blast + Coal tar epoxy coating | Single or Double-Wall | Process wastewater, field-engineered cathodic protection systems |

- **Design Standards:** UL 58, UL 1746, EPA 40 CFR Part 280, PEI RP100.
- **Warranty:** 30-year limited warranty on STI-P3®, ACT-100®, and Elutron® systems.
- **URL Reference:** https://www.metalproductsusa.com/underground-tanks

---

## 3. Oil & Water Separators (AquaClean® Series)

Gravity-coalescing wastewater filtration systems engineered to separate free hydrocarbons and settleable solids prior to municipal or environmental discharge.

| Model / Series | Flow Rate (GPM) | Hydrocarbon Storage | Effluent Quality | Standards Compliance | Typical Applications |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **AquaClean® Compact** | 10 to 75 GPM | 100 to 500 Gal | < 10 mg/L (10 ppm) Free Oil | UL 142 / UL 58, EPA SPCC | Auto dealerships, quick-lube shops, small wash bays |
| **AquaClean® Standard** | 100 to 500 GPM | 500 to 2,500 Gal | < 10 mg/L (10 ppm) Free Oil | UL 142 / UL 58, API 421 | Truck fleet wash centers, municipal bus facilities, logistics hubs |
| **AquaClean® High-Flow** | 600 to 1,500 GPM | 2,500 to 6,000 Gal | < 5 mg/L (5 ppm) with Polisher | UL 142 / UL 58, API 421 | Intermodal rail terminals, heavy equipment manufacturing |
| **AquaClean® Industrial / Airport** | 1,500 to 3,000+ GPM | 6,000 to 15,000+ Gal | < 5 mg/L (5 ppm) Free Oil | UL 58 / UL 142, EPA SPCC | Airport deicing / apron runoff, military aircraft maintenance |

- **Design Principles:** Stokes' Law gravity separation augmented by oleophilic corrugated coalescing media matrix.
- **Configurations:** Aboveground (UL 142) or Subsurface (UL 58), Single-wall or Double-wall with electronic interstitial monitoring.
- **URL Reference:** https://www.metalproductsusa.com/oil-and-water-separator

---

## 4. Entity & Manufacturing Details
- **Corporate Entity:** Metal Products Company (dba Metal Products USA)
- **Headquarters & Fabrication Plant:** 725 Main Street, Suwanee, GA 30024
- **Phone:** (770) 945-8383
- **Email:** sales@metalproductsusa.com
- **Industry Affiliations:** Petroleum Equipment Institute (PEI) Manufacturer Member, Steel Tank Institute / Steel Plate Fabricators Association (STI/SPFA) Licensed Manufacturer.
- **Network Relationship:** Manufacturing division affiliated with The APEC Group for turnkey petroleum fueling infrastructure and industrial storage solutions.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
