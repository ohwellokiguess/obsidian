---
tags:
  - Python-cluster
parent: "[[CLUSTERS/Python-cluster|Python-cluster]]"
generation: 1
---
Класс - шаблон, описывающий структуру какого-то объекта.

Экземпляр класса - объект созданный по этому шаблону.

```python
# class.py
class ClassName:

# Конструктор
	def __init__(self, field_1, field_2):
		self.field_1_ = field_1
		self.field_2_ = field_2  

# Метод класса
	def ClassMethod(self):
		print(field_1_, field_2_)
```

```python
from class import Class

def main():
	class_instance = Class(1, 2)
	class_instance.ClassMethod
	
if __name__ == "__main__":
	main()
# 1, 2
```

### Наследование
передача свойств и методов из общего класса(родителя) к частному классу(ребёнку)

```python
# class-inheritance.py
from class import Class

# Класс на основе родительского класса Class
class InheritClass(Class):
	
	def __init__(self, inh_field_1, inh_field_2):
		self.inh_field_1_ = inh_field_1
		self.inh_field_2_ = inh_field_2

# Новый метод, присущий дочернему классу
	def Sum(self):
		return field_1_ + field_2_ + inh_field_1_ + inh_field_2_ 
```