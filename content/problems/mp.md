---
title: "Maximal Path"
acronym: "MP"
book_id: "B.9.4"
categories: ["Network Flows"]
status: "nc"
tags: []
references: [5, 386, 13, 16]
related_problems:
  - id: lfmp
    relation: variant
  - id: dfs
    relation: reduces-to
---

## Input

An undirected graph $G = (V, E)$ with a numbering on the vertices in $V$ and a designated vertex $r$.

## Problem

Find a maximal path originating from $r$. 

## Definition

A path is *maximal* if it cannot be extended without encountering a vertex already on the path.

## Status

$\NC$ (Aggarwal and Anderson [[1]](#1), Chatterjee, Ghosh, Gurjar, Raj, and Thierauf [[2]](#2)).

## Remarks

Anderson gave the first $\mathsf{RNC}$ algorithm for computing a maximal path [[3]](#3). Any root-to-leaf path in an undirected [DFS]({{< relref "./dfs.md" >}}) tree rooted at $r$ is a maximal path from $r$; since undirected [DFS]({{< relref "./dfs.md" >}}) $\NC$-reduces to bipartite matching [[1]](#1), the $\NC$ algorithm for bipartite matching [[2]](#2) places MP in $\NC$. Lexicographically First Maximal Path ([LFMP]({{< relref "./lfmp.md" >}})) is $\P$-complete even when restricted to planar graphs with maximum degree three. If the maximum degree of any vertex in $G$ is at most $\Delta$, there is an algorithm that can find a maximal path in $O(\Delta (\log n)^3)$ time using $n^2$ processors [[4]](#4). There is also an $\NC$ algorithm for finding a maximal path in planar graphs [[4]](#4).
