---
tags:
parent: "[[Cycles|Cycles]]"
generation: 2
---
```c
// Выглядит удивительно, но эта конструкция работает!
// Выводит в поток числа от нуля до четырёх.
for (int i = 0; i < 5; std::cout << i << std::endl, i++) {
}
```

#### getline в условии
```c
for (std::string line; std::getline(in, line);) {
	text += line;
	text += '\n';
}
```

#### Range-based for
```c
std::vector<int> magic_numbers{4, 8, 15, 16, 23, 42};
// Слева от двоеточия тип и имя временной переменной.
// Справа — имя контейнера, доступ к элементам которого нужно получить.
for (int item : magic_numbers) {
    std::cout << item << std::endl;
}
```

```c
std::vector<int> magic_numbers{4, 8, 15, 16, 23, 42};

// Используем амперсанд, чтобы менять значения вектора.
for (int& item : magic_numbers) {
    // Поделим чётные элементы вектора на два.
    if (item % 2 == 0) {
        item /= 2;
    }
}

// Получим такие числа в векторе:
// 2, 4, 15, 8, 23, 21.
```

```c
std::vector v1{1, 2, 3, 4};
// Тип контейнера известен, тип временной переменной не может быть никаким другим.
for (auto item : v1) {
    std::cout << item << std::endl;
}
```