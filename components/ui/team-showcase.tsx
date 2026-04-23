"use client";

import { useState } from "react";
import { FaBehance, FaInstagram, FaLinkedinIn, FaTwitter } from "react-icons/fa";
import { cn } from "@/lib/utils";

export interface TeamMember {
  id: string;
  name: string;
  role: string;
  image: string;
  social?: {
    twitter?: string;
    linkedin?: string;
    instagram?: string;
    behance?: string;
  };
}

export const COACH_SHOWCASE_MEMBERS: TeamMember[] = [
  {
    id: "1",
    name: "Elena Voss",
    role: "Strategy & operations",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    id: "2",
    name: "Marcus Bell",
    role: "Leadership & culture",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80",
    social: { linkedin: "#" },
  },
  {
    id: "3",
    name: "James Ortega",
    role: "Growth & execution",
    image:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80",
    social: { linkedin: "#", twitter: "#" },
  },
  {
    id: "4",
    name: "Priya Nair",
    role: "Mindset & performance",
    image:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80",
    social: { linkedin: "#" },
  },
  {
    id: "5",
    name: "Daniel Frost",
    role: "Founder co-coach",
    image:
      "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&q=80",
    social: { twitter: "#", linkedin: "#" },
  },
  {
    id: "6",
    name: "Sofia Ren",
    role: "Client success",
    image:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&w=400&q=80",
    social: { instagram: "#", linkedin: "#" },
  },
];

export interface TeamShowcaseProps {
  members?: TeamMember[];
  className?: string;
}

/**
 * Two-column team mosaic + linked roster. Photo strip is width-capped on md+ so the
 * text column never gets pushed off-screen (flex + min-w-0).
 */
function TeamShowcase({ members = COACH_SHOWCASE_MEMBERS, className }: TeamShowcaseProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  const col1 = members.filter((_, i) => i % 3 === 0);
  const col2 = members.filter((_, i) => i % 3 === 1);
  const col3 = members.filter((_, i) => i % 3 === 2);

  return (
    <div
      className={cn(
        "mx-auto flex w-full min-w-0 max-w-5xl select-none flex-col items-stretch gap-8 px-4 py-4 font-sans md:flex-row md:items-start md:gap-8 md:px-6 lg:gap-12",
        className,
      )}
    >
      {/* No overflow-x-auto: mosaic is ~513px wide at md; 26rem cap caused scroll. Use min(100%,36rem) so it fits without a scrollbar. */}
      <div className="flex w-full min-w-0 max-w-full shrink-0 gap-2 md:max-w-[min(100%,36rem)] md:shrink md:gap-3 lg:max-w-[min(100%,38rem)]">
        <div className="flex flex-col gap-2 md:gap-3">
          {col1.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="h-[120px] w-[110px] sm:h-[140px] sm:w-[130px] md:h-[165px] md:w-[155px]"
              hoveredId={hoveredId}
              onHover={setHoveredId}
            />
          ))}
        </div>
        <div className="mt-[48px] flex flex-col gap-2 sm:mt-[56px] md:mt-[68px] md:gap-3">
          {col2.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="h-[132px] w-[122px] sm:h-[155px] sm:w-[145px] md:h-[182px] md:w-[172px]"
              hoveredId={hoveredId}
              onHover={setHoveredId}
            />
          ))}
        </div>
        <div className="mt-[22px] flex flex-col gap-2 sm:mt-[26px] md:mt-[32px] md:gap-3">
          {col3.map((member) => (
            <PhotoCard
              key={member.id}
              member={member}
              className="h-[125px] w-[115px] sm:h-[146px] sm:w-[136px] md:h-[172px] md:w-[162px]"
              hoveredId={hoveredId}
              onHover={setHoveredId}
            />
          ))}
        </div>
      </div>

      <div className="flex w-full min-w-0 flex-1 flex-col gap-4 pt-0 sm:grid sm:grid-cols-2 sm:gap-x-4 md:flex md:basis-0 md:flex-col md:gap-5 md:pt-2 [&>*]:min-w-0">
        {members.map((member) => (
          <MemberRow
            key={member.id}
            member={member}
            hoveredId={hoveredId}
            onHover={setHoveredId}
          />
        ))}
      </div>
    </div>
  );
}

function PhotoCard({
  member,
  className,
  hoveredId,
  onHover,
}: {
  member: TeamMember;
  className: string;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === member.id;
  const isDimmed = hoveredId !== null && !isActive;

  return (
    <div
      className={cn(
        "flex-shrink-0 cursor-pointer overflow-hidden rounded-xl transition-opacity duration-500",
        className,
        isDimmed ? "opacity-60" : "opacity-100",
      )}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
    >
      <img
        src={member.image}
        alt={member.name}
        className="h-full w-full object-cover transition-[filter] duration-500"
        style={{
          filter: isActive ? "grayscale(0) brightness(1)" : "grayscale(1) brightness(0.9)",
        }}
        loading="lazy"
        decoding="async"
      />
    </div>
  );
}

function MemberRow({
  member,
  hoveredId,
  onHover,
}: {
  member: TeamMember;
  hoveredId: string | null;
  onHover: (id: string | null) => void;
}) {
  const isActive = hoveredId === member.id;
  const isDimmed = hoveredId !== null && !isActive;
  const hasSocial =
    member.social?.twitter ||
    member.social?.linkedin ||
    member.social?.instagram ||
    member.social?.behance;

  return (
    <div
      className={cn(
        "min-w-0 max-w-full cursor-pointer transition-opacity duration-300",
        isDimmed ? "opacity-50" : "opacity-100",
      )}
      onMouseEnter={() => onHover(member.id)}
      onMouseLeave={() => onHover(null)}
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          className={cn(
            "h-3 w-4 flex-shrink-0 rounded-[5px] transition-all duration-300",
            isActive ? "w-5 bg-olive-600" : "bg-olive-300",
          )}
        />
        <span
          className={cn(
            "min-w-0 break-words text-base font-semibold leading-snug tracking-tight transition-colors duration-300 md:text-[18px]",
            isActive ? "text-olive-900" : "text-olive-800/90",
          )}
        >
          {member.name}
        </span>

        {hasSocial ? (
          <div
            className={cn(
              "ml-0.5 flex items-center gap-1.5 transition-all duration-200",
              isActive
                ? "translate-x-0 opacity-100"
                : "pointer-events-none -translate-x-2 opacity-0",
            )}
          >
            {member.social?.twitter && (
              <a
                href={member.social.twitter}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded p-1 text-olive-500 transition-all duration-150 hover:scale-110 hover:bg-olive-100 hover:text-olive-800"
                title="X / Twitter"
              >
                <FaTwitter className="h-2.5 w-2.5" />
              </a>
            )}
            {member.social?.linkedin && (
              <a
                href={member.social.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded p-1 text-olive-500 transition-all duration-150 hover:scale-110 hover:bg-olive-100 hover:text-olive-800"
                title="LinkedIn"
              >
                <FaLinkedinIn className="h-2.5 w-2.5" />
              </a>
            )}
            {member.social?.instagram && (
              <a
                href={member.social.instagram}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded p-1 text-olive-500 transition-all duration-150 hover:scale-110 hover:bg-olive-100 hover:text-olive-800"
                title="Instagram"
              >
                <FaInstagram className="h-2.5 w-2.5" />
              </a>
            )}
            {member.social?.behance && (
              <a
                href={member.social.behance}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                className="rounded p-1 text-olive-500 transition-all duration-150 hover:scale-110 hover:bg-olive-100 hover:text-olive-800"
                title="Behance"
              >
                <FaBehance className="h-2.5 w-2.5" />
              </a>
            )}
          </div>
        ) : null}
      </div>

      <p className="mt-1.5 max-w-prose pl-[27px] text-[10px] font-medium uppercase leading-tight tracking-[0.18em] text-olive-600 sm:text-xs md:tracking-[0.2em]">
        {member.role}
      </p>
    </div>
  );
}

export { TeamShowcase };
export default TeamShowcase;
