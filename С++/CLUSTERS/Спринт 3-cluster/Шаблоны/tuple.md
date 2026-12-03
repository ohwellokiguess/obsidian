---
tags:
  - Спринт-3-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 3-cluster/Шаблоны|Шаблоны]]"
generation: 2
---
## Tuple creation with initialization list
```c
#include<tuple>

std::tuple<int, std::string, double> user {10234, "FirTheClever"s, 4.97};
```

## ...or maybe easier
```c
auto profile = std::tuple("ivan_123"s, "100011"s);
```
## Using tuple to deconstruct expression
```c
#include <tuple>
#include <sstream>

std::tuple<int, std::string, int> ParseExpression(std::string expr) {

    std::istringstream is(expr);
    
    int a, b;
    std::string operation;
    
    is >> a >> operation >> b;
    
    return {a, operation, b};
}

int main() {
    std::string expression = "600 + 27"s;
    auto result = ParseExpression(expression); // result = {600, "+", 27}.
}
```
We load *in string stream* with string variable *expr*, then unload it into *d*, *operation* and *b*, which goes into returning tuple.

## ***get*** function - analogy for [] in vector
```c
int main() {
    std::tuple<std::string, std::string, int> person {"Henry"s, "Jekyll"s, 50};
    
	std::get<0>(person) == "Henry";
	std::get<1>(person) == "Jekyll";
	std::get<2>(person) == 50;
}
```
You can also assign values with *get*, just like with [].
You can't adjust tuple size like vectors, bummers =(

## Tuple unpacking
```c
auto expr_tuple = std::tuple(627, "-"s, 27);

auto [a, operation, b] = expr_tuple;

std::cout << b << operation << a << std::endl;
```
Initializing and declaring *a*, *operation*, *b*  at the same time, then outputting them
You can also do it with functions

## You can also use *tie* to create tuples, remember

## optional and tuple problems (uzhas)
```c
template<typename T>
std::optional<std::tuple<T, int, T, int>> FindMinMax(std::vector<T> vec) {

	if (vec.empty()) {
		return std::nullopt;
	}
	
	T min = vec[0];
	T max = vec[0];
	int min_idx = 0;
	int max_idx = 0;  
	
	for (int i = 0; i < vec.size(); ++i) {
		if (max < vec[i]) {
			max = vec[i];
			max_idx = i;
	}
		if (min > vec[i]) {
			min = vec[i];
			min_idx = i;
		}
	}
	return std::optional<std::tuple<T, int, T, int>>(std::make_tuple(min, min_idx, max, max_idx));

}
```