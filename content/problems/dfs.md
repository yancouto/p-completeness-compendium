---
title: "Directed or Undirected Depth-first Search"
acronym: "DFS"
book_id: "B.9.2"
categories: ["Network Flows"]
status: "nc"
tags: []
references: [5, 6, 386, 334, 85, 86, 135]
related_problems:
  - id: lfdfs
    relation: variant
  - id: bm
    relation: reduces-to
  - id: mp
    relation: reduces-from
---

## Input

A graph $G = (V, E)$ and a vertex $s$.

## Problem

Construct the depth-first search numbering of $G$ starting from vertex $s$.

## Status

$\NC$ (Aggarwal and Anderson [[1]](#1), Aggarwal, Anderson, and Kao [[2]](#2), Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[3]](#3)).

## Remarks

Both the undirected [[1]](#1) and directed [[2]](#2) cases $\NC$-reduce to weighted bipartite matching with polynomially bounded weights, which previously placed DFS in $\mathsf{RNC}$ (subsuming earlier $\mathsf{RNC}$ results for planar graphs, Smith [[4]](#4)). Combined with the $\NC$ algorithm for weighted bipartite matching [[3]](#3), DFS is in $\NC$; see [BM]({{< relref "./bm.md" >}}). For directed acyclic graphs, DFS was already known to be in $\NC$ (de la Torre and Kruskal [[5]](#5)[[6]](#6), Greenlaw [[7]](#7)).
