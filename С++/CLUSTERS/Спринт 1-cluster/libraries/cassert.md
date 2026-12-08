---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 1
---
## assert
Принимает на вход условие, если `true` продолжает выполнение программы, если `false` завершает с выводом ошибки и указанием на строку
```c
#include <cassert>
#include <iostream>

int main() {
    assert(2 * 2 == 4); // OK.
    assert(1);          // OK.
    assert(2 * 2 == 5); // Выведет сообщение и завершит программу.
    
    // Этот код выполняться не будет.
    std::cout << "Hello"s << std::endl;
}
```