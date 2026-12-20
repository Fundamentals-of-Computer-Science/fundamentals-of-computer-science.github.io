---
id: "seed-bounded-min"
record: "example"
lesson: "[[Which value survives the scan?]]"
mode: "reference"
concept: "Choosing a seed"
case: "Smallest integer with a defined empty sentinel"
answer: "int.MaxValue"
role: "contrast"
plan: "2.2"
tools: ["numeric-bounds", "comparison"]
problem-kind: 38
---

This is the identity for minimum on int. On empty input it is only a sentinel. The singleton containing that same number shows why it cannot signal absence by itself.
