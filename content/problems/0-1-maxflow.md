---
title: "0-1 Maximum Flow"
acronym: "0-1 MaxFlow"
book_id: "B.9.6"
categories: ["Network Flows"]
status: "nc"
tags: []
references: [386, 103, 196, 200]
related_problems:
  - id: maxflow
    relation: variant
  - id: bm
    relation: reduces-to
  - id: mdp
    relation: see-also
---

## Input

A directed graph $G = (V, E)$ with each edge labeled in unary with a capacity $c_i \geq 0$, and two distinguished vertices, source $s$ and sink $t$.

## Problem

Find a maximum flow.

## Status

$\NC$ (Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[1]](#1)).

## Remarks

Both problems were previously known to be in $\mathsf{RNC}$: Feather showed how to find the value of the maximum flow [[2]](#2), and Karp, Upfal, and Wigderson showed how to construct a maximum flow [[3]](#3), using the classical reduction of unit capacity flow to maximum matching in a bipartite graph (an edge of capacity $c$ is replaced by $c$ parallel edges of capacity 1). Combined with the $\NC$ algorithm for bipartite matching [[1]](#1), both problems are in $\NC$; see [BM]({{< relref "./bm.md" >}}). Both are $\P$-complete when capacities are arbitrary, see [MaxFlow]({{< relref "./maxflow.md" >}}). Karpinski and Wagner show that when $G$ is given by its vertex multiplicity graph representation the Unary Network Flow Problem becomes $\P$-complete [[4]](#4).
