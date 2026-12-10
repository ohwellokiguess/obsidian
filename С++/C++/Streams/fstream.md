---
tags:
parent: "[[CLUSTERS/C++-cluster/streams|streams]]"
generation: 2
---
Для файлового ввода-вывода служат следующие классы, объявленные в заголовочном файле `<fstream>`

- `std::ifstream` (англ. input file stream) — поток для чтения из файла.
- `std::ofstream` (англ. output file stream) — поток для вывода в файл.
- `std::fstream` (англ. file stream) — поток для чтения и записи данных в файл.


### open close
Эти классы связывают объект `потока` с файлом на диске. Чтобы открыть файл и начать с ним работать, используется метод `open`. Он принимает два параметра

- Имя файла.
- Режим открытия файла (опциональный параметр).

Когда работа с файлом завершена, его можно закрыть методом `close`. Этот метод будет вызван автоматически, как только произойдёт выход из области видимости файловой переменной.

#### out
```c
std::string file_name = "file.txt"s;
std::ofstream out;

out.open(file_name);
```
>Важно помнить, что при успешном открытии файла, его содержимое стирается

#### in
```c
std::string file_name = "file.txt"s;
std::ifstream in;

in.open(file_name);
```

Также, можно открывать файл для записи/чтения при инициализации потока
```c
std::fstream fstrm{"file.txt"};
```
#### is_open
Возвращает `true` если файл поток связался с файлом
```c
std::fstream stream;

stream.open("filename.txt");

assert(stream.is_open());
```

#### пример
>Cохраняет строку в файл `filename.txt`, а затем загружает её
```c
#include <cassert>
#include <iostream>
#include <fstream>
#include <string>

int main() {
    using namespace std::literals;

    std::ofstream out;
    // Открываем файл filename.txt для записи и связываем его с потоком out.
    out.open("filename.txt");
    
    // Метод is_open возвращает true, если поток связан с файлом, и false — в случае ошибки.
    if (!out.is_open()) {
        std::cerr << "Failed to open file for writing" << std::endl;
        return 1;
    }
    out << "Hello!\nHow are you?\n";
    // Закрываем файл.
    out.close();

    // Открываем файл для чтения, передав его имя в конструктор.
    std::ifstream in{"filename.txt"};
    
    if (!in.is_open()) {
        std::cerr << "Failed to open file for reading" << std::endl;
        return 1;
    }
    std::string text;
    // Считываем данные из потока построчно в переменную text.
    for (std::string line; std::getline(in, line);) {
        text += line;
        text += '\n';
    }
    std::cout << text;
    // В std::cout будет выведено содержимое файла filename.txt.
}
```


Файловые потоки `буферизируют` данные, которые в них записываются. Это значит, что поток сначала записывает данные в `буфер` в оперативной памяти компьютера, а после заполнения буфера записывает данные на диск. При закрытии потока содержимое буфера записывается в файл. Поэтому в этом примере у потока `out` вызывается метод `close` и лишь потом этот файл открывается для чтения.

>Поток закрывается автоматически при выходе из блока, где объявлена его переменная. Поэтому в большинстве случаев метод `close` вызывать не нужно. Однако иногда поток приходится закрывать заранее — тут метод и пригодится.

Функцию `main` из предыдущей программы можно переписать без вызова `close`. Для этого нужно заключить код вывода в файл filename.txt в блок.
```c
int main() {
    using namespace std::literals;

    {
        std::ofstream out;
        out.open("filename.txt");
    
        if (!out.is_open()) {
            std::cerr << "Failed to open file for writing" << std::endl;
            return 1;
        }
        out << "Hello!\nHow are you?\n";
    } // Поток out будет закрыт при выходе из этого блока.

    std::ifstream in{"filename.txt"};
    if (!in.is_open()) {
        std::cerr << "Failed to open file for reading" << std::endl;
        return 1;
    }
    std::string text;
    for (std::string line; std::getline(in, line);) {
        text += line;
        text += '\n';
    }
    std::cout << text;
}
```