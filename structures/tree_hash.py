"""
Implementasi struktur data non-linear (from scratch) — Bagian M. Aldho Saputra:
- BinarySearchTree (insert, search, delete, preorder, inorder, postorder, display_tree)
- HashTable (hash_function, insert, search, delete, load_factor, resize)
"""


class BSTNode:
    def __init__(self, key: str, data):
        self.key = key
        self.data = data
        self.left = None
        self.right = None


class BinarySearchTree:
    # TODO: Implementasi insert, search, delete, preorder, inorder, postorder, display_tree
    pass


class HashNode:
    def __init__(self, key: str, value):
        self.key = key
        self.value = value
        self.next = None


class HashTable:
    # TODO: Implementasi hash_function, insert, search, delete, load_factor, resize
    pass