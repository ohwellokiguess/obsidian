---
tags:
  - Спринт-4-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 2
---


## dereferencing
```c
// Записать прочитанный элемент в переменную.
std::string first_client_name = *some_iter; 
// Переменной first_client_name будет присвоено значение "Bill".

// Вывести в cout.
std::cout << *some_iter  << std::endl; 
// Вывод: Bill.

// Передать в функцию.
PayRoyalty(*some_iter);
```

## change value by iterator
```c
*some_iter = "Elon";

// Изменили первый элемент. Теперь в векторе "Elon", "Jeff", "Mark".
```

## call to an objects method
```c
std::vector<Student> students = ...;
std::vector<Point> points = ...;

auto student_iter = students.begin();
auto points_iter = points.begin();

std::cout << student_iter->GetAvgScore() << std::endl;
std::cout << points_iter->x << std::endl;
```

## removal of element by iterator
```c
client_names.erase(some_iter);
// Теперь в векторе только "Jeff" и "Mark".
```

## moving through container
```c
std::vector<std::string> client_names = {"Bill", "Jeff", "Mark"};

auto some_iter = client_names.begin();

std::cout << *some_iter << std::endl; 
// Вывод: Bill.

some_iter++; 
std::cout << *some_iter << std::endl; 
// Вывод: Jeff.

++some_iter; 
std::cout << *some_iter << std::endl; 
// Вывод: Mark.

some_iter--; 
std::cout << *some_iter << std::endl; 
// Вывод: Jeff.
```
Postfix and prefix in(de)crements function same for iterators too.

### begin()
```c
std::vector<std::string> client_names = {"Bill", "Jeff", "Mark"};
// Записываем итератор в переменную iter:
std::vector<std::string>::iterator some_iter = client_names.begin();
```
Iterator pointing to the first element of the vector

### end()
Points to a non-existent element after the last one in the vector. Cannot be moved further.
If vec.size() == 0, then vec.begin() == vec.end().

### moving by + and -
```c
std::vector<std::string> numbers {"one", "two", "three"};
auto iter = numbers.begin(); // one;
iter += 2; // three;
iter -= 1; // two;
```

## for with iterator
```c
std::vector<std::string> names = {"Bill", "Jeff", "Mark"};

for (auto iter = names.begin(); iter != names.end(); ++iter) {
    std::cout << *iter << std::endl;
}
```

## std::advance, std::next, std::prev
```c
std::advance(iter, 2); // iter += 2;

auto iter2 = std::next(iter); // iter2 = iter + 1;
auto iter3 = std::prev(iter); // iter3 = iter - 1;
```

## + and -
```c
auto iter = numbers.begin() + 1;
auto iter2 = numbers.begin() + 3;

int distance_p = iter2 - iter;
// Результат: 2.
```
v.end() - v.begin() == v.size()

### std::distance
```c
std::vector<std::string> numbers = {"one", "two", "three", "four", 
                                    "five", "six", "seven"};

int dist1 = std::distance(numbers.begin(), numbers.end()); // 7.
int dist2 = std::distance(numbers.end(), numbers.begin()); // -7.
```