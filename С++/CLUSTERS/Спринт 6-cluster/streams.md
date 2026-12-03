---
tags:
  - Спринт-6-cluster
parent: "[[CLUSTERS/Спринт 6-cluster|Спринт 6-cluster]]"
generation: 1
---
```c
#include <fstream>
#include <string>

using namespace std;

int main() {
    ofstream out_file("ballad.txt"s);
    for (int i = 0; i < 10; ++i) {
        // такой же эффект, как если бы мы написали endl
        out_file << "С любимыми не расставайтесь\n"s << flush;
    }

    throw;
}
```
Для открытия файла ballad.txt используется поток `ofstream` из библиотеки `<fstream>`.

throw - аварийное завершение программы

flush - сброс буфера

Используйте `endl` при отладке или профилировке, если есть риск, что программа упадёт и не успеет выдать нужную информацию. В остальном `endl` и `\n` работают одинаково — ваша задача найти баланс между эффективностью и удобством.

```c
$ sqnums 1 >numbers2.txt <numbers.txt
```
Перенаправление стандартных потоков ввода и вывода в файлы

чтение из `cin` заставляет буфер `cout` и `cerr` опустошаться, как если бы мы добавили `cout.flush()` перед ним.

cin.tie(nullptr); - отвязывание cin от cout

```c
...
if (arg == 3) {
    LOG_DURATION("\\n with tie"s);
    auto tied_before = cin.tie(nullptr);

    int i;
    while (cin >> i) {
        cout << i * i << "\n"s;
    }

    cin.tie(tied_before);
}
...
```
Отвязали, затем привязали