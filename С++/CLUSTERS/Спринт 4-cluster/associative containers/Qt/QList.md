---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/associative containers/Qt|Qt]]"
generation: 3
---
### adding elements
```c
QList<int> list;
// Как в вектор:
list.push_back(2);
list.insert(0, 3);
```

### .append()
```c
QList<int> list{};
// Одно значение:
list.append(1);
// Несколько значений:
list.append({2, 3, 4});
// list: 1, 2, 3, 4.
```

### <<
```c
QList<QString> friends_list{};
friends_list << "Маша" << "Вера" << "Илья" << "Пётр";
// friends_list: "Маша", "Вера", "Илья", "Пётр".
```

### .indexOf()
```c
QList<int> list{1, 2, 3, 4, 5};
int index1 = list.indexOf(3);
// Результат: index1 = 2.

int index2 = list.indexOf(42);
// Результат: index2 = -1.
```

```c
QList<int> list{1, 2, 3, 4, 5};
int index_2 = list.indexOf(2, 3);
// Ищем значение 2 с индекса 3, то есть в значениях {4, 5}.
// Результат: index_2 = -1.

int index_4 = list.indexOf(4, 3);
// Результат: index_4 = 3.
```

```c
int index = items.indexOf("Маша");
ui->cb_list_friends->setCurrentIndex(index);
```
Sets current item in list

### .lastIndexOf()
```c
QList<int> list{1, 2, 3, 2, 5};
// В этом списке два элемента 2 — на позициях 1 и 3.
int index = list.lastIndexOf(2);
// Результат: index = 3.
// Так как при поиске используется lastIndexOf, то возвращается 3.
```

```c
// В этом списке два элемента 2 — на позициях 1 и 3.
QList<int> list{1, 2, 3, 2, 5};

int index_2 = list.lastIndexOf(2, 2);
// Результат: index_2 = 1.
// Поиск выполняется от индекса 2 до индекса 0,
// возвращается индекс 1.

int index_4 = list.lastIndexOf(5, 2);
// Результат: index_4 = -1.
// Так как в подсписке {1, 2, 3} нет значения 5.
```

### .itemText(index)
```c
QStringList items{};

for(int i = 0; i < ui->cb_list_friends->count(); ++i) {
	items << ui->cb_list_friends->itemText(i);
}
```