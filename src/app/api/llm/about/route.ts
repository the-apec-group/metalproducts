import { NextResponse } from "next/server";

export async function GET() {
  const content = `# About Metal Products USA (Metal Products Company)

Metal Products USA (legal corporate name: Metal Products Company) is an American manufacturer of custom industrial storage tanks and environmental wastewater systems, operating continuously since 1941 from its fabrication headquarters in Suwanee, GA.

---

## Corporate Identity & NAP Verification
- **Legal Entity:** Metal Products Company
- **Trade Name / DBA:** Metal Products USA
- **Headquarters & Production Facility:** 725 Main Street, Suwanee, GA 30024
- **Phone:** (770) 945-8383
- **Email:** sales@metalproductsusa.com
- **Website:** https://www.metalproductsusa.com

---

## History & Foundation
Metal Products was founded in 1941 as a proprietorship by Georgia Tech alumni C.E. Gammage and Robert Harris. The company initially fabricated ladders and doors for WWII Liberty Ships, playing a vital role in the early war effort. In the 1950s, the business transitioned into a corporation and shifted focus to the petroleum industry, supplying bulk storage tanks to major oil brands like Standard Oil, Shell, Sinclair, and Texaco.

## Growth & Relocation
In 1978, responding to the booming infrastructure demands of airports, highways, and shopping centers, the company relocated to a larger, rail-served facility in Suwanee, GA. Over the following decades, the Suwanee plant expanded five times to keep pace with demand, integrating advanced underground and aboveground tank technologies.

## Modern Era, Ownership & Leadership
In May 2023, after over 80 years and three generations of Gammage family ownership, Metal Products was acquired by Ali Husain. Under this leadership, the facility has undergone extensive modernization—including upgraded overhead cranes, precision plasma cutting tables, and modernized quality control protocols—resulting in significantly faster turnaround times and superior manufacturing precision.

## Corporate Network & Affiliations
Metal Products USA operates as the specialized tank manufacturing division within **The APEC Group** (https://www.theapecgroup.com) fueling network alongside sister enterprise **Geo Petroleum** (https://geopetroleum.com). While The APEC Group and Geo Petroleum provide comprehensive petroleum equipment distribution, canopy imaging, turnkey dispenser installation, risk assessments, and environmental compliance testing (including TCEQ and EPA standards), Metal Products USA engineers and fabricates the heavy-duty UL-listed storage tanks, pressure vessels, and wastewater separators that anchor those systems.

## Industry Accreditations & Licenses
- **Steel Tank Institute (STI / SPFA):** Licensed manufacturer of Fireguard® (UL 2085 2-hour protected ASTs), Flameshield® (UL 142 double-wall ASTs), STI-P3® (UL 58 / UL 1746 cathodically protected USTs), and ACT-100® composite USTs.
- **Underwriters Laboratories (UL):** Certified manufacturer under UL 142, UL 2085, UL 58, and UL 1746.
- **Petroleum Equipment Institute (PEI):** Active manufacturer member listed in the official PEI directory.
- **Environmental Compliance:** EPA 40 CFR Part 112 (SPCC), EPA 40 CFR Part 280, NFPA 30/30A/37, and API 421.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
