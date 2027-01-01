// Set page language.
// Book: Chapter 1, section 1.2
// Run: node dev.mjs
import "./desk.css";
export const metadata = { title: "Order desk" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
