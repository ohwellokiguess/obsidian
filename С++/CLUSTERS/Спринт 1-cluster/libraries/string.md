---
tags:
  - Спринт-1-cluster
parent: "[[CLUSTERS/Спринт 1-cluster/libraries|libraries]]"
generation: 1
---
```c
std::string str = "helo";

std::stoi(var); - string to int
std::stod(var); - string to double
std::stof(var); - string to float
```
```
using namespace std::literals; - необходимо для использования ""s

std::cout << "alex"; - литерал класса const char *
std::cout << "alex"s; - литерал класса string
```

При сравнении строк на неравенство операциями `>`, `<`, `<=`, `>=` проверки выполняются посимвольно: сначала сравним первые символы двух строк. Если первые символы равны, то сравним вторые. И так далее до первого расходящегося символа или пока одна строка не закончится. Сравнение символов выполняется в соответствии с номером в ASCII-таблице. Английские буквы в таблице ASCII идут по алфавиту, большие буквы идут перед маленькими

- `"professor"s < "programming"s`, потому что `'f' < 'g'`.
- `"Python"s < "c++"s`, потому что любая заглавная буква идёт до строчной.
- `"Develop"s < "Developing"s`, потому что при сравнении в слове `Develop` раньше закончатся буквы.

Важно сравнивать именно значения типа `std::string` — сравнение литералов без `s` может дать непредсказуемый результат.

### find()
Для поиска символа в строке используют метод строки `find`, который в качестве параметра принимает искомый символ `what` типа `char` и возвращает индекс первого вхождения этого символа в строке. Результат этого метода — число типа `std::size_t`. Если символ не найден, то возвращается специальная константа `std::string::npos`. `npos` больше любой корректной позиции в строке
```c
std::string abcd = "Everything will be found!";

// Выведет текст: '!' index 24
std::size_t index = abcd.find('!');
// Для краткости используем хитрую тернарную операцию.
(index == std::string::npos
    ? (std::cout << "'!' not found")
    : (std::cout << "'!' index " << index)) << std::endl;

// Выведет текст: 'W' not found
index = abcd.find('W');
// Тернарный оператор
(index == std::string::npos
    ? (std::cout << "'W' not found")
    : (std::cout << "'W' index " << index)) << std::endl;
```

существует другой вариант этого метода — `find(what, from)`, — который может принимать второй параметр `from` типа `size_t` — индекс в строке, с которого нужно начать поиск символа `char what`.
```c
std::string abcd = "Everything will be found!";

// Найдём букву e, затем следующую e и поищем ещё e.
// К позиции предыдущей e прибавляем 1, чтобы искать 
// со следующего символа после неё.
// Иначе будем находить одну и ту же e.
std::size_t index1 = abcd.find('e');
std::size_t index2 = abcd.find('e', index1 + 1);
std::size_t index3 = abcd.find('e', index2 + 1);

// Сохраним npos для краткости.
std::size_t npos = std::string::npos;

// Получим текст 2:17:not found.
// 2 и 17 - позиции буквы e в строке.
// Используем std::to_string, чтобы в тернарной операции
// получить одинаковые типы.
std::cout << (index1==npos ? "not found" : std::to_string(index1)) << ":"
          << (index2==npos ? "not found" : std::to_string(index2)) << ":"
          << (index3==npos ? "not found" : std::to_string(index3)) << std::endl;
```
Есть метод `rfind`, он действует аналогично, но ищет справа налево.

#### find_first_of()
```c
std::string phrase = "Fuzzy Wuzzy was a bear. Fuzzy Wuzzy had no hair. "
                     "Fuzzy Wuzzy wasn't very fuzzy, was he?";

// Упростим код таким образом.
std::size_t first = phrase.find_first_of(",.?!");

// Получим тот же результат.
std::cout << "Первый знак пунктуации «" << phrase[first] << "» "
             "на позиции " << first << std::endl;
```
find_last_of()
find_first_not_of()
find_last_not_of()

### substr()
```c
std::string my_string = "She sells seashells by the seashore.";

// Выбираем подстроку длиной 8 символов, начиная с позиции 10.
// Получим подстроку "seashell".
std::cout << my_string.substr(10, 8) << std::endl;
```

