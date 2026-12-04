---
tags:
  - Спринт-2-cluster
  - theme
node_size: "2"
parent: "[[CLUSTERS/Спринт 2-cluster|Спринт 2-cluster]]"
generation: 1
---
 [[struct]], [[Constructor]]

### Описание класса
```C++
class Time {
	int hours_ = 0;
	int minutes_ = 0;
	int seconds_ = 0;
};
```

### Уровни доступа к полям

- `public:` — публичный, или открытый, уровень доступа. К публичным членам класса и структуры можно обращаться отовсюду. В структурах этот уровень доступа установлен по умолчанию.
- `private:` — приватный, или закрытый, уровень доступа. К приватным членам класса нельзя обратиться из кода за пределами класса. В классах этот уровень доступа установлен по умолчанию.
- `protected:` — защищённый уровень доступа. 

### Класс внутри файлов
#### .h
```c
// Файл duck.h содержит объявление класса Duck.

// Директива #pragma once защищает заголовочный файл от повторного подключения.

#pragma once

// Подключаем <string>, так как в описании класса Duck используются строки.

#include <string>

class Duck {
public:
    // Просто объявляем метод, но не пишем его тело.
    void SetName(const std::string& name); // Точка с запятой здесь обязательна.
    void Fly(int distance);
private:
    // Поля класса должны быть объявлены как обычно.
    std::string name_;
    int total_flight_distance_ = 0;
};
```

#### .cpp
```c
// Это файл duck.cpp. Он содержит реализацию методов класса Duck.

// Подключаем заголовочный файл с описанием класса Duck, чтобы компилятор знал,
// что Duck — это класс, а также что находится внутри этого класса.

#include "duck.h"

// Подключаем дополнительные заголовочные файлы, необходимые, чтобы скомпилировать
// содержимое методов класса.
// Класс Duck использует std::cout, чтобы выводить сообщения. Подключаем <iostream> здесь.

#include <iostream>

// Это определение метода SetName класса Duck.
void Duck::SetName(const std::string& name) {
    name_ = name;
}

// Это определение метода Fly класса Duck.
void Duck::Fly(int distance) {
    using namespace std::literals;

    flight_distance_ += distance;
    std::cout << name_ << " flies "s << distance << "km. "
                 "Total flight distance is "s
              << flight_distance_ << "km."s << std::endl;
}
```

#### main.cpp
```c
// main.cpp содержит точку входа в программу.

// Подключаем класс Duck к основной программе.

#include "duck.h"

int main() {
    using namespace std::literals;

    Duck duck;
    duck.SetName("Donald"s);
    duck.Fly(10);
}
```

Методы класса в этом смысле отличаются — они автоматически становятся inline-функцией, если вы дали определение внутри класса. Писать слово `inline` для этого не нужно
```c

.h
#pragma once

class TV {
public:
    void TurnOn() {
        is_turned_on_ = true;
    }

    // Этот метод решили определить в .cpp-файле.
    void TurnOff();

private:
    // ...
};
```
### Обращение к полям указателем на текущий объект
```C++
struct Point {
	double x = 0, y = 0;
	
	void Set(double x, double y) {
		this->x = x;
		this->y = y;
	}
};
```

### Вызов static метода без создания объекта
```C++
class TV {
public:
    static bool IsValidChannel(int channel) {
        return channel >= 1 && channel <= 99;
    }
};

int main() {

    std::cout << TV::IsValidChannel(42) 
              << ' '
              << TV::IsValidChannel(100);
}
```

### Константный метод
 Передача константых аргументов в неконстантную функцию приведёт к ошибке.
 Решение - объявить константной саму функцию.
### Возвращение ссылки на текущий объект
```c
return *this;
```