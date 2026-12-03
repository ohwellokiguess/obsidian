---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster|Спринт 1-cluster]]"
generation: 1
---
внутри условия можно объявить переменную, которую можно использовать в этом условии, а также внутри `if` и `else`. Вне оператора `if` и всех зависимых от него `else if` и `else` переменная не будет видна.

```c
if (int x; std::cin >> x) {
    std::cout << "Вы ввели число " << x << std::endl;
} else {
    std::cout << "Ошибка ввода" << std::endl;
}

// Тут переменная x не видна.
```

```c
if (double inv_number = Invert(number, was_error); !was_error) {
	std::cout << inv_number << std::endl; 
} else { 
	std::cout << "Error"s << std::endl;
}
```