---
title: "Bipartite Matching"
acronym: "BM"
categories: ["Matching", "Network Flows"]
status: "nc"
tags: []
references: [386, 196, 271, 388, 387]
related_problems:
  - id: mm
    relation: variant
  - id: pme
    relation: variant
  - id: 0-1-maxflow
    relation: reduces-from
  - id: dfs
    relation: reduces-from
  - id: sti
    relation: reduces-from
---

## Input

A bipartite graph $G = (U, V, E)$.

## Problem

Find a maximum matching of $G$ (or decide whether $G$ has a perfect matching).

## Definitions

A *matching* is a subset of edges that share no endpoints. A matching is *maximum* if no matching of larger cardinality exists, and *perfect* if every vertex is incident to an edge in the matching.

## Status

$\NC$ (Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[1]](#1)).

## Remarks

Bipartite matching was long open and known only to be in $\mathsf{RNC}$ (Karp, Upfal, and Wigderson [[2]](#2), Mulmuley, Vazirani, and Vazirani [[3]](#3)) and later in $\mathsf{quasi\text{-}NC}$ (Fenner, Gurjar, and Thierauf [[4]](#4)).

Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[1]](#1) showed that both the decision version (in $\NC^2$) and the search version (in $\NC^3$) are in $\NC$, extending the result to weighted bipartite matching with polynomially bounded weights, linear matroid intersection, and noncommutative rank of symbolic matrices. Kopparty and Saraf [[5]](#5) gave a simplified detection criterion with improved parameters.

For general (non-bipartite) graphs, matching remains open; see [MM]({{< relref "./mm.md" >}}) and [PME]({{< relref "./pme.md" >}}).
