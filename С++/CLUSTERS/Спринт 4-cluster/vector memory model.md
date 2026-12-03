---
tags:
  - Спринт-4-cluster
  - subtheme
parent: "[[CLUSTERS/Спринт 4-cluster|Спринт 4-cluster]]"
generation: 1
---
vector sizeof = 24
vector allocates elements data in *heap*
all elements are stored in one line
use vector if frequent reading of elements are needed

insertion and removal of elements takes long time, because it moves all elements one position to the left or right, depending on operation.

when heap is overflowed, new larger memory space is allocated for vector elements

```c
void PrintVectorInfo(const std::vector<int>& v) {
	// Размер
    std::cout << "size     – " << v.size() << std::endl;
    
    // Вместимость
    std::cout << "capacity – " << v.capacity() << std::endl; 
       
    // Адрес элементов:
    std::cout << "data     – " << v.data() << std::endl;
}

int main() {
    std::vector<int> nums{1, 2, 3};
    nums.push_back(4);
    PrintVectorInfo(nums);
}

// Вывод:

// size – 4.
// capacity – 6.
// data – 0x19cff90.

nums.push_back(5);
nums.push_back(6);
PrintVectorInfo(nums);

// Вывод:

// size – 6.
// capacity – 6.
// data – 0x19cff90.

nums.push_back(7);
PrintVectorInfo(nums);
// Вывод:
// size – 7.
// capacity – 12.
// data – 0xb1bfc0.
```
as we can see, after capacity was exceeded, elements was *reallocated* to a different address and *capacity* was doubled. Because of this iterator *invalidation* happens.

