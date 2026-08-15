import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "SkyForge Network | Minecraft Server",
  description: "Join SkyForge Network for Survival, Skyblock, Lifesteal, events, custom features, and an active Minecraft community.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en"><body>{children}</body></html>;
}
