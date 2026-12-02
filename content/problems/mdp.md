---
title: "Maximum Disjoint Paths"
acronym: "MDP"
book_id: "B.9.5"
categories: ["Network Flows"]
status: "open"
tags: ["RNC", "quasi-NC"]
references: [12, 13, 389]
related_problems:
  - id: paths
    relation: variant
  - id: mm
    relation: reduces-to
  - id: 0-1-maxflow
    relation: see-also
---

## Input

An undirected graph $G = (V, E)$ and a set of vertices $U \subseteq V$.

## Problem

Find a maximum cardinality set of nontrivial vertex disjoint paths that have their endpoints in $U$.

## Status

Open (Anderson [[1]](#1)).

## Remarks

Anderson shows that MDP is $\LOGSPACE$-reducible to a unit capacity *bidirectional* flow problem, which in turn reduces to finding a complete matching in a non-bipartite graph [[1]](#1)[[2]](#2). The latter reduction is similar to the standard reduction of unit capacity flow to bipartite matching (see [0-1 MaxFlow]({{< relref "./0-1-maxflow.md" >}})), but handling the bidirected arcs requires matching in general graphs, see [MM]({{< relref "./mm.md" >}}). This places MDP in $\mathsf{RNC}$, and, combined with Svensson and Tarnawski's $\mathsf{quasi\text{-}NC}$ algorithm for general matching [[3]](#3), in $\mathsf{quasi\text{-}NC}$. See also [PATHS]({{< relref "./paths.md" >}}).
