---
tags:
  - SQL-cluster
parent: "[[CLUSTERS/SQL-cluster|SQL-cluster]]"
generation: 1
---
### UPPER
```sql
SELECT UPPER('Hello world') AS upper_string;
```

| upper_string |
| ------------ |
| HELLO WORLD  |
### LOWER
```sql
SELECT LOWER('SQL Academy') AS lower_string;
```

| lower_string |
| ------------ |
| sql academy  |
### YEAR
```sql
SELECT YEAR('2022-06-16') AS year;
```

| year |
| ---- |
| 2022 |
### INSTR
Осуществляет поиск подстроки в строке, возвращая позицию её первого символа. При этом отсчёт начинается с единицы, а не нуля, как в большинстве языков программирования.
```sql
SELECT INSTR('sql-academy', 'academy') AS idx;
```

|idx|
|---|
|5|
### LENGTH
```sql
SELECT LENGTH('sql-academy') AS str_length;
```

| str_length |
| ---------- |
| 11         |
### RIGHT LEFT
```sql
SELECT RIGHT("Hello", 3) AS End
```

| End |
| --- |
| llo |
### Aggregate functions
Агрегатная функция – это функция, которая выполняет вычисление на наборе значений и возвращает одиночное значение.

Запрос с использованием агрегатной функции AVG может выглядеть так:

```sql
SELECT home_type, AVG(price) as avg_price
FROM Rooms
GROUP BY home_type
```

| Функция             | Описание                         |
| :------------------ | :------------------------------- |
| SUM(поле_таблицы)   | Возвращает сумму значений        |
| AVG(поле_таблицы)   | Возвращает среднее значение      |
| COUNT(поле_таблицы) | Возвращает количество записей    |
| MIN(поле_таблицы)   | Возвращает минимальное значение  |
| MAX(поле_таблицы)   | Возвращает максимальное значение |
Найдём количество каждого вида жилья и отсортируем полученный список по убыванию:

```sql
SELECT home_type, COUNT(*) as amount
FROM Rooms
GROUP BY home_type
ORDER BY amount DESC
```

|home_type|amount|
|---|---|
|Private room|28|
|Entire home/apt|21|
|Shared room|1|

Для каждого жилого помещения найдём самую позднюю дату выезда (поле end_date)

```sql
SELECT room_id, MAX(end_date) AS last_end_date
FROM Reservations
GROUP BY room_id
```

|room_id|last_end_date|
|---|---|
|1|2019-02-04T12:00:00.000Z|
|2|2020-03-23T09:00:00.000Z|
|13|2020-04-21T10:00:00.000Z|
|16|2019-06-24T10:00:00.000Z|
|21|2020-02-29T10:00:00.000Z|
|19|2020-05-02T10:00:00.000Z|
