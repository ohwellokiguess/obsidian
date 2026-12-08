---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 2
---
## stringstream
- `std::istringstream` — поток чтения из строки.
- `std::ostringstream` — поток для вывода в строку.
- `std::stringstream` — поток, который может использоваться для чтения и записи в строку.

Каждый из этих потоков хранит внутри себя строку. При выводе в них данные записываются в строку, а при вводе считываются из строки. При этом в консоль ничего не выводится.
Получить строку можно, вызвав метод `str`
#### out
```c
#include <cassert>
#include <sstream> // Подключаем строковые потоки.
#include <string>

int main() {
    using namespace std::literals;
    
    std::string name = "Harry"s, surname = "Potter"s;

    // Создаём поток в переменной out и выводим в него данные.
    std::ostringstream out;
    out << name << ' ' << surname;

    // Данные, выведенные в поток, можно получить методом str.
    std::string out_data = out.str();
    
    assert(out_data == "Harry Potter"s);
}
```

#### in
Если же объявлена переменная типа `std::istringstream`, будет создан поток ввода, из которого можно читать данные. Эти данные не упадут с неба — их нужно передать потоку в конструктор.
```c
#include <cassert>
#include <sstream>
#include <string>

int main() {
    using namespace std::literals;

    // Создаём поток, из которого можно прочитать строку "Harry Potter".
    std::istringstream in{"Harry Potter"s};
    
    // Читаем имя и фамилию из созданного потока.
    std::string name, surname;
    in >> name >> surname;

    assert(name == "Harry"s);
    assert(surname == "Potter"s);
}
```

### str()
#### out
Возвращает строку из потока
```c
	std::string name = "Harry"s;
	
    // Создаём поток в переменной out
    std::ostringstream out;
    
    // Выводим в него данные
    out << name;

    // Данные, выведенные в поток, можно получить методом str.
    std::string out_data = out.str();
```
#### in
Обновляет данные в потоке
```c
int main() {

	std::istringstream in{"Harry Potter"s};
	
	// Теперь поток содержит строку "new string in the stream".
	in.str("new string in the stream");
}
```