---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/containers|containers]]"
generation: 2
---
```c
// Возвратим индекс элемента в векторе или nullopt, если не нашли его.
std::optional<size_t> BinarySearch(const std::vector<int>& arr, const int x) {
    size_t a = 0;
    size_t b = arr.size();
    
    // Пока полуинтервал содержит два числа или больше.
    while (b - a >= 2) {
        // Инвариант: если x есть в векторе arr,
        // то он лежит между arr[a] и arr[b - 1].
    
        // Считаем середину полуинтервала.
        const size_t mid = (a + b) / 2;
        
        // Иначе — нужно понять, в какой половине может быть x.
        if (x < arr[mid]) {
            // x в левой половине. Меняем b. 
            // Получим полуинтервал [a, mid).
            b = mid; 
        } else {
            // x в правой половине. Меняем a. 
            // Получим полуинтервал [mid, b).
            a = mid;
        }
    }
    
    // На полуинтервале осталось одно число.
    // Проверим: то ли это, что мы искали.
    if (a == b || arr[a] != x) {
        // Не нашли :(
        return std::nullopt;
    }
    
    return arr[a];
}
```

```c
std::vector<int> arr = {1, 3, 3, 5, 6, 7};
std::cout << std::binary_search(arr.begin(), arr.end(), 2) << std::endl;
// 0
std::cout << std::binary_search(arr.begin(), arr.end(), 3) << std::endl;
// 1
std::cout << std::binary_search(arr.begin(), arr.end(), 5) << std::endl;
// 1
```