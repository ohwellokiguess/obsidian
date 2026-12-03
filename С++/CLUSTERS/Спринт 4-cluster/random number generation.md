---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 1
---
## Вихрь Мерсенна
```c
// Создадим генератор.
std::mt19937 gen;

// Нам нужны числа от 1 до 1 000 000.
std::uniform_int_distribution<> dist(1, 1 000 000);

// Создаём вектор для хранения случайных чисел из пяти элементов.
std::vector<int> random_numbers(5);

// И заполним его случайными числами.
for (auto& num : random_numbers) {
    num = dist(gen);
}
```

```c
// Cоздание генератора с определённым сидом
std::mt19937 gen(1);
```

## Аппаратный генератор
```c
// device creation
std::random_device rd;

// device used to generate random seed
std::mt19937 gen(rd());
```