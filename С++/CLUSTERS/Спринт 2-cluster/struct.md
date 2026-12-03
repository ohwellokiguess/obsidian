---
tags:
  - Спринт-2-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 2-cluster|Спринт 2-cluster]]"
generation: 2
---
[[Класс]]
## Описание структуры
~~~C++
struct Person {
	std::string name;
	std::string surname;
	int birth_year;
};
~~~

## Инициализация структуры
 ```C++
 Person person = {"John Doe"s, 30, Gender::MALE};
 
 person = Person{"John Doe"s, 30, Gender::MALE};
 
 Person person{ "Sarah Connor", 35, Gender::FEMALE };
 
 auto person = Person{ "Lara Croft"s, 21, Gender::FEMALE };
 ```

Если перечислить только часть полей, то остальные примитивные поля будут проинициализированы нулевым значением и его аналогами:

- Для чисел с плавающей запятой `float` и `double` таким значением будет `0.0`.
- Для `bool` — `false`.
- Для перечислимого типа — значение, численно равное нулю. По умолчанию это первое значение из перечислимого типа.
```c
Person person = {"John Doe"s};

Name: John Doe
Age: 0
Gender: Male
```
### Присваивание
```c
Person person;

person = {"John Doe"s, 30, Gender::MALE};

// Ещё один способ:
person = Person{"John Doe"s, 30, Gender::MALE};
```

```c
int main() {
    // Знак = можно не писать.
    Person p1{ "Sarah Connor", 35, Gender::FEMALE };

    // Автоматическое определение типа.
    auto age = 42;      // age имеет тип int и значение 42.
    auto weight = 74.5; // weight имеет тип double и значение 74.5.

    // Автоматическое определение типа работает и со структурами.
    auto p2 = Person{ "Lara Croft"s, 21, Gender::FEMALE };
}
```
#### Назначенная инициализация
```c
int main() {
    Robot robot1 { .energy = 30.0, .speed = 25.7 };

    // Пропускать поля можно.
    // Поле energy получит нулевое значение.
    Robot robot2 { .speed = 10.4 };
}
```