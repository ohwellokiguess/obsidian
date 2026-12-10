---
tags:
generation: 1
---
	### Функции
Потоки ввода-вывода по своей природе принципиально не подвергаются `копированию`. Это значит, что в функции объекты потоков передаются по `ссылке`, а не по `значению`
```c
// Ошибка! Нельзя копировать поток.
void PrintA(std::ostringstream o) {
    o << "A";
}

// OK. Передаём по ссылке.
void PrintA(std::ostringstream& o) {
    o << "A";
}
```

### Наследование
- Класс `std::istream` содержит операции, общие для всех потоков ввода, а `std::ostream` — операции, общие для всех потоков вывода. Например, операция вывода `<<` может работать с потоком `std::ostream`, а операция ввода `>>` — с потоком ввода `std::istream`.

- Класс `std::istringstream` имеет все методы, которые есть у `std::istream`, и добавляет несколько собственных, например метод `str`. 
- Класс `std::ostringstream` похожим образом расширяет возможности `std::ostream`.

- Класс `std::ifstream` расширяет `std::istream`, а `std::ofstream` — `std::ostream`.

- Класс `std::stringstream` расширяет классы `std::istringstream` и `std::ostringstream`, а класс `std::fstream` — классы `std::ifstream` и `std::ofstream`.

Если функция принимает параметр типа `std::istream&`, то в неё можно передать объект типа `std::ifstream` или `std::istringstream`. Аналогично для `std::ostream`. Это возможно благодаря наследованию
```c
void PrintA(std::ostream& stream) {
    stream << "A";
}

int main() {
    std::ostringstream out;
    // Передаём ostringstream как ссылку на ostream.
    PrintA(out);
    assert(out.str() == "A");
}
```

функция `ReadPoint` принимает ссылку на поток чтения `std::istream`, а функция `WritePoint` — ссылку на поток записи `std::ostream`. Благодаря этому можно этими двумя функциями считывать и записывать в потоки, связанные с консолью, строкой в памяти или файлом на диске.
```c
#include <fstream>
#include <iostream>
#include <sstream>

struct Point {
    int x, y;
};

// Эта функция выводит точку p в некоторый поток out.
// Внимание: функция принимает поток по ссылке.
void WritePoint(std::ostream& out, Point p) {
    out << p.x << ' ' << p.y;
}

// Эта функция считывает точку из некоторого потока in.
// Внимание, функция принимает поток по ссылке.
Point ReadPoint(std::istream& in) {
    Point p;
    in >> p.x >> p.y;
    return p;
}

int main() {
    // Считываем точку с консоли. Объект std::cin имеет тип std::istream.
    Point p = ReadPoint(std::cin);
    
    std::stringstream str_stream;
    // Записываем точку в поток str_stream.
    WritePoint(str_stream, p);
    
    // Считываем ранее записанную точку из потока str_stream.
    Point q = ReadPoint(str_stream);
    
    // Связываем поток вывода с файлом
    std::ofstream file{"point.txt"};
    // Записываем точку в поток, связанный с файлом point.txt.
    WritePoint(file, q);
    
    // Выводим точку в стандартный поток вывода. Объект std::cout имеет тип std::ostream.
    WritePoint(std::cout, q);
}
```

### Сериализация и десериализация
Процесс сохранения состояния объекта в последовательность байтов или символов называется **сериализацией**. Обратный процесс — **десериализацией**.

Описанная ранее функция `WritePoint` сериализует структуру `Point` в виде двух чисел, разделённых пробелом. Например, точку с координатами (10, 35) она запишет в виде строки «10 35». Пробел между координатами позволяет понять, где заканчивается одна координата и начинается другая. 

Функция `ReadPoint` выполняет обратную задачу — десериализует строку «10 35» в координаты (10, 35).

>Функции сериализации и десериализации разрабатываются совместно и используют один и тот же формат данных. Функция десериализации должна понимать данные, которые записала функция сериализации.

#### На примере класса Book
```c
#include <string>
#include <iostream>

struct Book {
    std::string title;
    std::string author;
    int publication_year = 0;
};

void WriteBook(std::ostream& out, const Book& book);
Book ReadBook(std::istream& in);

std::string BookToString(const Book& book);
Book StringToBook(const std::string& str);
```