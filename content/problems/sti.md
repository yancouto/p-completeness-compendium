---
title: "Subtree Isomorphism"
acronym: "STI"
book_id: "B.9.9"
categories: ["Network Flows"]
status: "nc"
tags: []
references: [118, 241, 386, 238]
related_problems:
  - id: bdgi
    relation: see-also
  - id: pme
    relation: see-also
  - id: bm
    relation: reduces-to
---

## Input

Two unrooted trees $T = (V, E)$ and $T' = (V', E')$.

## Problem

Is $T$ isomorphic to a subtree of $T'$?

## Definitions

See [BDGI]({{< relref "./bdgi.md" >}}).


## Status

$\NC$ (Gibbons, Karp, Miller, and Soroker [[1]](#1), Lingas and Karpinski [[2]](#2), Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[3]](#3)).

## Remarks

$\mathsf{RNC}^3$ algorithms for the problem were developed independently in [[1]](#1)[[2]](#2), reducing the problem in $\NC$ to [BM]({{< relref "./bm.md" >}}) (see also [PME]({{< relref "./pme.md" >}})). Combined with the $\NC$ algorithm for bipartite matching [[3]](#3), STI is in $\NC$. Lindell shows that the problem of determining whether two unrooted trees are isomorphic, namely the *Tree Isomorphism Problem*, can be solved in $\mathsf{DLOG}$; therefore, on an EREW-PRAM in $O(\log n)$ time using $n^{O(1)}$ processors [[4]](#4).
