"""Pengujian unit untuk 7 struktur data mandiri di paket `structures/`.

Jalankan dari folder utama proyek:
    python -m unittest discover -s tests -v
"""
import os
import sys
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from structures import (  # noqa: E402
    BinarySearchTree,
    DynamicArray,
    HashTable,
    LinkedList,
    PrerequisiteGraph,
    Queue,
    Stack,
)


class TestDynamicArray(unittest.TestCase):
    def test_append_get_set_dan_resize(self):
        arr = DynamicArray(initial_capacity=2)
        for i in range(5):
            arr.append(i)
        self.assertEqual(len(arr), 5)
        self.assertEqual(arr.capacity, 8)  # 2 -> 4 -> 8
        arr.set(0, 99)
        self.assertEqual(arr.get(0), 99)
        self.assertEqual(arr.to_list(), [99, 1, 2, 3, 4])

    def test_delete_dan_linear_search(self):
        arr = DynamicArray()
        for x in ("a", "b", "c"):
            arr.append(x)
        self.assertEqual(arr.linear_search(lambda v: v, "b"), (1, "b"))
        self.assertEqual(arr.delete_at(1), "b")
        self.assertEqual(arr.to_list(), ["a", "c"])
        self.assertEqual(arr.linear_search(lambda v: v, "z"), (-1, None))

    def test_indeks_di_luar_batas(self):
        arr = DynamicArray()
        with self.assertRaises(IndexError):
            arr.get(0)
        with self.assertRaises(IndexError):
            arr.delete_at(3)


class TestLinkedList(unittest.TestCase):
    def test_insert_traverse_search_delete(self):
        ll = LinkedList()
        ll.insert_last(2)
        ll.insert_last(3)
        ll.insert_first(1)
        self.assertEqual(ll.traverse(), [1, 2, 3])
        self.assertEqual(ll.search(lambda x: x > 1), [2, 3])
        self.assertTrue(ll.delete(lambda x: x == 3))  # hapus tail
        self.assertEqual(ll.tail.data, 2)
        self.assertFalse(ll.delete(lambda x: x == 42))
        self.assertEqual(len(ll), 2)


class TestStackQueue(unittest.TestCase):
    def test_stack_lifo(self):
        st = Stack()
        self.assertIsNone(st.pop())
        for x in (1, 2, 3):
            st.push(x)
        self.assertEqual(st.peek(), 3)
        self.assertEqual(st.display(), [3, 2, 1])
        self.assertEqual(st.pop(), 3)
        self.assertEqual(len(st), 2)

    def test_queue_fifo(self):
        q = Queue()
        self.assertIsNone(q.dequeue())
        for x in (1, 2, 3):
            q.enqueue(x)
        self.assertEqual(q.front(), 1)
        self.assertEqual(q.dequeue(), 1)
        self.assertEqual(q.display(), [2, 3])
        q.dequeue()
        q.dequeue()
        self.assertTrue(q.is_empty())
        q.enqueue(9)  # rear harus ter-reset dengan benar
        self.assertEqual(q.display(), [9])


class TestBinarySearchTree(unittest.TestCase):
    def setUp(self):
        self.bst = BinarySearchTree()
        for k in ("50", "30", "70", "20", "40", "60", "80"):
            self.bst.insert(k, k)

    def test_traversal(self):
        self.assertEqual(self.bst.inorder(), ["20", "30", "40", "50", "60", "70", "80"])
        self.assertEqual(self.bst.preorder(), ["50", "30", "20", "40", "70", "60", "80"])
        self.assertEqual(self.bst.postorder(), ["20", "40", "30", "60", "80", "70", "50"])
        self.assertEqual(self.bst.height(), 3)

    def test_search_dan_duplikat(self):
        self.assertEqual(self.bst.search("60"), "60")
        self.assertIsNone(self.bst.search("99"))
        self.assertFalse(self.bst.insert("60", "baru"))  # duplikat = update
        self.assertEqual(self.bst.search("60"), "baru")
        self.assertEqual(len(self.bst), 7)

    def test_delete_tiga_kasus(self):
        self.assertTrue(self.bst.delete("20"))  # daun
        self.assertTrue(self.bst.delete("30"))  # satu anak
        self.assertTrue(self.bst.delete("50"))  # dua anak (root)
        self.assertFalse(self.bst.delete("99"))
        self.assertEqual(self.bst.inorder(), ["40", "60", "70", "80"])
        self.assertEqual(len(self.bst), 4)


class TestHashTable(unittest.TestCase):
    def test_insert_search_delete(self):
        ht = HashTable(initial_capacity=11)
        ht.insert("PIF101", "Algoritma")
        self.assertEqual(ht.search("PIF101"), "Algoritma")
        self.assertTrue(ht.delete("PIF101"))
        self.assertIsNone(ht.search("PIF101"))
        self.assertFalse(ht.delete("PIF101"))

    def test_resize_ke_bilangan_prima_dan_load_factor(self):
        ht = HashTable(initial_capacity=11, max_load_factor=0.75)
        for i in range(20):
            ht.insert(f"K{i:03d}", i)
        self.assertEqual(len(ht), 20)
        self.assertTrue(HashTable._is_prime(ht.capacity))
        self.assertLessEqual(ht.load_factor(), 0.75)
        self.assertTrue(ht.resize_logs)
        for i in range(20):
            self.assertEqual(ht.search(f"K{i:03d}"), i)

    def test_update_kunci_tidak_memicu_resize(self):
        ht = HashTable(initial_capacity=5, max_load_factor=0.75)
        for k in ("A", "B", "C"):
            ht.insert(k, 1)
        cap = ht.capacity
        info = ht.insert("C", 2)  # update, bukan kunci baru
        self.assertTrue(info["updated"])
        self.assertFalse(info["resized"])
        self.assertEqual(ht.capacity, cap)
        self.assertEqual(len(ht), 3)


class TestPrerequisiteGraph(unittest.TestCase):
    def setUp(self):
        self.g = PrerequisiteGraph()
        for u, v in (("A", "B"), ("A", "C"), ("B", "D"), ("C", "D")):
            self.g.add_edge(u, v)

    def test_bfs_dfs(self):
        self.assertEqual(self.g.bfs("A"), ["A", "B", "C", "D"])
        self.assertEqual(self.g.dfs("A"), ["A", "B", "D", "C"])
        self.assertEqual(self.g.bfs("Z"), [])

    def test_prasyarat_langsung_dan_hapus(self):
        self.assertEqual(sorted(self.g.get_direct_prerequisites("D")), ["B", "C"])
        self.assertTrue(self.g.remove_edge("C", "D"))
        self.assertFalse(self.g.remove_edge("C", "D"))
        self.assertTrue(self.g.remove_vertex("B"))
        self.assertNotIn("B", self.g.get_vertices())
        self.assertEqual(self.g.get_neighbors("A"), ["C"])

    def test_variasi_undirected_weighted(self):
        ug = PrerequisiteGraph(directed=False)
        ug.add_edge("X", "Y")
        self.assertEqual(ug.get_neighbors("Y"), ["X"])
        wg = PrerequisiteGraph(weighted=True)
        wg.add_edge("X", "Y", weight=3.0)
        self.assertEqual(wg.get_neighbors("X"), [("Y", 3.0)])


if __name__ == "__main__":
    unittest.main()
