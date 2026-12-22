class Node {
  constructor(data, left = null, right = null) {
    this.data = data;
    this.left = left;
    this.right = right;
  }
}

class Tree {
  constructor(array) {
    this.root = this.buildTree(array);
  }
  buildTree(array) {
    if (array.length === 0) return null;
    const sortedArray = [...new Set(array)].sort((a, b) => a - b);
    const mid = Math.floor(sortedArray.length / 2);
    const root = new Node(sortedArray[mid]);
    root.left = this.buildTree(sortedArray.slice(0, mid));
    root.right = this.buildTree(sortedArray.slice(mid + 1));
    return root;
  }
  includes(value) {
    let current = this.root;
    while (current !== null) {
      if (current.data === value) return true;
      if (value < current.data) current = current.left;
      else current = current.right;
    }
    return false;
  }
  insert(value) {
    if (this.root === null) {
      this.root = new Node(value);
      return;
    }
    let current = this.root;
    while (current !== null) {
      if (current.data === value) return;
      if (value < current.data) {
        if (current.left === null) {
          current.left = new Node(value);
          return;
        }
        current = current.left;
      } else {
        if (current.right === null) {
          current.right = new Node(value);
          return;
        }
        current = current.right;
      }
    }
  }
  deleteItem(value) {
    let current = this.root;
    let parent = null;
    while (current !== null && current.data !== value) {
      parent = current;

      if (value < current.data) current = current.left;
      else current = current.right;
    }
    if (current === null) return false;
    if (current.left === null && current.right === null) {
      if (parent === null) {
        this.root = null;
      } else if (parent.left === current) {
        parent.left = null;
      } else {
        parent.right = null;
      }
      return;
    }
    if (current.left === null || current.right === null) {
      const child = current.left === null ? current.right : current.left;
      if (parent === null) {
        this.root = child;
      } else if (parent.left === current) {
        parent.left = child;
      } else {
        parent.right = child;
      }
      return;
    }
    let successor = current.right;
    let successorParent = current;
    while (successor.left !== null) {
      successorParent = successor;
      successor = successor.left;
    }
    current.data = successor.data;
    if (successorParent === current) {
      successorParent.right = successor.right;
    } else {
      successorParent.left = successor.right;
    }
  }
  levelOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback must be a function");
    }
    if (this.root === null) {
      return;
    }
    const queue = [this.root];
    while (queue.length > 0) {
      const node = queue.shift();
      callback(node.data);
      if (node.left !== null) {
        queue.push(node.left);
      }
      if (node.right !== null) {
        queue.push(node.right);
      }
    }
  }
  inOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback must be a function");
    }
    if (this.root === null) {
      return;
    }
    const stack = [];
    let current = this.root;
    while (current !== null || stack.length > 0) {
      while (current !== null) {
        stack.push(current);
        current = current.left;
      }
      current = stack.pop();
      callback(current.data);
      current = current.right;
    }
  }
  preOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback must be a function");
    }
    if (this.root === null) {
      return;
    }
    const stack = [];
    stack.push(this.root);
    while (stack.length > 0) {
      const current = stack.pop();
      callback(current.data);
      if (current.right !== null) {
        stack.push(current.right);
      }
      if (current.left !== null) {
        stack.push(current.left);
      }
    }
  }
  postOrderForEach(callback) {
    if (typeof callback !== "function") {
      throw new Error("callback must be a function");
    }
    if (this.root === null) {
      return;
    }
    const stack = [];
    const visited = new Set();
    stack.push(this.root);
    while (stack.length > 0) {
      const current = stack.pop();
      if (visited.has(current)) {
        callback(current.data);
      } else {
        visited.add(current);
        stack.push(current);
        if (current.right !== null) {
          stack.push(current.right);
        }
        if (current.left !== null) {
          stack.push(current.left);
        }
      }
    }
  }
  height(value) {
    let current = this.root;

    while (current !== null && current.data !== value) {
      if (value < current.data) current = current.left;
      else current = current.right;
    }
    if (current === null) return undefined;
    function getHeight(node) {
      if (node === null) return -1;
      return 1 + Math.max(getHeight(node.left), getHeight(node.right));
    }
    return getHeight(current);
  }
  depth(value) {
    let current = this.root;
    let height = 0;
    while (current !== null) {
      if (current.data === value) {
        return height;
      } else if (current.data < value) {
        current = current.right;
        height++;
      } else {
        current = current.left;
        height++;
      }
    }
    return undefined;
  }
  isBalanced() {
    const checkBalance = (node) => {
      if (node === null) return true;

      const leftHeight = node.left ? this.height(node.left.data) : -1;
      const rightHeight = node.right ? this.height(node.right.data) : -1;

      if (Math.abs(leftHeight - rightHeight) > 1) {
        return false;
      }

      return checkBalance(node.left) && checkBalance(node.right);
    };

    return checkBalance(this.root);
  }
  rebalance() {
    const values = [];
    this.inOrderForEach((value) => values.push(value));
    this.root = this.buildTree(values);
  }
}

const numbers = [];
const count = 15;

for (let i = 0; i < count; i++) {
  const randomNum = Math.floor(Math.random() * 100);
  numbers.push(randomNum);
}

const example = new Tree(numbers);
console.log(example.isBalanced());

example.levelOrderForEach(console.log);
example.preOrderForEach(console.log);
example.postOrderForEach(console.log);
example.inOrderForEach(console.log);

for (let i = 101; i <= 110; i++) {
  example.insert(i);
}

console.log("After insertion:", example.isBalanced());

example.rebalance();

console.log("After rebalance:", example.isBalanced());

example.levelOrderForEach(console.log);
example.preOrderForEach(console.log);
example.postOrderForEach(console.log);
example.inOrderForEach(console.log);
