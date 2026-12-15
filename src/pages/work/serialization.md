---
layout: ../../layouts/CaseStudy.astro
title: Serialization and asset pipeline for a custom C++ engine
description: How I owned the serialization system and asset pipelines behind Dr. Silverball, a two-semester pinball game built by a team of 7 on its own C++ engine.
eyebrow: Case study · Dr. Silverball (DigiPen GAM 200/250)
role: Gameplay programmer, serialization owner, team producer
team: 7 developers
when: Sep 2024 – Apr 2025
stack: [C++, Custom engine, Serialization, Asset pipeline]
note: Team project. This page covers only my part. DigiPen owns the code, so the source isn't public.
credits: Built with the Dr. Silverball team at DigiPen.
---

<p class="lead">Over two semesters, seven of us built a pinball-style arcade game on an engine we wrote ourselves. I owned the system that saves and loads the game's data, and the pipelines that get levels, props and gameplay values from files into the running game.</p>

<!-- SCREENSHOT: a level loading in game, or a data file next to the result in the editor -->

## Problem and constraints

A custom engine starts with nothing: no editor format, no save system, no loader. Every other system on the team needed a dependable way to describe its objects in data so that levels could change without recompiling.

- Levels, props and gameplay tuning all had to come from data files.
- The format had to stay stable across two semesters of changes.

## Approach

<ul class="flow" aria-label="Data flow">
  <li>Level, prop and gameplay files</li><li class="arrow" aria-hidden="true">→</li>
  <li class="key">Serialization system</li><li class="arrow" aria-hidden="true">→</li>
  <li>Engine objects</li><li class="arrow" aria-hidden="true">→</li>
  <li>Running game</li>
</ul>

- **One path in and out.** Every saved object goes through the same serialization system, so loading a level and saving it use the same rules.
- **Asset pipelines.** Level, prop and gameplay data move from files into the build through pipelines I maintained for the team.
- **Producer role.** I was also the team's producer for both semesters.

## Result

The team built the game's levels, props and gameplay tuning on this system across both semesters.

## What I'd do next

- Version every file format so old data upgrades automatically.
- Add round-trip tests (save, load, compare) for every object type.
