---
tags:
  - Спринт-6-cluster
parent: "[[CLUSTERS/Спринт 6-cluster|Спринт 6-cluster]]"
generation: 1
---
1. Препоцессор
2. Компиляция
3. Оптимизация
4. Компоновка

### time measurement
Главная задача профилировщика — измерять время выполнения определённых операций. Алгоритм измерения прост:

- запомнить начальный момент (до операции),
- запомнить конечный момент (после операции),
- вычесть из конечного значения времени начальное.

В итоге получится продолжительность операции.

```c
#include <chrono>
#include <iostream>
#include <thread>

using namespace std;

int main() {
    cout << "Ожидание 5s..."s << endl;
    
    const chrono::steady_clock::time_point start_time = chrono::steady_clock::now();

    // операция - ожидание 5 секунд
    this_thread::sleep_for(chrono::seconds(5));
    
    const chrono::steady_clock::time_point end_time = chrono::steady_clock::now();

    const chrono::steady_clock::duration dur = end_time - start_time;
    cout << "Ожидание завершено"s << endl;
}
```

Для измерения временных интервалов идеально подходят `chrono::steady_clock`.
А разность моментов времени — это продолжительность.
`time_point` и `duration` — разные типы данных, поэтому вы не сможете случайно сложить два момента времени вместо того, чтобы вычесть.

#### chrono::duration_cast
```c
#include <chrono>
#include <iostream>
#include <thread>

using namespace std;
using namespace chrono;

int main() {
    cout << "Ожидание 5s..."s << endl;
    const auto start_time = steady_clock::now();

    // операция - ожидание 5 секунд
    this_thread::sleep_for(seconds(5));
    const auto end_time = steady_clock::now();

    const auto dur = end_time - start_time;
    cerr << "Продолжительность сна: "s << duration_cast<milliseconds>(dur).count() << " ms"s << endl;

    cout << "Ожидание завершено"s << endl;
}

// Ожидание 5s...
// Продолжительность сна: 5002 ms
// Ожидание завершено
```

Библиотека `<chrono>` разрешает находить разницу между моментами времени, только если они получены с одних и тех же часов.

- `chrono::seconds` — это часто то же самое, что и `chrono::duration<int64_t>`,
- `chrono::milliseconds` аналогично `chrono::duration<int64_t, chrono::milli>`,
	- `chrono::minutes` аналогично `chrono::duration<int64_t, ratio<60>>`.