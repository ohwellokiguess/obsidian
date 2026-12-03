---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/associative containers|associative containers]]"
generation: 2
---
## std::map
keys are sorted automatically by value from smallest to biggest

Если в списке инициализации указано несколько значений с одинаковыми ключами, в словарь попадёт самое первое.

```json
{
    «имя»    : «Иван»,
    «пароль» : «13243546hello»,
    «логин»  : «@FirTheClever»
}
```
### access by key
```c
auto result = Map["Кошка"s];
// result = 4.
```
### change value by key
```c
Map["Кошка"s] = 1;

auto result = Map["Кошка"s];
// result = 1.
```

### .empty()
```c
std::map<t, u> map {{}};

//map.empty() = true
```

### .size()
```c
std::map<t, u> map {{1, a}, {2, b}};

//map.size() = 2
```

### for
```c
std::map<std::string, uint64_t> accounts {
    {"Jeff"s, 1000000},
    {"Mary"s, 5555515},
    {"Bill"s, 9999999}
};
    
for (auto& [key, value]: accounts) {
    std::cout << key << ", "s << value << std::endl;
}   

// Вывод:
// Bill, 9999999
// Jeff, 1000000
// Mary, 5555515
```

### .insert({key, val})
```c
std::map<std::string, uint64_t> accounts {
    {"Mary"s, 5555515},
    {"Bill"s, 9999999},
};

// Добавим новые элементы.
accounts.insert({"Mark"s, 10101010101});
accounts.insert({"Bill"s, 100});

ShowAccounts(accounts);

// Вывод:
// Bill, 9999999
// Mark, 10101010101
// Mary, 5555515
```
Doesn't overwrite existing elements

```c
auto [iterator, is_inserted] = accounts.insert({"Jeff"s, 100});

if (is_inserted) {
    std::cout << "Ключ добавлен"s << std::endl;
}
```

### .clear()
Clears map :)

### .contains(key)
```c
if (accounts.contains("Jeff")) {
    // Обрабатываем элемент accounts["Jeff"s].
} else {
    std::cout << "Аккаунт не найден"s << std::endl;
}
```
works, but too time consuming

### .find(key)
```c
auto iterator = accounts.find("Mary"s); 

if (iterator != accounts.end()) { 
  std::cout << "Элемент есть в словаре"s << std::endl;
	  
  // Обрабатываем элемент через итератор.
  int user_number = iterator->second;
}
```

### .swap(map)
```c
old_map.swap(new_map)
```
Swaps maps duh

### custom comparator
```c
// Компаратор для сортировки строк по убыванию.
std::function<bool(std::string, std::string)> comparator =
	[](std::string a, std::string b) {
		return a > b;
	};

std::map<std::string, int, comparator> prices = {
    {"Milk"s, 99},
    {"Sugar"s, 110},
    {"Donut"s, 150},
};

// Теперь ключи хранятся в обратном порядке.   
// Sugar: 110
// Milk: 99
// Donut: 150
```
once initialized cannot be changed