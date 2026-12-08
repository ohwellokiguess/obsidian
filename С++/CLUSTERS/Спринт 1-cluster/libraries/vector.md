---
tags:
  - Спринт-1-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 1
---

## Создание
```C++
#include <vector>

//Инициализация объекта типа vector<int>
std::vector vec{var1, var2, var3};

//Добавить элемент в конец вектора
vec.push_back(4);

#Удалить последний элемент вектора
vec.pop_back();
```

```c
// Создаёт вектор из десяти элементов со значением по умолчанию.
// Для целочисленного типа это 0.
std::vector<int> numbers(10);

for(int value : numbers) {
    std::cout << value << " ";
}

std::cout << std::endl;
// Вывод : 0 0 0 0 0 0 0 0 0 0.

```

```c
// Создаёт вектор из десяти элементов со значением 
// "Тик-так" во всех элементах.
std::vector<std::string> numbers(10, "Тик-так");
```

```c
// Компилятор сам поймёт, что vector<int>.
std::vector numbers = {1, 2, 3, 4, 5, 4, 3, 2, 1};

// Надо быть осторожным, это будет vector<const char*>:
std::vector sharikov = {"Аб", "Абыр", "Абырвалг"}; // Не string!
```

```c
std::vector v1{1, 2, 3, 4};

auto v2 = v1;

// Но не получится, если вы не 
// написали, какой контейнер нужен.
auto v3 = {1, 2, 3, 4}; // Выведет тип std::initializer_list<int>.
```
`std::initializer_list` — это примитивный контейнер, который чаще всего используется во вспомогательных целях (например, для инициализации переменных).

## Методы
### push_back
```c
//Add element to an end of the vector
std::vector<T> vec{...};
vec.push_back(elem);
```

### pop_back
```c
//Delete last element of the vector
vec.pop_back();
```

### empty
```c
//Returns true if vector is empty
vec.empty();
```

### size
```c
//Returns quantity of the elements in vector
vec.size();
```

### clear
```c
//Clears vector of elements
vec.clear();
```

### back front
```c
//Returns first element
vec.back();

//Last
vec.front();
```

### at
```c
//Return element at index num.
//If not exists , returns error (exeption).
vec.at(num);
```

