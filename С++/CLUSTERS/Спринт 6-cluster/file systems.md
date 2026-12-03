---
tags:
  - Спринт-6-cluster
parent: "[[CLUSTERS/Спринт 6-cluster|Спринт 6-cluster]]"
generation: 1
---
- `exists` — проверка существования файла или папки. Может принимать статус или путь.
- `copy`, `copy_file` — копирование файлов и папок.
- `current_path` — получение и изменение текущего пути.
- `equivalent` — проверка, что два пути указывают на один объект.
- `file_size` — получение размера файла.
- `remove`, `remove_all` — удаление файлов и папок.
- `resize_file` — изменение размера файлов. Увеличивать размер можно потоком `ofstream`, а уменьшать — этой функцией.

```c
path operator""_p(const char* data, std::size_t sz) {
    return path(data, data + sz);
}
```

```c
path p = "a"_p / "folder"_p / "and"_p / ".."_p / "a"_p / "file.txt"_p;

cout << "Исходный вид: "s << p.string() << endl;
p = filesystem::absolute(p);
cout << "После absolute(): "s << p.string() << endl;
p = filesystem::absolute(p);
cout << "После второго absolute(): "s << p.string() << endl;
```
```c
// Исходный вид: a/folder/and/../a/file.txt
// После absolute(): /tmp/1610305631.7592149/a/folder/and/../a/file.txt
// После второго absolute():
//      /tmp/1610305631.7592149/a/folder/and/../a/file.txt
```

В filesystem есть две функции для создания папок:

- `create_directory`
- `create_directories`

Обе принимают путь и необязательный параметр типа `std::error_code&`, наличие которого запрещает исключения. Отличие первой функции от второй в том, что она может создать только одну папку, а вторая — сразу серию вложенных. Если папка уже существует, функция не сообщает об ошибке, в отличие от реализации аналогичной функции в некоторых других языках.

```c
#include <filesystem>
#include <fstream>
#include <iostream>

using namespace std;
using filesystem::path;

path operator""_p(const char* data, std::size_t sz) {
    return path(data, data + sz);
}

void CreateFile(path p) {
    ofstream file(p);
    if (file) {
        cout << "Файл создан: "s << p.string() << endl;
    } else {
        cout << "Ошибка создания файла: "s << p.string() << endl;
    }
}

int main() {
    error_code err;

    path p = "tmp"_p / "a"_p / "folder"_p;

    CreateFile(p / "file.txt"_p);

    filesystem::create_directory(p, err);
    if (err) {
        cout << "Ошибка создания папки через create_directory: "s << err.message() << endl;
    } else {
        cout << "Успешно создана папка через create_directory: "s << p.string() << endl;
    }

    filesystem::create_directories(p, err);
    if (err) {
        cout << "Ошибка создания папки через create_directories: "s << err.message() << endl;
    } else {
        cout << "Успешно создана папка через create_directories: "s << p.string() << endl;
    }

    CreateFile(p / "file.txt"_p);

    path p2 = p.parent_path() / "folder2"_p;
    filesystem::create_directory(p2, err);
    if (err) {
        cout << "Ошибка создания папки через create_directory: "s << err.message() << endl;
    } else {
        cout << "Успешно создана папка через create_directory: "s << p2.string() << endl;
    }

    CreateFile(p2 / "file.txt"_p);
}
```

Чтобы получить информацию об объекте файловой системы, используйте `filesystem::status`. Эта функция принимает путь и возвращает объект типа `filesystem::file_status`.

```c
void PrintFileOrFolder(filesystem::path p) {
    error_code err;
    auto status = filesystem::status(p, err);
    
    if (err) {
        return;
    }

    if (status.type() == filesystem::file_type::regular) {
        cout << "Путь "s << p.string() << " указывает на файл"s << endl;
    } else if (status.type() == filesystem::file_type::directory) {
        cout << "Путь "s << p.string() << " указывает на папку"s << endl;
    } else {
        cout << "Путь "s << p.string() << " указывает на другой объект"s << endl;
    }
}
```

```c
#include <filesystem>
#include <fstream>
#include <iostream>

using namespace std;
using filesystem::path;

path operator""_p(const char* data, std::size_t sz) {
    return path(data, data + sz);
}

...

int main() {
    path p = "a"_p / "folder"_p;
    filesystem::create_directories(p);
    filesystem::create_directory(p / "subfolder"_p);
    std::ofstream(p / "file.txt"_p) << "File content"s;

    for (const auto& dir_entry: filesystem::directory_iterator(p)) {
        PrintFileOrFolder(dir_entry.path());
    }
}
```