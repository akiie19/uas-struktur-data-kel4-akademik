"""
Implementasi Directed Graph berbasis Adjacency List (from scratch):
- PrerequisiteGraph (add_vertex, add_edge, get_neighbors, bfs, dfs)
- Mendukung variasi directed/undirected dan weighted/unweighted
"""

from structures.linear import DynamicArray, Stack, Queue
from structures.tree_hash import HashTable


class PrerequisiteGraph:
    """
    Directed Unweighted Graph berbasis Adjacency List untuk relasi prasyarat MK.
    Mendukung konfigurasi variasi directed/undirected dan weighted/unweighted.
    """

    def __init__(self, directed: bool = True, weighted: bool = False):
        self.directed = directed
        self.weighted = weighted
        self._vertices = DynamicArray()
        self._adj_table = HashTable(initial_capacity=23)

    def add_vertex(self, kode_mk: str):
        kode_mk = kode_mk.strip().upper()
        if self._adj_table.search(kode_mk) is None:
            self._vertices.append(kode_mk)
            self._adj_table.insert(kode_mk, DynamicArray())

    def add_edge(self, prasyarat: str, mk_lanjutan: str, weight: float = 1.0):
        u = prasyarat.strip().upper()
        v = mk_lanjutan.strip().upper()
        self.add_vertex(u)
        self.add_vertex(v)

        neighbors_u = self._adj_table.search(u)
        entry_u = (v, weight) if self.weighted else v
        if neighbors_u.linear_search(lambda x: x[0] if self.weighted else x, v)[0] == -1:
            neighbors_u.append(entry_u)

        if not self.directed:
            neighbors_v = self._adj_table.search(v)
            entry_v = (u, weight) if self.weighted else u
            if neighbors_v.linear_search(lambda x: x[0] if self.weighted else x, u)[0] == -1:
                neighbors_v.append(entry_v)

    def get_neighbors(self, kode_mk: str):
        arr = self._adj_table.search(kode_mk.strip().upper())
        return arr.to_list() if arr is not None else []

    def get_vertices(self):
        return self._vertices.to_list()

    def bfs(self, start_mk: str):
        start_mk = start_mk.strip().upper()
        if self._adj_table.search(start_mk) is None:
            return []

        visited = HashTable(initial_capacity=31)
        order = []
        q = Queue()

        visited.insert(start_mk, True)
        q.enqueue(start_mk)

        while not q.is_empty():
            curr = q.dequeue()
            order.append(curr)
            for nb in self.get_neighbors(curr):
                nb_key = nb[0] if self.weighted else nb
                if visited.search(nb_key) is None:
                    visited.insert(nb_key, True)
                    q.enqueue(nb_key)
        return order

    def dfs(self, start_mk: str):
        start_mk = start_mk.strip().upper()
        if self._adj_table.search(start_mk) is None:
            return []

        visited = HashTable(initial_capacity=31)
        order = []
        st = Stack()
        st.push(start_mk)

        while not st.is_empty():
            curr = st.pop()
            if visited.search(curr) is None:
                visited.insert(curr, True)
                order.append(curr)
                neighbors = self.get_neighbors(curr)
                for nb in reversed(neighbors):
                    nb_key = nb[0] if self.weighted else nb
                    if visited.search(nb_key) is None:
                        st.push(nb_key)
        return order

    def get_direct_prerequisites(self, target_mk: str):
        """Mengembalikan daftar mata kuliah prasyarat langsung (u) untuk target_mk (u -> target_mk)."""
        target_mk = target_mk.strip().upper()
        prereqs = []
        for u in self.get_vertices():
            for nb in self.get_neighbors(u):
                nb_key = nb[0] if self.weighted else nb
                if nb_key == target_mk:
                    prereqs.append(u)
        return prereqs

    def remove_edge(self, prasyarat: str, mk_lanjutan: str) -> bool:
        """Hapus relasi prasyarat -> mk_lanjutan. Return True jika relasi ada."""
        u = prasyarat.strip().upper()
        v = mk_lanjutan.strip().upper()
        key = lambda x: x[0] if self.weighted else x

        neighbors_u = self._adj_table.search(u)
        if neighbors_u is None:
            return False
        idx, _ = neighbors_u.linear_search(key, v)
        if idx == -1:
            return False
        neighbors_u.delete_at(idx)

        if not self.directed:
            neighbors_v = self._adj_table.search(v)
            if neighbors_v is not None:
                idx_v, _ = neighbors_v.linear_search(key, u)
                if idx_v != -1:
                    neighbors_v.delete_at(idx_v)
        return True

    def remove_vertex(self, kode_mk: str) -> bool:
        """Hapus mata kuliah beserta semua relasi masuk dan keluarnya."""
        kode_mk = kode_mk.strip().upper()
        if self._adj_table.search(kode_mk) is None:
            return False

        for w in self.get_vertices():
            if w != kode_mk:
                self.remove_edge(w, kode_mk)

        self._adj_table.delete(kode_mk)

        idx, _ = self._vertices.linear_search(lambda x: x, kode_mk)
        if idx != -1:
            self._vertices.delete_at(idx)
        return True