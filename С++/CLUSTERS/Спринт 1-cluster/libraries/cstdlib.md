---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 1
---
## abort
Экстренное завершение программы
```c
#include <cstdlib>

int main() {

	int n = 10;

	if (n == 10) {
		// Исполнение завершится здесь
		std::abort();
	}

}
```