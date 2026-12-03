---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/associative containers/Qt|Qt]]"
generation: 3
---
### .insert
```c
std::map<int, std::string> std_map;
std_map.insert( {1, "1"} );

QMap<int, QString> q_map;
q_map.insert(1, "1");
```

При вставке нового значения с уже существующим ключём, значение обновляется

### .key() .value()
```c
for (auto it = q_map.begin(); it != q_map.end(); ++it) {
    // Вариант 1: использование методов key() и value():
    std::cout << it.key() << " " << it.value() << std::endl;
    // Вариант 2 (если ключ не нужен, а достаточно значения). 
    // Разыменование итератора:
    std::cout << *it << std::endl;
}
```

### for
```c
for (const auto& value : q_map) {
    std::cout << value << std::endl;
}
```
#### .key()
```c
for (const auto& key : q_map.keys()) {
    // Используем квадратные скобки:
    std::cout << q_map[key] << std::endl;
    
    // Используем value:
    std::cout << q_map.value(key) << std::endl;
}     
```
Возвращает список ключей

### .erase(iterator) .remove(key)
```c
// Вариант 1:
q_map.erase(q_map.find(1));

// Вариант 2:
q_map.remove(1);
```

### .toStdMap()
```c
std::map<int, std::string> std_map = q_map.toStdMap();
```
