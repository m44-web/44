import Link from "next/link";
import { footerNav } from "@/lib/data/navigation";
import {
  SITE_NAME,
  COMPANY_NAME,
  COMPANY_ADDRESS,
  ANTIQUE_LICENSE,
  SUPPORT_EMAIL,
} from "@/lib/constants";
import { Container } from "@/components/ui/Container";

export function Footer() {
  return (
    <footer className="border-t border-border bg-sub-bg">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <Link href="/" className="text-xl font-bold tracking-wider">
              <span className="text-accent">LIT</span>{" "}
              <span className="text-text-primary">MARKET</span>
            </Link>
            <p className="mt-3 text-sm leading-relaxed text-text-secondary">
              古物商許可をもつ運営だからできる、
              <br />
              個人も法人も使えるリユースマーケット。
            </p>
            <p className="mt-4 rounded-lg border border-border bg-card-bg px-3 py-2 text-xs text-text-secondary">
              {ANTIQUE_LICENSE}
            </p>
          </div>

          {footerNav.map((group) => (
            <div key={group.heading}>
              <h3 className="mb-4 font-semibold text-text-primary">{group.heading}</h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.href + link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-text-secondary transition-colors hover:text-accent"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-border pt-6 text-sm text-text-secondary sm:flex-row sm:items-center sm:justify-between">
          <p>
            {COMPANY_NAME}（{COMPANY_ADDRESS}） /{" "}
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-accent">
              {SUPPORT_EMAIL}
            </a>
          </p>
          <p>
            &copy; {new Date().getFullYear()} {SITE_NAME}. All rights reserved.
          </p>
        </div>
      </Container>
    </footer>
  );
}
