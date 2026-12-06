import { Fraunces, Work_Sans, IBM_Plex_Mono } from "next/font/google";

export const fraunces = Fraunces({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-fraunces" });
export const workSans = Work_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-work-sans" });
export const plexMono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-plex-mono" });

export const fontClasses = `${fraunces.variable} ${workSans.variable} ${plexMono.variable}`;
