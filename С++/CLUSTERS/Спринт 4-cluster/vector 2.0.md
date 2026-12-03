---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 1
---
### resize()
resize to lesser size reallocates vector
resize to greater size reallocates only if vector capacity was exceeded

### reserve(int val)
reserves allocated memory so it could not be less then *val* and prevents automatic reallocation

```c
std::vector<int> nums{1, 2, 3};
nums.reserve(7); // Резервируем свободное место.
PrintVectorInfo(nums);

// size – 3.
// capacity – 7.
// data – 0xb1bfe0.

nums.push_back(4);
nums.push_back(5);
nums.push_back(6);
nums.push_back(7);
PrintVectorInfo(nums);

// size – 7.
// capacity – 7.
// data – 0xb1bfe0.
```

It is usually used if we create one vector on the base of another one
```c
std::vector<std::string> GetStudentNames(const std::vector<Student>& students) {
    std::vector<std::string> result;
    // Знаем, что в векторе result будет столько же элементов,
    // сколько и в students. Зарезервируем под них место.
    result.reserve(students.size());
    
    // Теперь вставим без реаллокаций.
    for (const auto& s : students) {
        result.push_back(s.name);
    }
    
    return result;
}
```

in conclusion, vector is used primarily if you need:
1. adding elements to the end
2. fast access to arrays elements
3. rare insertion and deletion of intermediate elements

### Filling vector
```c
std::vector<T> vec(quantity, T_type_filler);

std::vector<int> int_vec(10, 1); // vector of 10 ones
```

### std::fill
```c
std::fill(first_iter, second_iter, value);

std::vector<int> vec(5, 1); // 1 1 1 1 1

std::fill(vec.begin(), vec.end(), 0); // 0 0 0 0 0

std::fill(vec.begin(), vec.begin() + 3, 1); // 1 1 1 0 0
```

### std::fill_n
```c
std::fill_n(iter, number_of_elements, value);

std::vector<int> vec(5, 0); // 0 0 0 0 0

std::fill_n(vec.begin(), 3, 1); // 1 1 1 0 0
```

### std::copy
```c
std::copy(iter_copy_begin, iter_copy_end, iter_paste);

std::vector<int> vec_1(5, 0);
std::vector<int vec_2{1, 2, 3, 4, 5};

std::copy_n(vec_2.begin(), vec_2.end(), vec_1.begin());
// vec_1 = 1 2 3 4 5
// vec_2 = 1 2 3 4 5
```

### std::copy_n
```c
std::copy_n(iter_to_copy, number_of_elems, iter_to_paste);

std::vector<int> vec_1(5, 0); // 0 0 0 0 0
std::vector<int vec_2{1, 2, 3, 4, 5};

std::copy_n(vec_2.begin(), 5, vec_1.begin());
// vec_1 = 1 2 3 4 5
// vec_2 = 1 2 3 4 5
```

### std::back_inserter(vector)
Points to the position where values can be pushed back.


## Functional algorithms

### std::generate_n

```c
std::generate_n(starting_iter, number_of_elems, generator);
```

```c
void DoIt() {
	std::vector<int> vec;
	vec.reserve(5);

	auto gen = [=, i = 0]() mutable {
		return i++;
	};

	std::generate_n(std::back_inserter(vec), 5, gen);

	for(size_t num : vec) {
		std::cout << num << std::endl;
	}
}

  

int main() {
	DoIt();
}
// 0 1 2 3 4
```

### std::transform

```c
std::transform(starting_iter,
			   eneding_iter,
			   starting_iter_to_write,
			   transformer);
```
```c
void DoIt() {

	std::vector<int> vec(5, 0);

	auto trans = [=, i = 0](int elem) mutable {
		return elem + i++;
	};

	std::transform(vec.begin(), vec.end(), vec.begin(), trans);

	for(size_t num : vec) {
		std::cout << num << std::endl;
	}
}

int main() {
	DoIt();
}
```