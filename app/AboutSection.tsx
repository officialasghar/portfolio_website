import { Caveat } from "next/font/google";
import AboutSectionClient from "./AboutSectionClient";

const signatureFont = Caveat({
  subsets: ["latin"],
  weight: "500",
  variable: "--font-signature",
});

export default function AboutSection() {
  return <AboutSectionClient signatureFontClass={signatureFont.variable} />;
}
