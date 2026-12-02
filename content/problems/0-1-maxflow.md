---
title: "0–1 Maximum Flow"
acronym: "0–1 MaxFlow"
book_id: "B.9.6"
categories: ["Network Flows"]
status: "nc"
tags: []
references: [196, 386, 103, 200]
related_problems:
  - id: maxflow
    relation: variant
  - id: bm
    relation: reduces-to
---

## Input

A directed graph $G = (V, E)$ with each edge labeled in unary with a capacity $c_i \geq 0$, and two distinguished vertices, source $s$ and sink $t$.

## Problem

Find a maximum flow.

## Status

$\NC$ (Karp, Upfal, and Wigderson [[1]](#1), Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[2]](#2)).

## Remarks

Previously known to be in $\mathsf{RNC}$, Feather showed how to find the value of the maximum flow [[3]](#3) and Karp, Upfal, and Wigderson showed how to construct a maximum flow by an $\NC$ reduction to bipartite matching [[1]](#1). Combined with the $\NC$ algorithm for bipartite matching [[2]](#2), both problems are in $\NC$, including when capacities are polynomially bounded; see [BM]({{< relref "./bm.md" >}}). Both are $\P$-complete when capacities are arbitrary, see [MaxFlow]({{< relref "./maxflow.md" >}}). Karpinski and Wagner show that when $G$ is given by its vertex multiplicity graph representation the Unary Network Flow Problem becomes $\P$-complete [[4]](#4).
