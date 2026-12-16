## What is P-completeness?

**P-complete** problems are the hardest problems in P to parallelize. Just as NP-complete problems are believed to have no efficient sequential algorithms, P-complete problems are believed to have no efficient *parallel* algorithms, and are said to be inherently sequential.

More precisely, a problem is P-complete if:
1. It is in P (solvable in polynomial time)
2. Every other problem in P can be reduced to it using an NC reduction. NC is the class of problems/algorithms which use polylogarithmic time and polynomially many processors.

If *any* P-complete problem can be solved efficiently in parallel (in NC), then *all* problems in P can be solved efficiently in parallel — that is, **P = NC**.

## About This Compendium

This compendium uses the following as a main reference:

> Greenlaw, R., Hoover, H. J., and Ruzzo, W. L. (1995). *Limits to Parallel Computation: P-Completeness Theory*. Oxford University Press.

These references cover foundational results and broad problem catalogs across circuit complexity, graph theory, logic, algebra, and more.

### Contributing

**This is an open-source project!** You can contribute by:
- Adding new P-complete problems
- Improving problem descriptions and remarks
- Fixing errors or adding references

See our [Contributing Guide]({{< relref "/about.md" >}}#contributing) for details.

### Citing This Compendium

If you use this compendium in your work, you can cite the website using the BibTeX entry below (or via [CITATION.cff](https://github.com/yancouto/p-completeness-compendium/blob/main/CITATION.cff) on GitHub). Individual problem pages also provide a **Cite** button in the top right to export BibTeX for that page or its main reference.

```bibtex
@misc{pcompendium,
  author = {Soares Couto, Yan and {P-completeness Compendium Contributors}},
  title  = {{P-completeness Compendium}},
  year   = {2026},
  url    = {https://yancouto.github.io/p-completeness-compendium/}
}
```

## Base P-complete problems

- **[Circuit Value Problem (CVP)]({{< relref "/problems/cvp.md" >}})** — The foundational P-complete problem, analogous to SAT for NP-completeness
- **[Generic Machine Simulation Problem (GMSP)]({{< relref "/problems/gmsp.md" >}})** — The base problem of simulating a Turing machine efficiently in parallel
