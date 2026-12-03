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

### Метод класса
```C++
class SomeClass {
public:
	int GetData() {
		return data_; 
	}
	
private:
	int data_ = 42;
};
```

```c
class Time {
// Делаем методы класса Time публичными.
public:
    // Возвращает количество часов.
    int GetHours() {
        return hours_;
    }

    // Возвращает количество минут.
    int GetMinutes() {
        return minutes_;
    }

    // Возвращает количество секунд.
    int GetSeconds() {
        return seconds_;
    }

    // Устанавливает время. 
    // Возвращаем false в случае некорректного значения.
    bool Set(int hours, int minutes, int seconds) {
        // Проверка корректности. 
        // В условии используем параметры метода.
        if (hours < 0 || hours >= 24 || minutes < 0 ||
            minutes >= 60 || seconds < 0 || seconds >= 60) {
            return false;
        }

        // Внутри метода класса можно обращаться к членам класса по их имени.
        hours_ = hours;
        minutes_ = minutes;
        seconds_ = seconds;
       
        return true;
    }
    
    std::string GetAsString() {
	    // Можно было использовать hours_ вместо GetHours() и так далее,
	    // но если есть метод, почему бы не использовать его.
	    std::string repr = std::to_string(GetHours()) + ":"s
						 + std::to_string(GetMinutes()) + ":"s
						 + std::to_string(GetSeconds());
	    return repr;
	}

private:
    int hours_ = 0;
    int minutes_ = 0;
    int seconds_ = 0;
};
```

В вызове методов внутри и снаружи класса есть различия:

- Снаружи класса нужно указывать объект и точку, чтобы вызвать метод (`t.` в примере).
- При вызове метода A из метода B объект указывать не нужно — метод A будет вызван у того же объекта, что и B (в примере в методе `GetAsString` вызываются методы `GetHours`, `GetMinutes`, `GetSeconds`).

```c
class Time {
public:
    // ...

    bool Set(int hours, int minutes, int seconds) {
        if (hours < 0 || hours >= 24 || minutes < 0
            || minutes >= 60 || seconds < 0 || seconds >= 60) {
            return false;
        }

        // Вызываем приватный метод.
        SetUnchecked(hours, minutes, seconds);
        return true;
    }

    void SetMidnight() {
        SetUnchecked(0, 0, 0);
    }

private:
    // Приватный метод. Устанавливает время, не проверяя аргументы.
    void SetUnchecked(int hours, int minutes, int seconds) {
        seconds_ = (hours * 60 + minutes) * 60 + seconds;
        return ;
    }

private:
    int seconds_ = 0;
};
```

Метод может вызвать другой метод (даже если вызываемый описан ниже). Объявление в этом случае не требуется. Это относится ко всем методам одного класса: они могут свободно использовать друг друга.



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