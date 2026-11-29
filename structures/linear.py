"""
Implementasi struktur data linear (from scratch):
- DynamicArray (append, get, set, delete_at, linear_search)
- LinkedList (insert_last, insert_first, search, delete, traverse)
- Stack (push, pop, peek, is_empty, display)
- Queue (enqueue, dequeue, front, is_empty, display)
"""
import ctypes


class DynamicArray:
    """Array Dinamis berbasis alokasi blok memori kontigu dengan capacity doubling."""

    def __init__(self, initial_capacity: int = 8):
        self._size = 0
        self._capacity = max(1, initial_capacity)
        self._array = self._make_array(self._capacity)

    def _make_array(self, capacity: int):
        return (capacity * ctypes.py_object)()

    def __len__(self) -> int:
        return self._size

    @property
    def capacity(self) -> int:
        return self._capacity

    def _resize(self, new_capacity: int):
        new_array = self._make_array(new_capacity)
        for i in range(self._size):
            new_array[i] = self._array[i]
        self._array = new_array
        self._capacity = new_capacity

    def append(self, item):
        if self._size == self._capacity:
            self._resize(2 * self._capacity)
        self._array[self._size] = item
        self._size += 1

    def get(self, index: int):
        if not 0 <= index < self._size:
            raise IndexError("Indeks DynamicArray di luar batas.")
        return self._array[index]

    def set(self, index: int, item):
        if not 0 <= index < self._size:
            raise IndexError("Indeks DynamicArray di luar batas.")
        self._array[index] = item

    def delete_at(self, index: int):
        if not 0 <= index < self._size:
            raise IndexError("Indeks DynamicArray di luar batas.")
        removed = self._array[index]
        for i in range(index, self._size - 1):
            self._array[i] = self._array[i + 1]
        self._array[self._size - 1] = None
        self._size -= 1
        if 0 < self._size <= self._capacity // 4 and self._capacity > 8:
            self._resize(self._capacity // 2)
        return removed

    def linear_search(self, key_func, target_key):
        for i in range(self._size):
            if key_func(self._array[i]) == target_key:
                return i, self._array[i]
        return -1, None

    def to_list(self):
        return [self._array[i] for i in range(self._size)]


class LinkedNode:
    def __init__(self, data):
        self.data = data
        self.next = None


class LinkedList:
    """Singly Linked List dengan pointer head dan tail untuk riwayat perubahan KRS."""

    def __init__(self):
        self.head = None
        self.tail = None
        self._size = 0

    def __len__(self) -> int:
        return self._size

    def insert_last(self, data):
        new_node = LinkedNode(data)
        if self.head is None:
            self.head = self.tail = new_node
        else:
            self.tail.next = new_node
            self.tail = new_node
        self._size += 1

    def insert_first(self, data):
        new_node = LinkedNode(data)
        if self.head is None:
            self.head = self.tail = new_node
        else:
            new_node.next = self.head
            self.head = new_node
        self._size += 1

    def search(self, match_func):
        results = []
        curr = self.head
        while curr is not None:
            if match_func(curr.data):
                results.append(curr.data)
            curr = curr.next
        return results

    def delete(self, match_func) -> bool:
        curr = self.head
        prev = None
        while curr is not None:
            if match_func(curr.data):
                if prev is None:
                    self.head = curr.next
                else:
                    prev.next = curr.next
                if curr == self.tail:
                    self.tail = prev
                self._size -= 1
                return True
            prev = curr
            curr = curr.next
        return False

    def traverse(self):
        items = []
        curr = self.head
        while curr is not None:
            items.append(curr.data)
            curr = curr.next
        return items


class Stack:
    """Stack (LIFO) berbasis LinkedNode untuk simulasi undo KRS."""

    def __init__(self):
        self.top = None
        self._size = 0

    def __len__(self) -> int:
        return self._size

    def is_empty(self) -> bool:
        return self.top is None

    def push(self, item):
        node = LinkedNode(item)
        node.next = self.top
        self.top = node
        self._size += 1

    def pop(self):
        if self.is_empty():
            return None
        popped = self.top.data
        self.top = self.top.next
        self._size -= 1
        return popped

    def peek(self):
        return None if self.is_empty() else self.top.data

    def display(self):
        items = []
        curr = self.top
        while curr is not None:
            items.append(curr.data)
            curr = curr.next
        return items


class Queue:
    """Queue (FIFO) berbasis LinkedNode untuk antrean layanan registrasi."""

    def __init__(self):
        self._front = None
        self._rear = None
        self._size = 0

    def __len__(self) -> int:
        return self._size

    def is_empty(self) -> bool:
        return self._front is None

    def enqueue(self, item):
        node = LinkedNode(item)
        if self.is_empty():
            self._front = self._rear = node
        else:
            self._rear.next = node
            self._rear = node
        self._size += 1

    def dequeue(self):
        if self.is_empty():
            return None
        item = self._front.data
        self._front = self._front.next
        if self._front is None:
            self._rear = None
        self._size -= 1
        return item

    def front(self):
        return None if self.is_empty() else self._front.data

    def display(self):
        items = []
        curr = self._front
        while curr is not None:
            items.append(curr.data)
            curr = curr.next
        return items