---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/containers|containers]]"
generation: 2
---
### push
```c
std::stack<int> stack{};

stack.push(1);
stack.push(2);
stack.push(3);
// stack = 1, 2, 3
```

### pop
```c
stack.pop();
// stack = 1, 2
```

### top
```c
std::cout << stack.top();
// 2;

stack.top() = 12;
// stack = 1, 12
```