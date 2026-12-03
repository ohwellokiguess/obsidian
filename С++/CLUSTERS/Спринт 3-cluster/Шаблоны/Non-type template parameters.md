---
tags:
  - Спринт-3-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 3-cluster/Шаблоны|Шаблоны]]"
generation: 2
---
Stuff we use to trick compiler into thinking that we use constant expressions in places that we are not, hehe. Like so
```c
template <size_t Size>
struct Array {
  int data[Size];
};

int main() {
    auto a = Array<5>(); // Ок.
}
```
If we used constructor initialization list to put *Size* in container, compiler would be fuming, because massives size has to be known at the compilation stage