class Estructure {
  constructor() {
    this.elements = []
  }

  look() {
    this.elements.forEach(item => {
      console.log(item)
    })
  }
}



// STACK: Estructura LIFO (Last In, First Out)
(() => {
  class Stack extends Estructure {
    push(item) {
      this.elements.push(item)
    }

    pop() {
      return this.elements.pop()
    }

    peek() {
      return this.elements[this.elements.length - 1]
    }
  }

  const stackNames = new Stack()
  stackNames.push('Samir')
  stackNames.push('Stefan')
  stackNames.push('Tayler')
  stackNames.push('Alaric')

  console.log(`Current State:`)
  stackNames.look()
  console.log(`Current State:`)
  console.log(`PEEK: ${stackNames.peek()}`)
  stackNames.pop()
  stackNames.look()

  console.log(`PEEK: ${stackNames.peek()}`)
});


// QUEUE: Estructura FIFO (First In, First Out)
(() => {
  class Queue extends Estructure {
    enqueue(item) {
      this.elements.push(item)
    }

    dequeue() {
      return this.elements.shift()
    }
  }

  const queue = new Queue()
  queue.enqueue('Samir')
  queue.enqueue('Stefan')
  queue.enqueue('Tayler')
  queue.enqueue('Alaric')
  queue.look()
});


// LinkedList 
// Es una estructura de datos que consiste en una secuencia de nodos enlazados, donde cada nodo contiene un elemento de datos y una referencia al siguiente nodo en la secuencia. Los nodos enlazados se organizan en una dirección, lo que significa que cada nodo solo conoce su siguiente nodo en la secuencia.
(() => {
  class Node {
    constructor(data) {
      this.item = data
      this.ref = null
    }
  }


  class Linkedlist {
    constructor() {
      this.head = null
      this.size = 0
    }

    isEmpty() {
      return this.size === 0
    }

    // Add a new node at the end of the linked list
    add(item) {
      const node = new Node(item)
      if (this.head === null) {
        this.head = node
      } else {
        let current = this.head

        while (current.ref) {
          current = current.ref
        }

        current.ref = node
      }
      this.size++
    }

    insertAt(index, item) {
      if (index >= this.size) {
        this.add(item)
        return
      }

      let currentIndex = 1
      let currentNode = this.head
      while (index > 0 && currentIndex !== index) {
        currentNode = currentNode.ref
        currentIndex++
      }

      const node = new Node(item)
      if (index === 0) {
        node.ref = this.head
        this.head = node
      } else {
        node.ref = currentNode.ref
        currentNode.ref = node
      }
      this.size++
    }

    pop() {
      let current = this.head
      if (!current) return

      let value = current.item
      if (!current.ref) {
        this.head = null
      } else {
        while (current.ref.ref) {
          current = current.ref
        }

        value = current.ref.item
        current.ref = null
      }

      this.size--
      return value
    }

    shift() {
      let current = this.head
      if (!current) return

      let value = current.item
      this.head = current.ref
      this.size--
      return value
    }

    // Reverse the linked list
    reverse() {
      let prev = null
      let current = this.head

      while (current) {
        let next = current.ref // Guardar referencia al siguiente nodo
        current.ref = prev // Invertir la dirección de la referencia
        prev = current // Mover el puntero prev al siguiente nodo
        current = next // Mover el puntero current al siguiente nodo
      }

      this.head = prev
    }

    look() {
      let current = this.head
      while (current) {
        console.log(current.item)
        current = current.ref
      }
    }
  }

  const countries = new Linkedlist()
  countries.add('Brazil')
  countries.add('Colombia')
  countries.add('Italia')
  countries.add('Mexico')
  countries.add('España')
  countries.add('Amsterdan')

  countries.look()
  console.log('--------------')
  console.log(`LENGHT LINKEDLIST: ${countries.size}`)
  countries.insertAt(2, 'Suiza')
  countries.look()
  console.log('|--------------|')
  console.log(`LENGHT LINKEDLIST: ${countries.size}`)
  countries.pop()
  console.log('deleted: ', countries.pop())
  countries.look()
  console.log('|------- REVERSE -------|')
  countries.reverse()
  countries.look()
  console.log('|------- SHIFT -------|')
  console.log('DELETED: ', countries.shift())
  countries.look()

  console.log('DELETED: ', countries.shift())
  countries.look()

  console.log(`LENGHT LINKEDLIST: ${countries.size}`)
});


// DoubleLinkedlist
(() => {
  // Node
  // es un elemento de la lista doblemente enlazada que contiene un valor y dos referencias, una a su nodo anterior y otra a su nodo siguiente.
  class Node {
    constructor(data) {
      this.item = data
      this.next = null
      this.prev = null
    }
  }


  // DoubleLinkedList
  // es una estructura de datos que consiste en una secuencia de nodos enlazados, donde cada nodo contiene un elemento de datos y dos referencias, una a su nodo anterior y otra a su nodo siguiente. Los nodos enlazados se organizan en una dirección, lo que significa que cada nodo solo conoce su siguiente nodo en la secuencia.
  class DoubleLinkedlist {
    constructor() {
      this.head = null
      this.tail = null
      this.size = 0
    }

    add(item) {
      const node = new Node(item)
      let current = this.head

      if (!current) {
        this.head = this.tail = node
      } else {
        let lastItem = this.tail
        node.prev = lastItem
        this.tail = lastItem.next = node
      }

      this.size++
    }

    get(value) {
      value = value.toLowerCase()
      let current = this.head
      while (current) {
        if (current.item.toLowerCase() === value) return current
        current = current.ref
      }

      return null
    }

    look() {
      let current = this.head

      while (current) {
        console.log(current.item)
        current = current.next
      }
    }
  }


  const countries = new DoubleLinkedlist()
  countries.add('Mexico')
  countries.add('Corea del Sur')
  countries.add('Canada')

  countries.look()
  console.log(countries.get('mexico'))
})();


// Creando la estructra datos Arbol Binario
(() => {
  // TreeNode
  // es un elemento del árbol binario que contiene un valor y dos referencias, una a su hijo izquierdo y otra a su hijo derecho.
  class TreeNode {
    constructor(data, parent = null) {
      this.data = data
      this.left = null
      this.right = null
      this.parent = parent // Referencia al padre del nodo
    }

    isRoot() {
      return !this.parent
    }

    isLeaf() {
      return this.left === null && this.right === null
    }

    hasAnyChildren() {
      return this.left || this.right
    }

    hasLeftChildren() {
      return this.left
    }

    hasRightChildren() {
      return this.right
    }

    hasBothChildren() {
      return this.left && this.right
    }

    isLeftChild() {
      return this.parent && this.parent.left === this
    }

    isRightChild() {
      return this.parent && this.parent.right === this
    }
  }



  // BinarySearchTree BST
  // En un árbol binario, cada nodo tiene un valor y dos referencias, una a su hijo izquierdo y otra a su hijo derecho. El nodo superior del árbol se llama la raíz, y los nodos que no tienen hijos se llaman nodos hoja.
  class BinaryTree {
    constructor() {
      this.root = null // Root node
      this.size = 0
    }

    insert(data) {
      if (!this.root) {
        this.root = new TreeNode(data, null)
        this.size++
        return
      }

      // Insertar un nuevo nodo en el árbol
      let current = this.root
      while (true) {
        if (data < current.data) { // Si el valor es menor, ir a la izquierda
          if (!current.left) {
            current.left = new TreeNode(data, current)
            break
          }
          current = current.left
        } else {
          if (!current.right) {
            current.right = new TreeNode(data, current)
            break
          }
          current = current.right
        }
      }

      this.size++
    }

    // Binary Tree Traversals

    // InOrder Traversal (Left, Node, Right) | LND
    // Recorre el árbol en el siguiente orden: izquierda, raíz, derecha.
    inOrder(node = this.root, result = []) {
      if (node) {
        this.inOrder(node.left, result)
        result.push(`${node.data}`)
        this.inOrder(node.right, result)
      }

      if (node === this.root) {
        console.log(result.join(' --- '))
      }
    }

    // PreOrder Traversal (Node, Left, Right) | NLR
    // Recorre el árbol en el siguiente orden: raíz, izquierda, derecha.
    preOrder(node = this.root, result = []) {
      if (node) {
        result.push(`${node.data}`)
        this.preOrder(node.left, result)
        this.preOrder(node.right, result)
      }

      if (node === this.root) {
        console.log(result.join(' --- '))
      }
    }

    // PostOrder Traversal (Left, Right, Node) | LRN
    // Recorre el árbol en el siguiente orden: izquierda, derecha, raíz.
    postOrder(node = this.root, result = []) {
      if (node) {
        this.postOrder(node.left, result)
        this.postOrder(node.right, result)
        result.push(`${node.data}`)
      }

      if (node === this.root) {
        console.log(result.join(' --- '))
      }
    }

    // Search
    // Busca un valor en el árbol binario.
    search(data, node = this.root) {
      if (!node) return false
      if (node.data === data) return true
      return this.search(data, (data < node.data ? node.left : node.right))
    }

    remove(data) {
      let node = this._getNodeWithValue(data)

      if (node) {
        // If don't have any children
        if (node.isLeaf()) {
          if (node.isRoot()) {
            this.root = null
          } else {
            if (node.isRightChild()) {
              node.parent.right = null
            } else {
              node.parent.left = null
            }
          }
        }

        else if (!node.hasBothChildren()) {
          // If have any children
          const child = node.left || node.right
          if (node.isRoot()) {
            this.root = child
          } else {
            if (node.isLeftChild()) {
              node.parent.left = child
              child.parent = node.parent
            } else {
              node.parent.right = child
              child.parent = node.parent
            }
          }
        }

        else {
          // If have both children
          let minLeftData = this._findMin(node.right)
          let dataFinded = minLeftData.data
          this.remove(minLeftData.data)
          node.data = dataFinded
        }

        this.size--
      }
    }

    // Getting the minimun value
    _findMin(node) {
      if (node.left) {
        return this._findMin(node.left)
      }

      return node
    }

    // Getting the maximum value
    _findMax(node) {
      if (node.right) {
        return this._findMax(node.right)
      }

      return node
    }

    // Get node with value | Busca un valor en el árbol binario.
    _getNodeWithValue(value, currentNode = this.root) {
      if (currentNode) {
        if (currentNode.data === value) return currentNode
        else if (value < currentNode.data) {
          return this._getNodeWithValue(value, currentNode.left)
        }
        else {
          return this._getNodeWithValue(value, currentNode.right)
        }
      }
      return null
    }

    // Get height | Obtiene la altura del árbol.
    height(node = this.root) {
      if (!node) return -1; // Un árbol vacío tiene altura -1

      let leftHeight = this.height(node.left);
      let rightHeight = this.height(node.right);
      console.log({ leftHeight, rightHeight })

      return Math.max(leftHeight, rightHeight) + 1;
    }
  }

  const tree = new BinaryTree()
  tree.insert(10)
  tree.insert(5)
  tree.insert(9)
  tree.insert(12)
  tree.insert(22)
  tree.insert(15)
  tree.insert(11)
  tree.insert(16)
  console.log(tree.size)
  console.log('-------------------------------------------')
  console.log('TRAVERSAL | INORDER |')
  console.log('\n')
  tree.inOrder()
  console.log('-------------------------------------------')
  console.log('\n'.repeat(2))

  console.log('-------------------------------------------')
  console.log('TRAVERSAL | PREORDER |')
  console.log('\n')
  tree.preOrder()
  console.log('-------------------------------------------')
  console.log('\n'.repeat(2))

  console.log('-------------------------------------------')
  console.log('TRAVERSAL | POSTORDER |')
  console.log('\n')
  tree.postOrder()
  console.log('-------------------------------------------')


  console.log('\n'.repeat(4))



  console.log('-------------------------')
  console.log('SEARCHING...')
  console.log('-------------------------')
  console.log(tree.search(6)) // false
  console.log(tree.search(10)) // true
  console.log(tree.search(12)) // true
  console.log(tree.search(25)) // false
  console.log(tree.search(9)) // true


  console.log('\n'.repeat(4))
  // tree.remove(12)
  // tree.remove(16)
  // tree.remove(5)
  // tree.remove(9)
  console.log('----', tree.height())

  console.log('-------------------------------------------')
  console.log('TRAVERSAL | INORDER |')
  console.log('\n')
  tree.inOrder()
  console.log('-------------------------------------------')

  function toObject(node) {
    if (!node) return null;
    return {
      [`${node.data}-${node.parent?.data}`]: {
        left: toObject(node.left),
        right: toObject(node.right)
      }
    };
  }

  console.log('-------------------------------------------')
  console.log('TRAVERSAL | INORDER |')
  console.log('\n')
  console.log(JSON.stringify(toObject(tree.root), null, 2));

});