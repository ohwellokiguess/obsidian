---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 1
---
std::lower_bound возвращает итератор на элемент, который соответствует неравенству
**a < b**
```c
std::vector<int> arr = {0, 0, 1, 3, 3, 5, 7};

// Итератор на первый элемент не меньше 2.
const auto it1 = std::lower_bound(arr.begin(), arr.end(), 2);
// it1 указывает на 3 с индексом 3.
// it1 ------------↴
// arr = {0, 0, 1, 3, 3, 5, 7}
```

```c
// Итератор на первый элемент не меньше 5.
const auto it2 = std::lower_bound(arr.begin(), arr.end(), 5);
// В массиве есть 5. it2 указывает на 5 с индексом 5.
// it2 ------------------↴
// arr = {0, 0, 1, 3, 3, 5, 7}
```

```c
std::vector<int> arr = {0, 0, 1, 3, 3, 5, 7};

// Итератор на первый элемент больше 2.
const auto it1 = std::upper_bound(arr.begin(), arr.end(), 2);
// it1 указывает на первую тройку в массиве arr с индексом 3.
// it1 ------------↴
// arr = {0, 0, 1, 3, 3, 5, 7}
```