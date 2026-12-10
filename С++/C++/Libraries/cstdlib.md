---
tags:
parent: "[[libraries|libraries]]"
generation: 2
---
### abort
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