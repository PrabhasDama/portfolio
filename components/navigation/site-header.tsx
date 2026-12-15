import { AutoHideHeader } from "@/components/navigation/auto-hide-header";
import { HomeLink } from "@/components/navigation/home-link";
import { SectionLink } from "@/components/navigation/section-link";
import { profile } from "@/data/profile";

export function SiteHeader() {
  return (
    <AutoHideHeader>
      <div className="site-header-inner">
        <HomeLink className="site-name">{profile.name}</HomeLink>
        <nav aria-label="Main navigation">
          <SectionLink id="work">Work</SectionLink>
          <SectionLink id="writing">Writing</SectionLink>
          <SectionLink id="about">About</SectionLink>
          <a href={`mailto:${profile.links.email}`}>Email</a>
        </nav>
      </div>
    </AutoHideHeader>
  );
}
