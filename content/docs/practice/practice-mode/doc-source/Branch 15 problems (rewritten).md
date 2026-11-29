# Branch 15 problems, rewritten with the checklist

## 15.1 Traverse and fold

### 15.1-A CountEven

Add a method CountEven to the LinkedList class. It takes no arguments and returns how many values in the list are even. The original list is left unchanged.

```
[3, 4, 6, 1].CountEven();   // returns 2
[5].CountEven();            // returns 0
[].CountEven();             // returns 0
```

> Instructor note: Hidden test: [2, 2] -> 2.

### 15.1-B Last

Add a method Last to the LinkedList class. It takes no arguments and returns the value in the last node. The original list is left unchanged.

The list must not be empty.

```
[3, 1, 4].Last();   // returns 4
[7].Last();         // returns 7
[].Last();          // throws InvalidOperationException
```

### 15.1-C IndexOf

Add a method IndexOf to the LinkedList class. It takes an integer, target, and returns the position of the first node holding target, counting the head as position 0. If no node holds target, it returns -1. The original list is left unchanged.

```
[4, 8, 15, 8].IndexOf(8);   // returns 1
[4].IndexOf(9);             // returns -1
[].IndexOf(4);              // returns -1
```

> Instructor note: Hidden test: [4, 8].IndexOf(4) -> 0.

## 15.2 Insert

### 15.2-A InsertAfterFirst

Add a method InsertAfterFirst to the LinkedList class. It takes two integers, target and value. It inserts a new node holding value right after the first node holding target, and returns true. If no node holds target, it leaves the list unchanged and returns false.

```
// list is [1, 2, 3]
list.InsertAfterFirst(2, 9);   // returns true
// list is now [1, 2, 9, 3]

// list is [1, 2, 3]
list.InsertAfterFirst(3, 9);   // returns true
// list is now [1, 2, 3, 9]

// list is [1, 2]
list.InsertAfterFirst(5, 9);   // returns false
// list is still [1, 2]

// list is []
list.InsertAfterFirst(1, 9);   // returns false
// list is still []
```

### 15.2-B InsertSorted

Add a method InsertSorted to the LinkedList class. It takes an integer, value, and returns nothing. It inserts a new node holding value so the list stays in ascending order.

You may assume the list is already in ascending order.

```
// list is [1, 3, 5]
list.InsertSorted(4);
// list is now [1, 3, 4, 5]

// list is [1, 3]
list.InsertSorted(0);
// list is now [0, 1, 3]

// list is [1, 3]
list.InsertSorted(9);
// list is now [1, 3, 9]

// list is []
list.InsertSorted(2);
// list is now [2]
```

> Instructor note: Hidden test: [2, 2].InsertSorted(2) -> [2, 2, 2].

### 15.2-C InsertBetweenAll

Add a method InsertBetweenAll to the LinkedList class. It takes an integer, sep, and returns nothing. It inserts a new node holding sep between every pair of neighboring nodes.

```
// list is [1, 2, 3]
list.InsertBetweenAll(0);
// list is now [1, 0, 2, 0, 3]

// list is [5]
list.InsertBetweenAll(0);
// list is still [5]

// list is []
list.InsertBetweenAll(0);
// list is still []
```

## 15.3 Remove

### 15.3-A RemoveLast

Add a method RemoveLast to the LinkedList class. It takes no arguments, removes the last node, and returns that node's value.

The list must not be empty.

```
// list is [1, 2, 3]
list.RemoveLast();   // returns 3
// list is now [1, 2]

// list is [7]
list.RemoveLast();   // returns 7
// list is now []

// list is []
list.RemoveLast();   // throws InvalidOperationException
```

### 15.3-B RemoveFirstOccurrence

Add a method RemoveFirstOccurrence to the LinkedList class. It takes an integer, value, removes the first node holding value, and returns true. If no node holds value, it leaves the list unchanged and returns false.

```
// list is [4, 8, 4]
list.RemoveFirstOccurrence(4);   // returns true
// list is now [8, 4]

// list is [1, 2, 3]
list.RemoveFirstOccurrence(3);   // returns true
// list is now [1, 2]

// list is [1, 2]
list.RemoveFirstOccurrence(9);   // returns false
// list is still [1, 2]

// list is []
list.RemoveFirstOccurrence(4);   // returns false
// list is still []
```

### 15.3-C RemoveAll

Add a method RemoveAll to the LinkedList class. It takes an integer, value, removes every node holding value, and returns how many nodes it removed.

```
// list is [2, 1, 2, 2, 3]
list.RemoveAll(2);   // returns 3
// list is now [1, 3]

// list is [2, 2]
list.RemoveAll(2);   // returns 2
// list is now []

// list is [1]
list.RemoveAll(5);   // returns 0
// list is still [1]
```

## 15.4 Restructure in place

### 15.4-A ReverseInPlace

Add a method ReverseInPlace to the LinkedList class. It takes no arguments, returns nothing, and reverses the order of the nodes.

Restriction: rearrange the existing nodes. Don't create new nodes or change any node's Value.

```
// list is [1, 2, 3]
list.ReverseInPlace();
// list is now [3, 2, 1]

// list is [7]
list.ReverseInPlace();
// list is still [7]

// list is []
list.ReverseInPlace();
// list is still []
```

### 15.4-B SwapFirstTwo

Add a method SwapFirstTwo to the LinkedList class. It takes no arguments, returns nothing, and swaps the first two nodes. A list with fewer than two nodes is unchanged.

Restriction: rearrange the existing nodes. Don't create new nodes or change any node's Value.

```
// list is [1, 2, 3]
list.SwapFirstTwo();
// list is now [2, 1, 3]

// list is [1, 2]
list.SwapFirstTwo();
// list is now [2, 1]

// list is [5]
list.SwapFirstTwo();
// list is still [5]
```

### 15.4-C SplitAfter

Add a method SplitAfter to the LinkedList class. It takes an integer, index, and cuts the list after that position, counting the head as 0. This list keeps positions 0 through index, and the method returns a new LinkedList holding the rest.

You may assume index is a valid position in the list.

Restriction: don't create new nodes. The returned list reuses the nodes after the cut.

```
// list is [1, 2, 3, 4]
LinkedList rest = list.SplitAfter(1);
// list is now [1, 2], and rest is [3, 4]

// list is [1, 2]
rest = list.SplitAfter(1);
// list is still [1, 2], and rest is []

// list is [5]
rest = list.SplitAfter(0);
// list is still [5], and rest is []
```

## 15.5 Classes built on a list

### 15.5-A IntStack

Write a class IntStack with these methods:

- Push takes an integer and returns nothing.

- Pop removes the most recently pushed value and returns it.

- Peek returns the most recently pushed value without removing it.

- IsEmpty returns true if the stack holds no values, and false otherwise.

Pop and Peek must not be called on an empty stack.

```
IntStack s = new IntStack();
s.Push(1);
s.Push(2);
s.Pop();       // returns 2
s.Peek();      // returns 1
s.Pop();       // returns 1
s.IsEmpty();   // returns true
s.Pop();       // throws InvalidOperationException
```

> Instructor note: Hidden test: IsEmpty on a new stack -> true.

### 15.5-B IntQueue

Write a class IntQueue with these methods:

- Enqueue takes an integer and returns nothing.

- Dequeue removes the oldest value and returns it.

- Count returns how many values the queue holds.

Dequeue must not be called on an empty queue.

```
IntQueue q = new IntQueue();
q.Enqueue(1);
q.Enqueue(2);
q.Enqueue(3);
q.Dequeue();   // returns 1
q.Enqueue(4);
q.Dequeue();   // returns 2
q.Count();     // returns 2
q.Dequeue();   // returns 3
q.Dequeue();   // returns 4
q.Dequeue();   // throws InvalidOperationException
```

### 15.5-C BoundedStack

Write a class BoundedStack with these members:

- A constructor that takes an integer, capacity: the most values the stack can hold.

- Push takes an integer and returns nothing. If the stack is full, it first drops the oldest value, the one at the bottom.

- Pop removes the most recently pushed value and returns it.

- IsEmpty returns true if the stack holds no values, and false otherwise.

Pop must not be called on an empty stack.

You may assume capacity is at least 1.

```
BoundedStack s = new BoundedStack(2);
s.Push(1);
s.Push(2);
s.Push(3);
s.Pop();       // returns 3
s.Pop();       // returns 2
s.IsEmpty();   // returns true
s.Pop();       // throws InvalidOperationException
```

## 15.6 Build a new list in order

### 15.6-A Copy

Add a method Copy to the LinkedList class. It takes no arguments and returns a new list holding the same values in the same order. The copy has its own nodes, so changing one list never changes the other.

```
[1, 2, 3].Copy();   // returns [1, 2, 3]
[].Copy();          // returns []

// list is [1, 2, 3]
LinkedList c = list.Copy();
c.Append(4);
// c is now [1, 2, 3, 4], and list is still [1, 2, 3]
```

### 15.6-B Evens

Add a method Evens to the LinkedList class. It takes no arguments and returns a new list holding the even values, in their original order. The original list is left unchanged.

```
[1, 2, 3, 4].Evens();   // returns [2, 4]
[1, 3].Evens();         // returns []
[].Evens();             // returns []
```

> Instructor note: Hidden test: [4, 2] -> [4, 2].

### 15.6-C MergeSorted

Add a method MergeSorted to the LinkedList class. It takes another LinkedList, other, and returns a new list in ascending order holding every value from both lists. Both original lists are left unchanged.

You may assume both lists are in ascending order.

```
[1, 4, 6].MergeSorted([2, 3, 7]);   // returns [1, 2, 3, 4, 6, 7]
[].MergeSorted([1]);                // returns [1]
[2, 2].MergeSorted([2]);            // returns [2, 2, 2]
[].MergeSorted([]);                 // returns []
```

## 15.7 Recursion with a helper

### 15.7-A CountGreaterThan

Add a method CountGreaterThan to the LinkedList class. It takes an integer, k, and returns how many values in the list are greater than k. The original list is left unchanged.

Restriction: use recursion, not a loop. The public method calls a private helper method that takes a node.

```
[5, 12, 3, 8].CountGreaterThan(7);   // returns 2
[5].CountGreaterThan(5);             // returns 0
[].CountGreaterThan(0);              // returns 0
```

### 15.7-B AllPositive

Add a method AllPositive to the LinkedList class. It takes no arguments and returns true if every value is greater than 0, and false otherwise. For an empty list, it returns true. The original list is left unchanged.

Restriction: use recursion, not a loop. The public method calls a private helper method that takes a node.

```
[3, 1, 2].AllPositive();    // returns true
[3, -1, 2].AllPositive();   // returns false
[].AllPositive();           // returns true
```

### 15.7-C ReversedString

Add a method ReversedString to the LinkedList class. It takes no arguments and returns a string of the values from tail to head, separated by single spaces, with no space at either end. For an empty list, it returns an empty string. The original list is left unchanged.

Restriction: use recursion, not a loop. The public method calls a private helper method that takes a node.

```
[1, 2, 3].ReversedString();   // returns "3 2 1"
[7].ReversedString();         // returns "7"
[].ReversedString();          // returns ""
```

## Composites

The leaves each composite combines, which the practice site reads to decide when a composite can appear in a set:

| Problem | Leaves |
| --- | --- |
| L1 LongestEqualRun | 2.6-B over 15.1 |
| L2 IsPalindrome | 15.6 + 6.1 |
| L3 RemoveEveryOther | 15.3 + 4.2 |
| L4 RemoveDuplicatesSorted | 2.5 + 15.3-C |
| L5 MoveMaxToFront | 2.2 + 15.4 |
| L6 KthFromLast | 15.1, twice |

### L1 LongestEqualRun

Add a method LongestEqualRun to the LinkedList class. It takes no arguments and returns the length of the longest run of equal neighboring values. For an empty list, it returns 0. The original list is left unchanged.

```
[4, 4, 1, 1, 1, 4].LongestEqualRun();   // returns 3
[7].LongestEqualRun();                  // returns 1
[].LongestEqualRun();                   // returns 0
```

> Instructor note: the examples match 2.6-B on purpose. Students should recognize the plan and change only the traversal (15.1). Hidden test: [5, 5] -> 2, which ends in a run.

### L2 IsPalindrome

Add a method IsPalindrome to the LinkedList class. It takes no arguments and returns true if the values read the same from head to tail as from tail to head, and false otherwise. The original list is left unchanged.

```
[1, 2, 1].IsPalindrome();   // returns true
[1, 2].IsPalindrome();      // returns false
[1].IsPalindrome();         // returns true
[].IsPalindrome();          // returns true
```

> Instructor note: builds a reversed copy (15.6) and compares the two lists in lockstep (6.1).

### L3 RemoveEveryOther

Add a method RemoveEveryOther to the LinkedList class. It takes no arguments, returns nothing, and removes the nodes at positions 1, 3, 5 and so on, counting the head as position 0.

```
// list is [1, 2, 3, 4, 5]
list.RemoveEveryOther();
// list is now [1, 3, 5]

// list is [1, 2]
list.RemoveEveryOther();
// list is now [1]

// list is [7]
list.RemoveEveryOther();
// list is still [7]

// list is []
list.RemoveEveryOther();
// list is still []
```

> Instructor note: removal (15.3) by position (4.2).

### L4 RemoveDuplicatesSorted

Add a method RemoveDuplicatesSorted to the LinkedList class. It takes no arguments, returns nothing, and removes nodes so each value appears only once.

You may assume the list is in ascending order.

```
// list is [1, 1, 2, 3, 3, 3]
list.RemoveDuplicatesSorted();
// list is now [1, 2, 3]

// list is [4, 4]
list.RemoveDuplicatesSorted();
// list is now [4]

// list is [5]
list.RemoveDuplicatesSorted();
// list is still [5]

// list is []
list.RemoveDuplicatesSorted();
// list is still []
```

> Instructor note: this is 2.5's neighbor comparison merged with 15.3-C's removal.

### L5 MoveMaxToFront

Add a method MoveMaxToFront to the LinkedList class. It takes no arguments and returns nothing. It finds the first node holding the largest value and moves that node to the head.

Restriction: move the node itself. Don't create new nodes or change any node's Value.

```
// list is [3, 9, 2, 9]
list.MoveMaxToFront();
// list is now [9, 3, 2, 9]

// list is [1, 9]
list.MoveMaxToFront();
// list is now [9, 1]

// list is [9, 1]
list.MoveMaxToFront();
// list is still [9, 1]

// list is []
list.MoveMaxToFront();
// list is still []
```

> Instructor note: select-best (2.2) that tracks a predecessor, then a restructure (15.4).

### L6 KthFromLast

Add a method KthFromLast to the LinkedList class. It takes an integer, k, and returns the value k positions from the tail, where k = 0 means the last value. The original list is left unchanged.

The list must have more than k nodes.

```
[1, 2, 3, 4].KthFromLast(1);   // returns 3
[1, 2, 3, 4].KthFromLast(3);   // returns 1
[5].KthFromLast(0);            // returns 5
[1, 2].KthFromLast(2);         // throws ArgumentOutOfRangeException
```

> Instructor note: two passes: count (15.1), then walk to position Count - 1 - k.
