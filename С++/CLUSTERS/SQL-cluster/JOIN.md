---
tags:
  - SQL-cluster
parent: "[[CLUSTERS/SQL-cluster|SQL-cluster]]"
generation: 1
---
Общая структура многотабличного запроса
```sql
SELECT поля_таблиц
FROM таблица_1

[INNER] | [[LEFT | RIGHT | FULL][OUTER]] JOIN таблица_2
    ON условие_соединения
    
[[INNER] | [[LEFT | RIGHT | FULL][OUTER]] JOIN таблица_n
    ON условие_соединения]
```

### INNER JOIN
#### Вывести все элементы из таблицы FamilyMembers
```sql
SELECT FamilyMembers.* FROM Payments
INNER JOIN FamilyMembers
    ON Payments.family_member = FamilyMembers.member_id
```

```sql
SELECT family_member, member_name
FROM Payments
INNER JOIN FamilyMembers
    ON Payments.family_member = FamilyMembers.member_id
```

|family_member|member_name|
|---|---|
|1|Headley Quincey|
|2|Flavia Quincey|
|3|Andie Quincey|
|4|Lela Quincey|
![[Pasted image 20260223183657.png]]

### OUTER JOIN
Возвращает все элементы соединяющегося столбца, даже если не нашлось совпадения