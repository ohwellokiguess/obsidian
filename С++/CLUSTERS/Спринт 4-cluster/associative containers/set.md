---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/associative containers|associative containers]]"
generation: 2
---
Для добавления новых элементов в `std::set` есть метод `insert`, который работает аналогично методу `insert` для `std::map`. Он позволяет вставлять значения, которые будут сохранены только в том случае, если их ещё не было в множестве. 

Результат операции можно узнать по значениям, которые возвращает `insert`: итератору, указывающему на место нового элемента, и флагу, равному `true`, если элемент успешно добавлен.
```c
auto [iterator, is_inserted] = years.insert(1984);
    
if (is_inserted) {
    std::cout << "Добавлен год: "s << *iterator;
} else {
    std::cout << "Этот год уже записан!"s;
}
```

### .contains
Одна из самых частых операций с `std::set` — это проверка наличия элемента. Её можно выполнить с помощью метода `contains`, который возвращает логическое значение.
```c
std::set words = {
    "hello"s, "world"s, "hello"s
};

auto word = "hello"s;
if (words.contains(word)) {
    std::cout << "Слово уже есть"s << std::endl;
}
```

### .find
```c
auto word = "hello"s;
auto iter = words.find(word);

if (iter != words.end()) {
    std::cout << "Слово уже есть"s << std::endl;
}
```

### for
```c
// Перебор через итераторы.
for (auto iter = words.begin(); iter!= words.end(); ++iter) {
    std::cout << *iter << std::endl;
}

// Перебор через ссылку.
for (const auto& word : words) {
    std::cout << word << std::endl;
}
// Вывод:
// hello
// world
```

### element removal
```c
// Удаление по значению.
words.erase("hello"s);

// Удаление по итератору.
words.erase(words.find("hello"s));
```
Если указанный элемент нашёлся в контейнере и был успешно удалён, `erase` возвращает `true`.
```c
auto is_erased = words.erase("hello"s);
    
if (is_erased) {
    std::cout << "Элемент был удалён"s << std::endl;
}
```

### complex type containers
В качестве значений могут выступать и нестандартные объекты, созданные на основе классов или структур. Главное требование к ним — наличие компаратора, который позволит множеству сравнивать и упорядочивать элементы.
```c
class User {
public:
    User(std::string name, int rd) : name_(name), registration_date_(rd) {}
    
    int GetRegDate() const {
        return registration_date_;
    }
private:
    std::string name_;
    int registration_date_;
};

struct UserComparator {
    bool operator() (const User& u1, const User& u2) const {
        return u1.GetRegDate() < u2.GetRegDate();
    }
};

...

std::set<User, UserComparator> set_of_users{
    User ("Alice"s, 20240907),
    User ("Bobby"s, 20190115),
    User ("Charlie"s, 20220910),
    User ("Mary"s, 20220910),
};
```
В приведённом примере компаратор `UserComparator` задаёт правило для сравнения объектов типа `User`: они будут упорядочены по дате регистрации (поле `registration_date_`). Поскольку у пользователей Charlie и Mary даты совпадают, они считаются одинаковыми элементами, и множество сохранит только один из них.

### container conversion 
#### vec->set
```c
std::vector vec{1, 1, 2, 2, 3, 4, 5, 6};

// Создадим множество из элементов вектора.  
auto unique_elements = std::set<int>(vec.begin(), vec.end());

for (auto item : unique_elements) {
    std::cout << item << " "s;
} 
//Вывод: 1 2 3 4 5 6 .
```

#### set->vec
```c
std::set set{'a', 'b', 'c', 'd'};
auto vec = std::vector<char>(set.begin(), set.end());

for (auto item : vec) {
    std::cout << item << " "s;
} 
//Вывод: a b c d .
```

```c
// Выберем элементы от 'a' до 'с' (не включительно).
auto vec = std::vector<char>(set.begin(), set.find('c'));

// vec = ['a', 'b'].
```