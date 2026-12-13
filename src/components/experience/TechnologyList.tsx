'use client';

import { type Technology } from '@/config/Experience';
import React, { useState } from 'react';

import Skill from '../common/Skill';

const VISIBLE_COUNT = 8;
// Don't hide just one or two tags behind a toggle; it reads as clutter.
const MIN_HIDDEN = 3;

interface TechnologyListProps {
  technologies: Technology[];
}

export function TechnologyList({ technologies }: TechnologyListProps) {
  const [expanded, setExpanded] = useState(false);
  const hiddenCount = technologies.length - VISIBLE_COUNT;
  const collapsible = hiddenCount >= MIN_HIDDEN;
  const visible =
    expanded || !collapsible
      ? technologies
      : technologies.slice(0, VISIBLE_COUNT);

  return (
    <div className="flex flex-wrap gap-2">
      {visible.map((technology) => (
        <Skill
          key={technology.name}
          name={technology.name}
          href={technology.href}
        >
          {technology.icon}
        </Skill>
      ))}
      {collapsible && (
        <button
          type="button"
          onClick={() => setExpanded((value) => !value)}
          aria-expanded={expanded}
          className="text-secondary self-end rounded-md px-2 py-1 text-sm font-semibold underline-offset-4 hover:underline"
        >
          {expanded ? 'Show less' : `Show ${hiddenCount} more`}
        </button>
      )}
    </div>
  );
}
