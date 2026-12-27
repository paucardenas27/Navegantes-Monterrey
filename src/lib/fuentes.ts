/* Descarga las tipografías. Los nombres --fuente-* se usan en src/app/globals.css */
import { Montserrat, Noto_Sans_KR, Noto_Serif_KR, Patrick_Hand } from "next/font/google";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--fuente-montserrat" });
const patrick = Patrick_Hand({ subsets: ["latin"], weight: "400", variable: "--fuente-patrick" });
const notoSans = Noto_Sans_KR({ preload: false, variable: "--fuente-noto-sans" });
const notoSerif = Noto_Serif_KR({ preload: false, variable: "--fuente-noto-serif" });

export const clasesDeFuentes = [montserrat, patrick, notoSans, notoSerif].map((f) => f.variable).join(" ");
