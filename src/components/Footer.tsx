import { Mail } from 'lucide-react';
import { FaGithub, FaLinkedinIn } from 'react-icons/fa6';
import { FiArrowUpRight } from 'react-icons/fi';
import { NAV_ITEMS, PERSONAL_INFO, SOCIAL_LINKS } from '../data/portfolio';
import { Logo } from './Logo';

function renderFooterSocial(id: 'github' | 'linkedin' | 'email' | 'recursa') {
  switch (id) {
    case 'github':
      return <FaGithub className="h-4 w-4" />;
    case 'linkedin':
      return <FaLinkedinIn className="h-4 w-4" />;
    case 'email':
      return <Mail className="h-4 w-4" />;
    case 'recursa':
      return (
        <span className="inline-flex items-center font-display text-[11px] font-bold">
          R<FiArrowUpRight className="-mr-0.5 h-3 w-3" />
        </span>
      );
  }
}

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[#1A1A1A]/12 bg-[#EDE8DE] py-12">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
        <div className="flex flex-col items-center justify-between gap-7 text-center md:flex-row md:text-left">
          <div>
            <Logo />
            <p className="mt-2 text-xs text-[#1A1A1A]/60">
              {PERSONAL_INFO.name} &middot; {PERSONAL_INFO.location}
            </p>
          </div>

          <nav aria-label="Footer navigation" className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-xs font-medium text-[#1A1A1A]/70 transition-colors hover:text-[#1A1A1A]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2.5">
            {SOCIAL_LINKS.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.external ? '_blank' : undefined}
                rel={social.external ? 'noopener noreferrer' : undefined}
                aria-label={social.label}
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#1A1A1A]/15 bg-[#F5F2EB] text-[#1A1A1A] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] hover:text-[#F5F2EB]"
              >
                {renderFooterSocial(social.id)}
              </a>
            ))}
          </div>
        </div>

        <div className="mt-8 border-t border-[#1A1A1A]/10 pt-6 text-center text-xs text-[#1A1A1A]/50">
          &copy; {year} {PERSONAL_INFO.name}. Built with React, TypeScript &amp; Tailwind CSS.
        </div>
      </div>
    </footer>
  );
}
