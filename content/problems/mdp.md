---
title: "Maximum Disjoint Paths"
acronym: "MDP"
book_id: "B.9.5"
categories: ["Network Flows"]
status: "open"
tags: ["RNC", "quasi-NC"]
references: [12, 389]
related_problems:
  - id: paths
    relation: variant
  - id: mm
    relation: reduces-to
---

## Input

An undirected graph $G = (V, E)$ and a set of vertices $U \subseteq V$.

## Problem

Find a maximum cardinality set of nontrivial vertex disjoint paths that have their endpoints in $U$.

## Status

Open (Anderson [[1]](#1)).

## Remarks

MDP is first reduced to a bidirectional flow problem that is in turn reduced in $\NC$ to a general matching problem [[1]](#1), see [MM]({{< relref "./mm.md" >}}). Combined with Svensson and Tarnawski's algorithm for general matching [[2]](#2), MDP is in $\mathsf{quasi\text{-}NC}$. See also [PATHS]({{< relref "./paths.md" >}}).
