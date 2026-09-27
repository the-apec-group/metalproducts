import { NextResponse } from "next/server";

export async function GET() {
  const content = `# About Metal Products USA

Metal Products USA is a premier manufacturer of custom industrial tanks, specializing in Above Ground Tanks, Underground Tanks, and Oil & Water Separators.

## History & Foundation
Metal Products was founded in 1941 as a proprietorship by Georgia Tech alumni C.E. Gammage and Robert Harris. The company initially fabricated ladders and doors for WWII Liberty Ships, playing a vital role in the early war effort. In the 1950s, the business transitioned into a corporation and shifted focus to the petroleum industry, supplying storage tanks to major brands like Standard Oil, Shell, and Texaco.

## Growth & Relocation
In 1978, responding to the booming infrastructure demands of airports, highways, and shopping centers, the company relocated to a larger, rail-served facility in Suwanee, GA. Over the following decades, the Suwanee plant expanded five times to keep pace with demand, integrating advanced underground and aboveground tank technologies.

## Modern Era & Leadership
In May 2023, after over 80 years and three generations of Gammage family ownership, Metal Products was acquired by Ali Husain. Under this new ownership, the facility has undergone extensive modernization—including upgraded overhead cranes and streamlined production protocols—resulting in significantly faster turnaround times and superior manufacturing precision.

## Our Commitment
We are dedicated to providing the highest quality, UL-listed tanks for the fuel, chemical, and environmental sectors. Our 80+ years of operational excellence ensure that every tank we produce meets rigorous safety and structural standards.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
    },
  });
}
