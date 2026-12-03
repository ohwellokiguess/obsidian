---
tags:
  - Спринт-3-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 3-cluster/Лямбда функции|Лямбда функции]]"
generation: 2
---
1. Create a function:
```c
void SayHello (const std::string& str) {
	std::cout << str;
}	
```
2. Create a functional object  with same parameters as a function and a name
```c
std::function<void(const std::string&) action;
```
3. Assign proper function to an object
```c
action = SayHello;
```
4. Use
```c
action("Sup!");
```