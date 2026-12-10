---
tags:
parent: "[[CLUSTERS/C++-cluster/streams|streams]]"
generation: 2
---
#### book.h
```c
#include <string>
#include <sstream>
#include <fstream>

// Книга
struct Book {
    std::string title;
    std::string author;
    int publication_year = 0;
};

// Запись и чтение
void WriteBook(std::ostream& out, const Book& book);
Book ReadBook(std::istream& in);

// Сериализация
std::string BookToString(const Book& book);
Book StringToBook(const std::string& str);

// Работа с файлами
void SaveBookToFile(const std::string& file_name, const Book& book);
Book LoadBookFromFile(const std::string& file_name);
```

#### book.cpp
```c
#include "book.h"
  

// Записывает книгу в переданный поток.
void WriteBook(std::ostream& out, const Book& book) {
    out << book.title << std::endl
        << book.author << std::endl
        << book.publication_year << std::endl;
}

  
// Считывает книгу из переданного потока.
Book ReadBook(std::istream& in) {
    Book book{};
    
    std::getline(in, book.title);
    std::getline(in, book.author);
    
    in >> book.publication_year;
    in >> std::ws;

    return book;
}

// Сериализация книги в строку
std::string BookToString(const Book& book) {
    std::ostringstream out;
    WriteBook(out, book);
    return out.str();
}

// Десериализация строки в книгу
Book StringToBook(const std::string& str) {
    std::istringstream in{str};
    return ReadBook(in);
}

// Запись книги в файл
void SaveBookToFile(const std::string& file_name, const Book& book) {
    std::ofstream out{file_name};
    WriteBook(out, book);

}

// Загрузка книги из файла
Book LoadBookFromFile(const std::string& file_name) {
    std::ifstream in{file_name};
    return ReadBook(in);
}
```