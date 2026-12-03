---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 1
---
## find()
```c
std::vector<int> vec{1, 2, 3, 4, 5, 6};

auto iterator = std::find(vec.begin(), vec.end(), 6);

std::cout << *iterator << std::endl; // 6;
```
returns position of the first matched value in array

## find_if()
```c
std::vector<int> vec{1, 2, 3, 4, 5, 6};

auto iterator = std::find_if(
	vec.begin(),
	vec.end(),
	[](const int n) {
		return n == 4;
	});
	
std::cout << *iterator << std::endl; // 3;
```
returns position of the first element in array that matched condition 

## count()
```c
std::vector<int> vec {1, 1, 1, 1, 0, 4, 5};

size_t count = std::count(vec.begin(), vec.end(), 1); //count = 4;
```

## accumulate()
```c
std::vector<int> first_programer = {100, 210, 134, 89, 256};
int sum_first_programer = std::accumulate(
    first_programer.begin(), // Начало диапазона.
    first_programer.end(),   // Конец диапазона.
    0                        // Начальное значение.
);
```

## min-max_element()
```c
std::vector<int> vec = {1, 2, 3, 4, 5, 6};

auto iter = std::min_element(vec.begin(), vec.end());

std::cout << *iter << std::endl; // 1;
```

## equal()

### palindrome check
```c
std::string s;
std::cin >> s;

if (std::equal(s.begin(), s.end(), s.rbegin(), s.rend())) {
    std::cout << "Строка " << s << " - палиндром!" << std::endl;
} else {
    std::cout << "Увы, строка " << s << " не палиндром" << std::endl;
}
```

### 4 - 1 = 3
```c
template<class T>
bool CheckPrefix(const std::vector<T>& prefix, const std::vector<T>& full) {
    // Префикс не может быть длиннее всей строки.
    if (prefix.size() > full.size()) {
        return false;
    }
    
    // Указали только три итератора:
    return std::equal(prefix.begin(), prefix.end(), full.begin());
}
```
when first array is smaller than second, you don't have to write **fourth** argument in an *equal*.

## sort()
Sorting with std::less by default, third argument can be switched with comparator of your choice.
```c
std::sort(vec.begin(), vec.end());
```
## reverse()
Reverses elements order
```c
std::reverse(vec.begin(), vec.end());
```

## remove()
Moves matched element towards the end of the vector. Returns iterator that marks the beginning of the range destined for deletion. 
```c
auto iter_to_del = std::remove(vec.begin(), vec.end(), i);
```

## erase()
Deletes range. Used in conjunction with std::remove.
```c
vec.erase(iter_to_del, vec.end());
```

## unique()
Moves duplicates towards the end of the vector.
```c
auto iter_to_del = std::unique(some_vec.begin(), some_vec.end());
```

## is_sorted()
Returns **true** if vector's items are sorted in ascending order
```c
std::is_sortred(vec.begin(), vec.end());
```