import type { ComponentType } from 'react';

import { TitleSlide } from './00-Title';
import { ProblemSlide } from './01-Problem';
import { SolutionSlide } from './02-Solution';
import { WhyHavenSlide } from './03-WhyHaven';
import { WorkflowSlide } from './04-Workflow';
import { BrainstormSlide } from './05-Brainstorm';
import { HandoffSlide } from './06-Handoff';
import { QuestionsSlide } from './07-Questions';
import { SwarmSlide } from './08-Swarm';
import { DeepDivesSlide } from './09-DeepDives';
import { DecisionsSlide } from './10-Decisions';
import { SibylSlide } from './11-Sibyl';
import { PayoffSlide } from './12-Payoff';
import { ValidationSlide } from './13-Validation';
import { CrossCheckSlide } from './14-CrossCheck';
import { Techniques } from './15-Techniques';
import { TechniquesAdvanced } from './15b-TechniquesAdvanced';
import { RalphLoop } from './15c-RalphLoop';
import { Meta } from './16-Meta';
import { QA } from './17-QA';

export const slides: ComponentType[] = [
  TitleSlide, // 1 - Title
  ProblemSlide, // 2 - Problem
  SolutionSlide, // 3 - Solution
  WhyHavenSlide, // 4 - Why Haven (origin story)
  WorkflowSlide, // 5 - Workflow overview
  BrainstormSlide, // 6 - Phase 1: Brainstorm
  HandoffSlide, // 7 - Phase 2: Handoff
  QuestionsSlide, // 8 - Phase 3: Questions
  SwarmSlide, // 9 - Phase 4: Swarm
  DeepDivesSlide, // 10 - Phase 5: Deep Dives
  DecisionsSlide, // 11 - Phase 6: Decisions
  SibylSlide, // 12 - Phase 7: Sibyl
  PayoffSlide, // 13 - Phase 8: The Payoff
  Techniques, // 14 - Techniques Part 1
  TechniquesAdvanced, // 15 - Techniques Part 2
  ValidationSlide, // 16 - Visual Validation (Agent Browser)
  CrossCheckSlide, // 17 - Codex Cross-Check
  RalphLoop, // 18 - Ralph Loop (combines both)
  Meta, // 18 - Meta
  QA, // 19 - Q&A
];
