---
tags:
  - Спринт-4-cluster
parent: "[[CLUSTERS/Спринт 4-cluster/associative containers|associative containers]]"
generation: 2
---
```c
	BiMap(const std::map<K, V>& input_map) {
	for (const auto& [key, value] : input_map) {
		Insert({key, value});
	}
}

void Insert(const std::pair<K, V> item) {
	forward_[item.first] = item.second;
	backward_[item.second] = item.first;
}
```