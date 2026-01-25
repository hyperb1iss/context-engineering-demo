import type { ComponentType } from 'react';

import { TitleSlide } from './00-Title';
import { ProblemSlide } from './01-Problem';
import { SolutionSlide } from './02-Solution';
import { WorkflowSlide } from './03-Workflow';
import { BrainstormSlide } from './04-Brainstorm';
import { HandoffSlide } from './05-Handoff';
import { QuestionsSlide } from './06-Questions';
import { SwarmSlide } from './07-Swarm';
import { DeepDivesSlide } from './08-DeepDives';
import { DecisionsSlide } from './09-Decisions';
import { SibylSlide } from './10-Sibyl';
import { ImplementationSlide } from './11-Implementation';
import { ZeroRework } from './12-ZeroRework';
import { ROI } from './13-ROI';
import { Techniques } from './14-Techniques';
import { Meta } from './15-Meta';
import { Takeaways } from './16-Takeaways';
import { QA } from './17-QA';

export const slides: ComponentType[] = [
  TitleSlide, // 00 - Title
  ProblemSlide, // 01 - Problem
  SolutionSlide, // 02 - Solution
  WorkflowSlide, // 03 - Workflow
  BrainstormSlide, // 04 - Phase 1: Brainstorm
  HandoffSlide, // 05 - Phase 2: Handoff
  QuestionsSlide, // 06 - Phase 3: Questions
  SwarmSlide, // 07 - Phase 4: Swarm
  DeepDivesSlide, // 08 - Phase 5: Deep Dives
  DecisionsSlide, // 09 - Phase 6: Decisions
  SibylSlide, // 10 - Phase 7: Sibyl
  ImplementationSlide, // 11 - Phase 8: Implementation
  ZeroRework, // 12 - Zero-Rework
  ROI, // 13 - ROI
  Techniques, // 14 - Techniques
  Meta, // 15 - Meta
  Takeaways, // 16 - Takeaways
  QA, // 17 - Q&A
];
