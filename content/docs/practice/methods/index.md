---
title: "Programming methods practice bank"
draft: true
---

# Programming methods practice bank

Choose a chapter you have studied and write the C# method for one problem. Each example shows a call and its expected result. If the method changes an object, prints a line, or calls a supplied function, the problem tells you what you should be able to observe afterward.

For an unfamiliar problem you can solve with tools you already know, choose a job from a theater company, print shop, or museum. [Browse the 34 transfer problems](transfer.md)

Browse across chapters by the job a method performs, or choose a technique such as recursion or two pointers. The coverage notes show how the new jobs address gaps in the original bank. [By problem family](by-family.md) · [Five modeling families](by-technique.md#modeling-problems) · [By technique](by-technique.md) · [Coverage and gaps](coverage.md)

| Chapter | Problems | What you will write |
| --- | ---: | --- |
| [0 · Inputs and outputs](chapter-0.md) | 3 | Translate a change in position, a text transformation, and a comparison into return values. |
| [1 · Booleans and decisions](chapter-1.md) | 20 | Decide which conditions matter, which calls should run, when to stop reading, and how a group of flags changes. |
| [2 · Integers and doubles](chapter-2.md) | 31 | Price a tiered bill, find an exact packing, process digits, solve smaller cases recursively, and compute with numeric structs. |
| [3 · Arrays](chapter-3.md) | 46 | Search and summarize sequences, rearrange elements, sort and merge, pass behavior into a traversal, and work with nested arrays. |
| [4 · Classes and linked lists](chapter-4.md) | 34 | Update private state, distinguish objects with equal values, move or share nodes, and write recursive and generic methods. |

## Try one

- **2.12**. Can an order of 20 items be filled with packs of 5 and 8? Taking the largest available pack first leaves 12 items. Find the fewest packs that fill the order exactly. [Pack exactly the order](chapter-2.md#212--pack-exactly-the-order)
- **3.09**. The values `{1, 4, 6, 7, 13}` contribute `7 + 13`. Decide what contributes when the input includes negative numbers, repeated primes, or perfect squares. [Sum the prime numbers](chapter-3.md#309--sum-the-prime-numbers)
- **4.20**. Two routes both end in stops numbered 6 and 8. Do they actually join, or do separate nodes happen to carry the same numbers? Return the first node the routes share. [Find where two routes join](chapter-4.md#420--find-where-two-routes-join)

## Check your method

Before you write, say what the method receives, what it returns, and what it may change. Choose two examples where one small difference changes the answer. For `SumPrimes`, try `{1, 2}` and `{2, 2}`. After your method passes the published examples, try a case of your own that would catch a plausible mistake.
