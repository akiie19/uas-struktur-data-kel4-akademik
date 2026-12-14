"""
Implementasi struktur data non-linear (from scratch) — Bagian M. Aldho Saputra:
- BinarySearchTree (insert, search, delete, preorder, inorder, postorder, display_tree)
- HashTable (hash_function, insert, search, delete, load_factor, resize)
"""
import ctypes

class BSTNode:
    def __init__(self, key: str, data):
        self.key = key
        self.data = data
        self.left = None
        self.right = None


class BinarySearchTree:
    """Binary Search Tree berbasis kunci NIM dengan 3 traversal dan display_tree."""

    def __init__(self):
        self.root = None
        self._size = 0

    def __len__(self) -> int:
        return self._size

    def insert(self, key: str, data) -> bool:
        if self.root is None:
            self.root = BSTNode(key, data)
            self._size += 1
            return True
        curr = self.root
        while True:
            if key < curr.key:
                if curr.left is None:
                    curr.left = BSTNode(key, data)
                    self._size += 1
                    return True
                curr = curr.left
            elif key > curr.key:
                if curr.right is None:
                    curr.right = BSTNode(key, data)
                    self._size += 1
                    return True
                curr = curr.right
            else:
                curr.data = data
                return False

    def search(self, key: str):
        curr = self.root
        while curr is not None:
            if key == curr.key:
                return curr.data
            elif key < curr.key:
                curr = curr.left
            else:
                curr = curr.right
        return None

    def delete(self, key: str) -> bool:
        self.root, deleted = self._delete_recursive(self.root, key)
        if deleted:
            self._size -= 1
        return deleted

    def _delete_recursive(self, node, key: str):
        if node is None:
            return None, False
        if key < node.key:
            node.left, deleted = self._delete_recursive(node.left, key)
            return node, deleted
        elif key > node.key:
            node.right, deleted = self._delete_recursive(node.right, key)
            return node, deleted
        else:
            if node.left is None:
                return node.right, True
            if node.right is None:
                return node.left, True
            successor = self._find_min(node.right)
            node.key = successor.key
            node.data = successor.data
            node.right, _ = self._delete_recursive(node.right, successor.key)
            return node, True

    def _find_min(self, node: BSTNode) -> BSTNode:
        while node.left is not None:
            node = node.left
        return node

    def preorder(self):
        result = []
        self._preorder(self.root, result)
        return result

    def _preorder(self, node, result):
        if node:
            result.append(node.data)
            self._preorder(node.left, result)
            self._preorder(node.right, result)

    def inorder(self):
        result = []
        self._inorder(self.root, result)
        return result

    def _inorder(self, node, result):
        if node:
            self._inorder(node.left, result)
            result.append(node.data)
            self._inorder(node.right, result)

    def postorder(self):
        result = []
        self._postorder(self.root, result)
        return result

    def _postorder(self, node, result):
        if node:
            self._postorder(node.left, result)
            self._postorder(node.right, result)
            result.append(node.data)

    def height(self) -> int:
        return self._height(self.root)

    def _height(self, node) -> int:
        if node is None:
            return 0
        return 1 + max(self._height(node.left), self._height(node.right))

    def display_tree(self, max_depth: int = 4) -> str:
        """Mengembalikan visualisasi ASCII struktur BST hingga kedalaman max_depth."""
        lines = []
        self._build_tree_str(self.root, "", True, 0, max_depth, lines)
        return "\n".join(lines) if lines else "(BST kosong)"

    def _build_tree_str(self, node, prefix, is_tail, depth, max_depth, lines, side=""):
        if node is None:
            return
        connector = "└── " if is_tail else "├── "
        tag = f"[{side}] " if side else ""
        if depth > max_depth:
            lines.append(prefix + connector + tag + "... (cabang lebih dalam)")
            return
        label = f"{node.key} ({node.data.nama})" if hasattr(node.data, "nama") else str(node.key)
        if depth == 0:
            lines.append(f"[ROOT] {label}")
            child_prefix = ""
        else:
            lines.append(prefix + connector + tag + label)
            child_prefix = prefix + ("    " if is_tail else "│   ")
        children = []
        if node.left:
            children.append(("L", node.left))
        if node.right:
            children.append(("R", node.right))
        for i, (s, child) in enumerate(children):
            self._build_tree_str(child, child_prefix, i == len(children) - 1,
                                 depth + 1, max_depth, lines, s)



class HashNode:
    def __init__(self, key: str, value):
        self.key = key
        self.value = value
        self.next = None


class HashTable:
    """Hash Table murni dengan Polynomial Rolling Hash, Separate Chaining, dan Resizing."""
    @staticmethod
    def _make_buckets(capacity: int):
        arr = (capacity * ctypes.py_object)()
        for i in range(capacity):
            arr[i] = None
        return arr
    
    def __init__(self, initial_capacity: int = 11, max_load_factor: float = 0.75):
        self.capacity = initial_capacity
        self.max_load_factor = max_load_factor
        self.size = 0
        self.buckets = self._make_buckets(self.capacity)
        self.resize_logs = []

    def __len__(self) -> int:
        return self.size

    @staticmethod
    def _is_prime(n: int) -> bool:
        if n < 2:
            return False
        for i in range(2, int(n ** 0.5) + 1):
            if n % i == 0:
                return False
        return True

    @classmethod
    def _next_prime(cls, n: int) -> int:
        candidate = n
        while not cls._is_prime(candidate):
            candidate += 1
        return candidate

    def hash_function(self, key: str) -> int:
        hash_val = 0
        p = 31
        p_pow = 1
        for ch in key:
            hash_val = (hash_val + ord(ch) * p_pow) % self.capacity
            p_pow = (p_pow * p) % self.capacity
        return hash_val

    def load_factor(self) -> float:
        return self.size / self.capacity

    def resize(self):
        old_buckets = self.buckets
        old_capacity = self.capacity
        lf_before = self.load_factor()

        new_capacity = self._next_prime(self.capacity * 2)
        self.capacity = new_capacity
        self.buckets = self._make_buckets(new_capacity)
        self.size = 0

        for head in old_buckets:
            curr = head
            while curr is not None:
                self._rehash_insert(curr.key, curr.value)
                curr = curr.next

        self.resize_logs.append(
            f"Resize: m={old_capacity} -> m={new_capacity} | n={self.size} | "
            f"LF sebelum={lf_before:.3f} -> sesudah={self.load_factor():.3f}"
        )

    def _rehash_insert(self, key: str, value):
        idx = self.hash_function(key)
        node = HashNode(key, value)
        node.next = self.buckets[idx]
        self.buckets[idx] = node
        self.size += 1

    def insert(self, key: str, value) -> dict:
        # 1. Jika kunci sudah ada, cukup perbarui nilainya (tanpa resize)
        idx = self.hash_function(key)
        curr = self.buckets[idx]
        while curr is not None:
            if curr.key == key:
                curr.value = value
                return {"index": idx, "collision": False, "updated": True, "resized": False}
            curr = curr.next

        # 2. Kunci baru: cek load factor dan lakukan resize bila melewati batas
        resized = False
        old_cap = self.capacity
        if (self.size + 1) / self.capacity > self.max_load_factor:
            self.resize()
            resized = True
            idx = self.hash_function(key)

        head = self.buckets[idx]
        collision_occurred = head is not None

        new_node = HashNode(key, value)
        new_node.next = head
        self.buckets[idx] = new_node
        self.size += 1
        return {
            "index": idx,
            "collision": collision_occurred,
            "updated": False,
            "resized": resized,
            "old_capacity": old_cap,
            "new_capacity": self.capacity,
        }

    def search(self, key: str):
        idx = self.hash_function(key)
        curr = self.buckets[idx]
        while curr is not None:
            if curr.key == key:
                return curr.value
            curr = curr.next
        return None

    def delete(self, key: str) -> bool:
        idx = self.hash_function(key)
        curr = self.buckets[idx]
        prev = None
        while curr is not None:
            if curr.key == key:
                if prev is None:
                    self.buckets[idx] = curr.next
                else:
                    prev.next = curr.next
                self.size -= 1
                return True
            prev = curr
            curr = curr.next
        return False

    def get_collision_report(self):
        collisions = []
        for idx, head in enumerate(self.buckets):
            chain = []
            curr = head
            while curr is not None:
                chain.append(curr.key)
                curr = curr.next
            if len(chain) >= 2:
                collisions.append((idx, chain))
        return collisions

    def items(self):
        all_items = []
        for head in self.buckets:
            curr = head
            while curr is not None:
                all_items.append((curr.key, curr.value))
                curr = curr.next
        return all_items