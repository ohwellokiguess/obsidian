---
tags:
  - Спринт-5-cluster
parent: "[[CLUSTERS/Спринт 5-cluster|Спринт 5-cluster]]"
generation: 1
---
### try-catch
```c
try {
    std::string str = "Geronimo";
    str.at(8) = '!'; // Попытаемся изменить символ за пределами строки.
} catch (const std::exception& e) {
    std::cerr << "Ошибка: " << e.what() << std::endl;
}
// Вывод:
// Ошибка: basic_string::at: __n (which is 8) >= this->size() (which is 8)
```
![[Pasted image 20260406185935.png]]

### throw
```c
#include <iostream>
#include <numeric>
#include <stdexcept> // Для std::runtime_error.

class Rational {
public:
    Rational(int numerator, int denominator)
    : numerator_(numerator)
    , denominator_(denominator) {
        if (denominator_ == 0) {
            // Вместо std::abort() генерируем исключение.
            throw std::runtime_error("Деление на ноль!");
    }
    if (denominator_ < 0) {
        numerator_ = -numerator_;
        denominator_ = -denominator_;
    }
    ...
  }    
private:
    int numerator_ = 0;
    int denominator_ = 1;
};

int main() {
    try {
        auto r = Rational(5, 0);
        std::cout << r << std::endl;
    } catch (const std::runtime_error &e) {
        std::cerr << "Ошибка: " << e.what() << std::endl;
    }
    std::cout << "Программа завершается без прерываний." << std::endl;
}
// Вывод:
// Ошибка: Деление на ноль!
// Программа завершается без прерываний.
```

```c
class ParseException {
public: 
    ParseException(std::string message): message_ {message} {}

    std::string GetMessage() const { 
        return message_; 
    }
private:
    std::string message_;
};
```

```c
#include <iostream>
#include <sstream>
#include <vector>

...
std::vector<std::string> VectorFromString(const std::string& input) {
    std::vector<std::string> result;
    std::stringstream ss(input);
    std::string word;
    
    if (input.empty()) {
        throw ParseException("Пустая строка.");
    }
    if ( // Убедимся, что в строке нет лишних символов и пробелов.
        input.front() == ',' || 
        input.back() == ',' || 
        input.find(' ') != std::string::npos
        ) {
            throw ParseException("Неверный формат строки.");
    }
    while (std::getline(ss, word, ',')) {
        if (word.empty()) {
            throw ParseException("Неверный формат строки.");
        }
        result.push_back(word);
    }
    return result;
}
```