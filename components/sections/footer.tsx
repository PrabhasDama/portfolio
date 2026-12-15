import { TopLink } from "@/components/navigation/section-link";

export function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} Prabhas Dama</p>
      <TopLink>Back to top</TopLink>
    </footer>
  );
}
