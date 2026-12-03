---
tags:
  - SQL-cluster
parent: "[[CLUSTERS/SQL-cluster|SQL-cluster]]"
generation: 1
---
### IS NULL
Позволяет узнать, равно ли проверяемое значение NULL, т.е. пустое ли значение.
```sql
SELECT * FROM Teacher
WHERE middle_name IS NULL;
```

|id|first_name|middle_name|last_name|
|---|---|---|---|
|10|YUrij|<NULL>|Krylov|
|11|Andrej|<NULL>|Evseev|
### BETWEEN
```sql
SELECT * FROM Payments
WHERE unit_price BETWEEN 100 AND 500;
```
В качестве результата вернутся все записи из таблицы Payments, где значение поля unit_price будет от 100 до 500.
### IN
Оператор IN позволяет узнать, входит ли проверяемое значение столбца в список определённых значений.

```sql
SELECT * FROM FamilyMembers
WHERE status IN ('father', 'mother');
```

|member_id|status|member_name|birthday|
|---|---|---|---|
|1|father|Headley Quincey|1960-05-13T00:00:00.000Z|
|2|mother|Flavia Quincey|1963-02-16T00:00:00.000Z|
|6|father|Ernest Forrest|1961-09-11T00:00:00.000Z|
|7|mother|Constance Forrest|1968-09-06T00:00:00.000Z|