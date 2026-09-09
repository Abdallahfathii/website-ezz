import type { Metadata } from "next";
import AboutClient from "@/components/AboutClient";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Ezz Agency is a full creative & branding agency in Egypt — identity, marketing, print, corporate gifts and premium awards under one roof.",
};

export default function AboutPage() {
  return <AboutClient />;
}
